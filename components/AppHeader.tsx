import Link from 'next/link'

export default function AppHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          prefetch={false}
          className="brand"
          aria-label="Go to project home"
        >
          <span className="brand-dot" aria-hidden="true" />
          bellputrii-project
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/" prefetch={false}>Home</Link>
          <Link href="/before" prefetch={false}>Before</Link>
          <Link href="/after" prefetch={false}>After</Link>
        </nav>
      </div>
    </header>
  )
}
