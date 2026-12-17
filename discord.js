/** Read-only Lanyard subscription with HTTP fallback on the static profile. */
(function () {
  const API_BASE = "https://api.lanyard.rest";
  const SOCKET_URL = "wss://api.lanyard.rest/socket";
  const POLL_INTERVAL = 30_000;
  const REQUEST_TIMEOUT = 10_000;

  function subscribeDiscordPresence(userId, onSnapshot) {
    let presence = null;
    let connection = "connecting";
    let stopped = false;
    let socket = null;
    let socketLive = false;
    let socketRevision = 0;
    let retryDelay = 1_000;
    let reconnectTimer, initTimer, heartbeatTimer;
    let fetchController, fetchTimer;

    // Keep the last snapshot if the service becomes unavailable; the UI can mark it stale.
    function publish(nextConnection, nextPresence = presence) {
      if (stopped || (connection === nextConnection && presence === nextPresence)) return;
      connection = nextConnection;
      presence = nextPresence;
      onSnapshot({ presence, connection });
    }

    function matchesUser(data) {
      return data?.discord_user?.id === userId && typeof data.discord_status === "string";
    }

    async function refresh() {
      if (stopped || fetchController) return;
      const requestedRevision = socketRevision;
      const controller = new AbortController();
      fetchController = controller;
      fetchTimer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
      let snapshot;

      try {
        const response = await fetch(`${API_BASE}/v1/users/${encodeURIComponent(userId)}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (response.ok) {
          const body = await response.json();
          if (body.success && matchesUser(body.data)) snapshot = body.data;
        }
      } catch (_) {
        // The socket can still provide updates while an HTTP request fails.
      } finally {
        clearTimeout(fetchTimer);
        fetchController = null;
      }

      if (stopped || requestedRevision !== socketRevision) return;
      if (snapshot) publish(socketLive ? "live" : "polling", snapshot);
      else if (!socketLive) publish("unavailable");
    }

    function closeSocket() {
      const previous = socket;
      socket = null;
      socketLive = false;
      clearTimeout(initTimer);
      clearInterval(heartbeatTimer);
      if (previous && previous.readyState < WebSocket.CLOSING) previous.close();
    }

    function retry() {
      reconnectTimer = setTimeout(connect, retryDelay);
      retryDelay = Math.min(retryDelay * 2, 60_000);
    }

    function connect() {
      if (stopped || typeof WebSocket !== "function") return;
      let current;
      try {
        current = new WebSocket(SOCKET_URL);
      } catch (_) {
        retry();
        return;
      }
      socket = current;

      function disconnect() {
        if (stopped || socket !== current) return;
        const lostLiveConnection = socketLive;
        closeSocket();
        if (lostLiveConnection) {
          publish("unavailable");
          refresh();
        }
        retry();
      }

      initTimer = setTimeout(disconnect, REQUEST_TIMEOUT);
      current.addEventListener("close", disconnect);
      current.addEventListener("error", disconnect);
      current.addEventListener("message", (event) => {
        if (stopped || socket !== current || current.readyState !== WebSocket.OPEN) return;
        let message;
        try { message = JSON.parse(event.data); } catch (_) { return; }

        if (message?.op === 1) {
          const interval = message.d?.heartbeat_interval;
          if (!Number.isFinite(interval) || interval <= 0) return;
          current.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
          clearInterval(heartbeatTimer);
          heartbeatTimer = setInterval(() => {
            if (current.readyState === WebSocket.OPEN) current.send(JSON.stringify({ op: 3 }));
          }, interval);
          return;
        }

        if (message?.op !== 0 || !["INIT_STATE", "PRESENCE_UPDATE"].includes(message.t)) return;
        const data = message.t === "INIT_STATE" ? (message.d?.[userId] ?? message.d) : message.d;
        if (!matchesUser(data)) return;
        clearTimeout(initTimer);
        retryDelay = 1_000;
        socketLive = true;
        socketRevision++;
        publish("live", data);
      });
    }

    onSnapshot({ presence, connection });
    connect();
    refresh();
    // Reconcile profile data periodically even when live presence events are coming in.
    const pollTimer = setInterval(refresh, POLL_INTERVAL);

    return () => {
      if (stopped) return;
      stopped = true;
      closeSocket();
      clearTimeout(reconnectTimer);
      clearTimeout(fetchTimer);
      clearInterval(pollTimer);
      fetchController?.abort();
    };
  }

  window.subscribeDiscordPresence = subscribeDiscordPresence;
})();
