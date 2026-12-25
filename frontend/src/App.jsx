import { Activity, Radio, Trophy, MessageCircle, BrainCircuit, ChevronRight, Wifi } from 'lucide-react'

const features = [
  { icon: Radio, title: 'Ball-by-ball feed', desc: 'Follow every delivery with a sequenced live timeline.' },
  { icon: Trophy, title: 'Fan predictions', desc: 'Predict the next over and climb the leaderboard.' },
  { icon: MessageCircle, title: 'Fan chat', desc: 'React to every boundary, wicket and turning point.' },
  { icon: BrainCircuit, title: 'Ask the match', desc: 'Get answers grounded in the match scorecard.' },
]

export default function App() {
  return <main className="shell">
    <nav className="nav"><a className="brand" href="#"><span className="brand-mark">K</span> krikbuzz<span className="brand-live">LIVE</span></a><span className="nav-status"><i/> SYSTEM ONLINE</span></nav>
    <section className="hero">
      <div className="eyebrow"><Activity size={15}/> THE MATCH NEVER STOPS</div>
      <h1>Every ball.<br/><em>Every moment.</em></h1>
      <p className="intro">Your live cricket universe — real-time scores, fan predictions, match intelligence and the crowd in one place.</p>
      <div className="hero-actions"><a className="primary" href="#features">Explore the experience <ChevronRight size={17}/></a><span className="build-state"><Wifi size={15}/> Demo centre coming online</span></div>
    </section>
    <section className="match-card" aria-label="Demo match preview">
      <div className="match-top"><span className="live-pill"><i/> LIVE CENTRE</span><span className="match-label">DEMO MATCH · T20</span></div>
      <div className="teams">
        <div className="team"><div className="team-flag india">IND</div><div><strong>India</strong><small>Home team</small></div></div>
        <div className="versus">VS</div>
        <div className="team team-right"><div className="team-flag aus">AUS</div><div><strong>Australia</strong><small>Away team</small></div></div>
      </div>
      <div className="score-placeholder"><span>LIVE SCORE</span><strong>— / —</strong><small>Ball simulator will populate this score in Milestone 3.</small></div>
      <div className="match-bottom"><span>● Always-live demo fixture</span><span>Match ID: <b>demo</b></span></div>
    </section>
    <section className="features" id="features">
      <div className="section-heading"><div><span className="eyebrow">BUILT FOR THE FANS</span><h2>More than a scorecard.</h2></div><span className="feature-count">01 — 04</span></div>
      <div className="feature-grid">{features.map(({icon: Icon,title,desc},i)=><article className="feature" key={title}><div className="feature-icon"><Icon size={20}/></div><span className="feature-number">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </section>
    <footer><a className="brand" href="#"><span className="brand-mark">K</span> krikbuzz<span className="brand-live">LIVE</span></a><span>Built for the love of cricket.</span></footer>
  </main>
}
