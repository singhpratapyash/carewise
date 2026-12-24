const whatsappLink = "https://wa.me/+918707450411?text=Hello%20Carewise%2C%20I%27d%20like%20to%20know%20more%20about%20your%20support%20services.";

const services = [
  { icon: "✦", title: "Everyday errands", text: "A helping hand for shopping, paperwork, appointments, and the little tasks that add up." },
  { icon: "⌂", title: "At-home support", text: "Friendly, respectful company and practical assistance in the comfort of home." },
  { icon: "♡", title: "Family peace of mind", text: "Reliable updates and thoughtful support that help families feel close, even from afar." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Carewise home">
          <span className="brand-mark">cw</span>
          <span>carewise</span>
        </a>
        <div className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#services">Our support</a>
          <a className="nav-cta" href="#contact">Talk to us <span>↗</span></a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Support that feels like family</p>
          <h1>More care.<br /><em>Less worry.</em></h1>
          <p className="hero-text">Carewise gives older adults a dependable helping hand for everyday life, while giving families the reassurance they deserve.</p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappLink} target="_blank" rel="noreferrer">Book a conversation <span>↗</span></a>
            <a className="text-link" href="tel:+918707450411">Call +91 87074 50411 <span>→</span></a>
          </div>
          <div className="trust-line"><span className="avatars"><span>R</span><span>S</span><span>A</span></span><span>Thoughtful support, one visit at a time</span></div>
        </div>
        <div className="hero-art" aria-label="An illustration of a caregiver and older adult">
          <div className="sun" />
          <div className="art-card art-card-top"><span className="heart">♥</span><span>Care, on your terms</span></div>
          <div className="person person-elder"><span className="head" /><span className="hair" /><span className="body" /><span className="arm" /><span className="leg left" /><span className="leg right" /></div>
          <div className="person person-helper"><span className="head" /><span className="hair" /><span className="body" /><span className="arm" /><span className="leg left" /><span className="leg right" /></div>
          <div className="plant"><span className="leaf leaf-one" /><span className="leaf leaf-two" /><span className="leaf leaf-three" /><span className="pot" /></div>
          <div className="art-card art-card-bottom"><span className="check">✓</span><span>Here when it matters</span></div>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell intro-grid"><p className="eyebrow muted">The Carewise promise</p><h2>Growing older should still feel <em>independent.</em></h2><p>We match families with kind, capable people who make everyday moments easier — with dignity at the center.</p></div>
      </section>

      <section className="services shell" id="services">
        <div className="section-heading"><div><p className="eyebrow">What we help with</p><h2>Practical support.<br /><em>Human warmth.</em></h2></div><p>From a quick errand to a regular helping hand, Carewise is here to make the day feel lighter.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.title}><span className="service-icon">{service.icon}</span><h3>{service.title}</h3><p>{service.text}</p><a href="#contact">Learn more <span>↗</span></a></article>)}</div>
      </section>

      <section className="steps-band" id="how-it-works"><div className="shell"><div className="section-heading compact"><div><p className="eyebrow">Simple by design</p><h2>Getting started is easy.</h2></div><p>No forms to navigate or complicated plans. Just a friendly conversation about what would help.</p></div><div className="steps"><div><span>01</span><h3>Tell us what you need</h3><p>Share a little about your loved one and the support that would make a difference.</p></div><div><span>02</span><h3>Meet your Carewise helper</h3><p>We find a thoughtful match and arrange a time that works for you.</p></div><div><span>03</span><h3>Feel supported</h3><p>Enjoy dependable help and simple communication with your family.</p></div></div></div></section>

      <section className="contact shell" id="contact"><div className="contact-card"><div><p className="eyebrow light">Let’s make life a little easier</p><h2>Have a question?<br /><em>We’re here to listen.</em></h2><p>Reach out for a no-pressure conversation about how Carewise can support you or someone you love.</p></div><div className="contact-actions"><a className="button button-light" href={whatsappLink} target="_blank" rel="noreferrer"><span className="wa">◉</span> WhatsApp us</a><a className="contact-phone" href="tel:+918707450411">or call +91 87074 50411 <span>↗</span></a></div></div></section>

      <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark">cw</span><span>carewise</span></a><span>Support that feels like family.</span><span>© 2024 Carewise</span></footer>
    </main>
  );
}
