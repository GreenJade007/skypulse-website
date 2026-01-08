
import Link from 'next/link'

export default function Layout({ children }) {
  return (
    <>
      {/* Visible navigation handle */}
      <div className="nav-handle">
        <span>MENU</span>
        <div className="nav-line" />
      </div>

      {/* Hover trigger zone */}
      <div className="nav-hover-zone"></div>

      {/* Vertical navigation */}
      <div className="vnav">
        <Link href="/">HOME</Link>
        <Link href="/systems">SYSTEMS</Link>
        <Link href="/technology">TECH</Link>
        <Link href="/cost">COST</Link>
        <Link href="/team">TEAM</Link>
      </div>

      {children}

      <div className="footer">SKYPULSE — WINGS OF HOPE</div>
    </>
  )
}
