import { userApi } from '../../api'

const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 24 12a11.9 11.9 0 0 1 7.900 3l5.700-5.700A20 20 0 1 0 44 24c0-1.200-.1-2.400-.4-3.500z" />
    <path fill="#FF3D00" d="M6.300 14.700l6.600 4.800A12 12 0 0 1 24 12c3 0 5.800 1.100 7.900 3l5.700-5.700A20 20 0 0 0 6.300 14.700z" />
    <path fill="#4CAF50" d="M24 44c5.200 0 9.900-2 13.400-5.200l-6.200-5.200A12 12 0 0 1 12.700 28l-6.500 5C9.500 39.600 16.200 44 24 44z" />
    <path fill="#1976D2" d="M43.600 20.500H42V20H24v8h11.300a12 12 0 0 1-4.100 5.600l6.200 5.200C37 39.200 44 34 44 24c0-1.200-.1-2.400-.4-3.500z" />
  </svg>
)

export default function GoogleButton() {
  return (
    <a href={userApi.googleUrl} className="mt-4 flex items-center justify-center gap-3 rounded-lg border border-line bg-white py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100">
      <GoogleLogo /> Continue with Google
    </a>
  )
}
