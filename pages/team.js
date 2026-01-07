import Layout from '../components/Layout'

export default function Team() {
  return (
    <Layout>
      <section className="section">
        <h1>Team</h1>

        {/* Team visual */}
        <div className="image">
          <img
            src="/team.jpg"
            alt="Team and leadership"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        <div className="collection">
          <div className="collect-item">
            <span>01</span> Cost Analytics & Systems Modelling Leader (Sarthak)
          </div>
          <div className="collect-item">
            <span>02</span>  Research & Strategy Leader (Darsh)
          </div>
          <div className="collect-item">
            <span>03</span> Concept & Production Innovation Leader (Aaditya)
          </div>
        </div>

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
              Design
            </span>{' '}
            — Nature-inspired aerospace systems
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
              Operations
            </span>{' '}
            — Disaster response and medical logistics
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
              Technology
            </span>{' '}
            — Autonomous flight and decision systems
          </div>
        </div>
      </section>
    </Layout>
  )
}
