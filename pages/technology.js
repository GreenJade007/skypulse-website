import Layout from '../components/Layout'

export default function Technology() {
  return (
    <Layout>
      <section className="section">
        <h1>Technology</h1>

        {/* Primary technology visual */}
        <div className="image">
          <img
            src="/aerodynamics.jpg"
            alt="Aerodynamics and propulsion"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Core technology pillars */}
        <div className="collection">
          <div className="collect-item">
            <span>01</span> Biomimetic Wing Geometry
          </div>
          <div className="collect-item">
            <span>02</span> Hybrid Propulsion Logic
          </div>
          <div className="collect-item">
            <span>03</span> Autonomous Navigation AI
          </div>
        </div>

        {/* Technology breakdown */}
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
              Wing Aerodynamics
            </span>{' '}
            — High-aspect-ratio wings inspired by Andean condor flight, featuring
            tapered tips and pressure-responsive surfaces that adapt dynamically
            to airflow conditions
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
              Lift Optimization
            </span>{' '}
            — Passive exploitation of thermals and wind gradients to sustain
            altitude and forward motion with minimal powered thrust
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
              Hybrid Propulsion
            </span>{' '}
            — Energy-aware propulsion logic that blends battery-powered thrust
            with glide-dominant flight phases to extend mission endurance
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
              Autonomous Routing
            </span>{' '}
            — AI-assisted navigation system capable of identifying wind currents,
            avoiding obstacles, and optimizing routes through complex disaster
            environments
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
              Energy Efficiency
            </span>{' '}
            — Demonstrated reduction of energy consumption by approximately
            30–40% during cruise phases compared to conventional multirotor
            platforms
          </div>
        </div>

        {/* Secondary technical visual slot */}
        <div className="image small">
          <img
            src="/module2.jpg"
            alt="Flight dynamics and control logic"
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
