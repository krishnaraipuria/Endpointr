// Shown when the backend could not run the request (blocked URL, missing environment, timeout...).
const HINTS = [
  [/localhost|private or restricted/i, 'The server blocks localhost and private IP addresses. Use a public URL (or a tunnel such as ngrok).'],
  [/no environment selected|no enabled variable/i, 'Pick an environment in the top bar and make sure the variable is enabled in it.'],
  [/unable to resolve hostname/i, 'The host name could not be found. Check the URL for typos.'],
  [/timeout/i, 'The target API did not answer within 10 seconds.'],
]

export default function ResponseError({ message }) {
  const hint = HINTS.find(([pattern]) => pattern.test(message))?.[1]
  return (
    <div className="m-4 rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-sm">
      <div className="font-medium text-red-300">Request failed</div>
      <p className="mt-1 text-red-200/80">{message}</p>
      {hint && <p className="mt-2 text-xs text-red-200/60">{hint}</p>}
    </div>
  )
}
