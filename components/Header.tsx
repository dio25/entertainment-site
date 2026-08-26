import Link from 'next/link'

export default function Header(){
  return (
    <header className="px-6 py-4 border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="4" fill="#e50914"/><text x="50%" y="55%" textAnchor="middle" fontSize="12" fill="#fff">DP</text></svg>
          <span className="header-title">DioPlay</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/browse">Browse</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
