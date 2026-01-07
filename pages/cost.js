import Layout from '../components/Layout'

export default function Cost() {
  return (
    <Layout>
      <section className="section">
        <h1>Cost & Production</h1>

        {/* Primary cost visualization */}
        <div className="image">
          <img
            src="/costgraph.jpg"
            alt="Cost structure and deployment economics"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Cost pillars */}
        <div className="collection">
          <div className="collect-item">
            <span>01</span> Unit Economics
          </div>
          <div className="collect-item">
            <span>02</span> Lifecycle Cost Advantage
          </div>
          <div className="collect-item">
            <span>03</span> Fleet Deployment Model
          </div>
        </div>

        {/* Cost breakdown */}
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
              Manufacturing Cost
            </span>{' '}
            — Estimated at USD 45,000–60,000 per unit, covering composite
            airframe fabrication, propulsion systems, avionics integration,
            quality assurance, and final assembly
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
              Government Procurement
            </span>{' '}
            — Procurement pricing of USD 120,000–160,000 per unit reflects
            research and development amortization, certification, warranty,
            training, and long-term support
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
              Operational Cost
            </span>{' '}
            — Estimated mission cost of USD 30–100, primarily electricity and
            routine maintenance, enabling frequent daily missions with minimal
            marginal expense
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
              Fleet Scaling
            </span>{' '}
            — Fleet-based procurement and deployment models reduce per-mission
            costs, simplify maintenance logistics, and improve overall return on
            investment for government operators
          </div>
        </div>

        {/* Secondary cost visualization */}
        <div className="image small">
          <img
            src="/module3.jpg"
            alt="Production and fleet deployment model"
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
