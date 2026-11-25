// Tells the visitor what is happening with the connection. Without it, a
// sleeping free-plan server looks like a broken app. See lib/useServerWaking.js.
const MESSAGES = {
  waking: {
    title: "Starting the server…",
    body: "The demo runs on a free plan that sleeps when nobody is using it, so it can take up to a minute to wake. This page carries on by itself once it’s up.",
  },
  lost: {
    title: "Lost the connection to the server. Reconnecting…",
    body: "If your edits stop reaching the others once it’s back, leave the room and join it again.",
  },
}

export function ServerWaking({ status, className = "" }) {
  const message = MESSAGES[status]
  if (!message) return null
  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-md border border-marigold/40 bg-marigold/10 px-4 py-3 text-[14px] leading-relaxed text-ink ${className}`}
    >
      <span className="mt-[7px] size-2 shrink-0 animate-pulse rounded-full bg-marigold" aria-hidden="true" />
      <p>
        <strong className="font-semibold">{message.title}</strong> {message.body}
      </p>
    </div>
  )
}
