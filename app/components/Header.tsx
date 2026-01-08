import Link from "next/link";


export default function Header() {
  return (
    <header className="w-full border-b border-black/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo / Brand */}
        <Link href="/" className="text-xl font-bold tracking-wide">
          Tokyolink
        </Link>

        {/* Navigation */}
        <nav className="flex gap-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/book">Book</Link>
          <Link href="/host">Host</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

      </div>
    </header>
  )
}
