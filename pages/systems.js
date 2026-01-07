import Layout from '../components/Layout'

export default function Systems() {
  return (
    <Layout>
      <section className="section">
        <h1>Systems</h1>

        {/* Primary system visual */}
        <div className="image">
          <img
            src="/payload.jpg"
            alt="Payload system"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* High-level system pillars */}
        <div className="collection">
          <div className="collect-item">
            <span>01</span> Airframe Architecture
          </div>
          <div className="collect-item">
            <span>02</span> Medical Payload Systems
          </div>
          <div className="collect-item">
            <span>03</span> Communications & Control
          </div>
        </div>

        {/* Systems breakdown */}
        <div className="timeline">
  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Airframe
    </span>{' '}
    — Carbon-fiber composite fuselage with internal load paths optimized for
    distributed stress, vibration damping, and survivability in turbulent and
    debris-filled airspace
  </div>

  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Wing Integration
    </span>{' '}
    — High-aspect-ratio wing structure with reinforced spars and modular
    attachment points to support variable payload masses without compromising
    glide efficiency
  </div>

  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Payload Module
    </span>{' '}
    — Shock-isolated, temperature-regulated medical bay designed for blood
    products, pharmaceuticals, diagnostic kits, and emergency supplies
  </div>

  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Thermal Control
    </span>{' '}
    — Passive and active thermal stabilization ensuring payload integrity across
    altitude, weather, and mission duration variations
  </div>

  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Flight Control
    </span>{' '}
    — Redundant flight-control architecture supporting autonomous,
    semi-autonomous, and supervised mission profiles with fail-safe recovery
    logic
  </div>

  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Communications
    </span>{' '}
    — Encrypted long-range data links for command, telemetry, and mission status,
    designed for operation in disrupted or infrastructure-limited environments
  </div>

  <div style={{ fontSize: '15px', lineHeight: '1.6' }}>
    <span
      style={{
        background: 'linear-gradient(135deg, #ffffff, #b5b5b5)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 500
      }}
    >
      Scalability
    </span>{' '}
    — Modular systems design enabling rapid reconfiguration for different
    mission roles, sensor packages, and payload types without structural
    redesign
  </div>
</div>

        {/* Secondary visual / diagram slot */}
        <div className="image small">
          <img
            src="/module.jpg"
            alt="System architecture and modules"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>
      </section>
    </Layout>
  )
}
