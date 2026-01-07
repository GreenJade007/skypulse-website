import { useEffect, useRef } from 'react'
import Layout from '../components/Layout'

export default function Home() {
  const titleRef = useRef(null)
  const audioRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      // Hero title parallax
      if (titleRef.current) {
        titleRef.current.style.transform =
          `translateY(${window.scrollY * 0.15}px)`
      }
  
      // Logo fade to invisible
      if (logoRef.current) {
        const fadeEnd = 350
        const scroll = Math.min(window.scrollY, fadeEnd)
        const opacity = Math.max(0, 0.9 - (scroll / fadeEnd) * 0.9)
        logoRef.current.style.opacity = opacity.toFixed(2)
      }
    }
  
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  
  return (
    <Layout>
      {/* Fixed corner logo (fades on scroll) */}
      <img
        ref={logoRef}
        src="/logo.png"
        alt="SkyPulse Logo"
        style={{
          position: 'fixed',
          top: '32px',
          right: '40px',
          width: '140px',
          opacity: 0.9,
          zIndex: 30,
          pointerEvents: 'none',
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* Ambient audio (user-initiated) */}
      <audio ref={audioRef} src="/condor-ambient.mp3" loop />

      {/* Intro */}
      <div className="intro">
        <div
          style={{ fontSize: '48px', cursor: 'pointer' }}
          onClick={() => audioRef.current?.play()}
        >
          SkyPulse
        </div>
      </div>

      {/* Hero */}
      <section className="hero">
        <div ref={titleRef} className="hero-title">SkyPulse</div>
        <div className="hero-sub">
          WINGS OF HOPE<br />
          POWERED BY NATURE
        </div>
        <div className="scroll">SCROLL</div>
      </section>

      {/* Purpose */}
      <section className="section">
        <h1>Purpose</h1>

        <div className="collection">
          <div className="collect-item">
            <span>01</span> Humanitarian-first aerial logistics
          </div>
          <div className="collect-item">
            <span>02</span> Condor-inspired endurance flight
          </div>
          <div className="collect-item">
            <span>03</span> Access to unreachable environments
          </div>
        </div>

        {/* Purpose explanation */}
        <p
          style={{
            maxWidth: '720px',
            marginTop: '60px',
            fontSize: '18px',
            lineHeight: '1.6',
            color: '#bdbdbd'
          }}
        >
          SkyPulse is designed to operate where conventional aircraft fail.
          By translating the natural soaring mechanics of the Andean condor
          into an unmanned aerial system, the platform enables silent,
          energy-efficient delivery of life-saving medical supplies across
          unstable, obstructed, and high-risk environments—without placing
          human responders in danger.
        </p>

        {/* Secondary .mp4 slot */}
        <div className="image small">
          <video
            src="/secondary.mp4"
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Optional caption */}
        <p
          style={{
            marginTop: '16px',
            fontSize: '12px',
            letterSpacing: '2px',
            color: '#777'
          }}
        >
          BIOMIMETIC FLIGHT · LONG-ENDURANCE · LOW ENERGY
        </p>
      </section>
    </Layout>
  )
}
