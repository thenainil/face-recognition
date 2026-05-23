import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Onboarding from './pages/Onboarding'
import CheckIn from './pages/CheckIn'
import CheckOut from './pages/CheckOut'

function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar-logo">ClockSight</span>
      <div className="navbar-links">
        <Link to="/onboarding">Onboard</Link>
        <Link to="/check-in">Check In</Link>
        <Link to="/check-out">Check Out</Link>
        <Link to="/onboarding" className="btn-outline">Get Started</Link>
      </div>
    </nav>
  )
}

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-badge">Built for US Construction Sites</div>
        <h1>Your Workers Clock In.<br />You Get the <span>Report.</span></h1>
        <p>
          Stop chasing timesheets. Stop guessing who showed up.<br />
          ClockSight uses face recognition to clock your crew in and out — automatically.
        </p>
        <div className="hero-actions">
          <Link to="/onboarding">
            <button className="btn-primary">START FREE TRIAL</button>
          </Link>
          <span className="hero-sub">No credit card required &nbsp;·&nbsp; Setup in under 10 minutes</span>
        </div>
      </section>

      {/* Problem */}
      <section className="section-dark">
        <h2>The Job Site Has a Fraud Problem.</h2>
        <p className="section-sub">
          Buddy punching. Ghost employees. Falsified timesheets.<br />
          The average US construction company loses <strong>2–5% of payroll</strong> to time theft every year.<br />
          And when OSHA comes knocking, paper records won't save you.
        </p>
      </section>

      {/* Why ClockSight */}
      <section className="section-light">
        <h2>Why Construction Companies Choose ClockSight</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Faster Than a QR Code</h3>
            <p>Workers walk up, look at the camera, done. No phone needed. No code to scan. No line at the kiosk.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Impossible to Fake</h3>
            <p>Powered by AWS Rekognition. The same technology used by law enforcement. You can't clock in your buddy.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>OSHA-Ready Compliance</h3>
            <p>Every clock-in is timestamped, location-stamped, and stored. Pull any report in seconds — not hours.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Daily Reports. Zero Work.</h3>
            <p>Wake up to a full attendance report every morning. Know exactly who was on site, for how long, and where.</p>
          </div>
        </div>
      </section>

      {/* Competitor Destroy */}
      <section className="section-dark">
        <div className="vs-block">
          <div className="vs-col vs-bad">
            <h3>QR Codes & Safety Apps</h3>
            <ul>
              <li>❌ Anyone can scan someone else's QR code</li>
              <li>❌ Requires workers to have a phone</li>
              <li>❌ Still needs manual timesheet reconciliation</li>
              <li>❌ Built for safety forms, not workforce tracking</li>
              <li>❌ Generic — not built for construction</li>
            </ul>
          </div>
          <div className="vs-divider">VS</div>
          <div className="vs-col vs-good">
            <h3>ClockSight</h3>
            <ul>
              <li>✅ Face recognition — identity verified every time</li>
              <li>✅ No phone, no app, no card needed</li>
              <li>✅ Automated daily reports delivered to you</li>
              <li>✅ Built specifically for construction attendance</li>
              <li>✅ US-focused, OSHA compliance built in</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-light">
        <h2>Simple Pricing. No Surprises.</h2>
        <p className="section-sub">Whether you're running one site or a hundred — we have a plan for you.<br />Save 10% when you pay annually.</p>
        <div className="pricing-grid">
          {[
            { name: 'Essential', employees: '1–5 Employees', price: 185, contractors: 25 },
            { name: 'Team', employees: '6–15 Employees', price: 368, contractors: 100 },
            { name: 'Professional', employees: '16–30 Employees', price: 475, contractors: 500, popular: true },
            { name: 'Plus', employees: '31–50 Employees', price: 559, contractors: 1000 },
            { name: 'Premium', employees: '51–100 Employees', price: 899, contractors: 1500 },
          ].map(plan => (
            <div key={plan.name} className={`pricing-card ${plan.popular ? 'pricing-popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <p className="pricing-employees">{plan.employees}</p>
              <div className="pricing-price">${plan.price}<span>/mo</span></div>
              <p className="pricing-contractors">Up to {plan.contractors.toLocaleString()} Contractors</p>
              <Link to="/onboarding">
                <button className={plan.popular ? 'btn-primary' : 'btn-outline'} style={{ width: '100%' }}>
                  Get Started
                </button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-cta">
        <h2>Stop Managing Timesheets.<br />Start Running Your Business.</h2>
        <p>Join construction companies across the US who wake up to their workforce report — without lifting a finger.</p>
        <Link to="/onboarding">
          <button className="btn-primary">START YOUR FREE TRIAL</button>
        </Link>
      </section>

      <footer className="footer">
        <span className="navbar-logo">ClockSight</span>
        <p>© 2026 ClockSight. All rights reserved. Built for US Construction.</p>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/onboarding" element={<><Navbar /><Onboarding /></>} />
        <Route path="/check-in" element={<><Navbar /><CheckIn /></>} />
        <Route path="/check-out" element={<><Navbar /><CheckOut /></>} />
      </Routes>
    </BrowserRouter>
  )
}
