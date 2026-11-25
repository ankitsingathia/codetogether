import { useCallback, useEffect, useState, useSyncExternalStore } from "react"

// The hosted server runs on a free plan that sleeps after about 15 minutes
// with no visitors and takes up to a minute to wake.

const SHOW_AFTER_MS = 2500

// Sockets that have connected at least once, so a drop can be told apart
// from a server that hasn't answered yet.
const everConnected = new WeakSet()

function connectionOf(socket) {
  if (!socket) return "none"
  if (socket.connected) return "up"
  return everConnected.has(socket) ? "lost" : "down"
}

// What to tell the visitor about the connection, if anything:
//   null       connected, or only just started trying
//   "waking"   has not reached the server yet after a few seconds
//   "lost"     was connected, then lost it (Socket.IO keeps retrying)
export function useServerWaking(socket) {
  const subscribe = useCallback((notify) => {
    if (!socket) return () => {}
    const onConnect = () => {
      everConnected.add(socket)
      notify()
    }
    if (socket.connected) everConnected.add(socket)
    socket.on("connect", onConnect)
    socket.on("disconnect", notify)
    return () => {
      socket.off("connect", onConnect)
      socket.off("disconnect", notify)
    }
  }, [socket])
  const connection = useSyncExternalStore(subscribe, () => connectionOf(socket))

  const [slow, setSlow] = useState(false)
  useEffect(() => {
    if (connection === "up" || connection === "none") return
    const timer = setTimeout(() => setSlow(true), SHOW_AFTER_MS)
    return () => clearTimeout(timer)
  }, [connection])

  if (!slow) return null
  if (connection === "down") return "waking"
  if (connection === "lost") return "lost"
  return null
}
