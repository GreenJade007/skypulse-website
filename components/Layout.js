
import Link from 'next/link'
export default function Layout({children}){
  return(
    <>
      <div className="nav-hover-zone"></div>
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
