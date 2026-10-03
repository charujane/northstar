'use client';

import { FormEvent } from 'react';

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@theguided.life';

export default function Home() {
  function handleInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '');
    const email = String(form.get('email') || '');
    const note = String(form.get('note') || '');
    const subject = encodeURIComponent(`Sunday mobility session interest — ${name}`);
    const body = encodeURIComponent(
      `Hi,\n\nI'd like to join an upcoming Sunday strength and mobility session.\n\nName: ${name}\nEmail: ${email}\nWhat I'd like help with: ${note || 'Not specified'}\n\nPlease send me the Zoom details.`,
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="The Guided Life home">
          <span className="brand-mark">GL</span><span>The Guided Life</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#coaching">Coaching</a>
          <a className="button button-small" href="#move-with-me">Join Sunday</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Fitness · Nutrition · Sustainable wellbeing</p>
          <h1>Stronger in your body.<br /><em>Steadier</em> in your life.</h1>
          <p className="hero-lede">Practical, personal coaching that fits real life—helping you build strength, move with ease, and create habits that last.</p>
          <div className="hero-actions">
            <a className="button" href="#move-with-me">Join a free Sunday session <span>↗</span></a>
            <a className="text-link" href="#coaching">Explore 1:1 coaching <span>↓</span></a>
          </div>
          <div className="trust-row" aria-label="Qualifications">
            <span>Ayurvedic Coach</span><i aria-hidden="true" /><span>200-hour Yoga Teacher</span><i aria-hidden="true" /><span>Toronto-based</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="A balanced approach to strength, mobility, and nourishment">
          <div className="sun" />
          <div className="arch-card">
            <div className="figure" aria-hidden="true"><span className="head" /><span className="body" /><span className="arm arm-left" /><span className="arm arm-right" /><span className="leg leg-left" /><span className="leg leg-right" /></div>
            <p>Move well.<br />Live fully.</p>
          </div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="note-card"><span className="note-icon">◌</span><p><strong>Sunday reset</strong><br />30 minutes · All levels</p></div>
        </div>
      </section>

      <section className="philosophy">
        <div className="shell philosophy-grid">
          <p className="section-kicker">A grounded approach</p>
          <div>
            <h2>Health doesn’t need to take over your life. <em>It should support it.</em></h2>
            <p>I combine practical fitness and nutrition guidance with the awareness of yoga and Ayurveda. Together, we build a plan around your body, schedule, needs, and goals—not someone else’s template.</p>
          </div>
        </div>
        <div className="shell principles">
          <article><span>01</span><h3>Strength that serves you</h3><p>Build useful strength, confidence, and energy for the life you actually live.</p></article>
          <article><span>02</span><h3>Nutrition without extremes</h3><p>Create flexible, sustainable habits that nourish you—without rigid rules or guilt.</p></article>
          <article><span>03</span><h3>Progress with perspective</h3><p>Use a clear, methodical process that makes room for your seasons and real-world constraints.</p></article>
        </div>
      </section>

      <section className="sunday" id="move-with-me">
        <div className="shell sunday-grid">
          <div className="schedule-card">
            <p className="eyebrow light">Weekly live class · Zoom</p>
            <div className="calendar-row"><span className="day">SUN</span><span className="date">10</span><span className="time">10:00 a.m.<br /><small>ET · 30 min</small></span></div>
            <div className="mobility-art" aria-hidden="true"><div className="mat" /><div className="mini-person"><i /><b /><span /></div></div>
            <div className="class-tags"><span>Strength</span><span>Flexibility</span><span>Mobility</span></div>
          </div>
          <div className="sunday-copy">
            <p className="section-kicker">Move with me</p>
            <h2>Your Sunday strength &amp; mobility reset</h2>
            <p className="sunday-intro">An informal, welcoming weekly session to move, feel better, and experience my coaching style—wherever you’re starting from.</p>
            <ul className="check-list">
              <li><span>✓</span><div><strong>All levels welcome</strong><small>Modifications and options are always offered.</small></div></li>
              <li><span>✓</span><div><strong>Simple setup</strong><small>Join from home via Zoom. A mat is helpful; no fancy equipment needed.</small></div></li>
              <li><span>✓</span><div><strong>No pressure, just movement</strong><small>Come as you are, meet me, and see whether my approach feels right for you.</small></div></li>
            </ul>
            <a className="button button-coral" href="#signup">I’m interested — save my spot <span>↓</span></a>
            <p className="microcopy">Upcoming Sundays · 10:00 a.m. Toronto time · Zoom link shared after signup</p>
          </div>
        </div>
      </section>

      <section className="coaching shell" id="coaching">
        <div className="section-heading">
          <div><p className="section-kicker">Work with me</p><h2>Personal support,<br /><em>clear next steps.</em></h2></div>
          <p>For when you’re ready to move beyond general advice and build a plan around your individual needs, goals, and day-to-day reality.</p>
        </div>
        <div className="offer-grid">
          <article className="offer-card featured">
            <div className="offer-top"><span className="pill">Best place to start</span><span className="offer-number">01</span></div>
            <h3>Personal Coaching Series</h3><p>Three focused sessions to understand where you are, define what matters, and create a practical path forward.</p>
            <ul><li>3 × 45-minute private sessions</li><li>Personal fitness &amp; nutrition strategy</li><li>Action steps tailored to your life</li><li>Accountability and plan refinements</li></ul>
            <div className="price"><strong>$200</strong><span>CAD<br />for the series</span></div>
            <a className="button full" href={`mailto:${contactEmail}?subject=Personal coaching inquiry`}>Ask about coaching <span>↗</span></a>
          </article>
          <article className="offer-card app-card">
            <div className="offer-top"><span className="pill pale">Optional add-on</span><span className="offer-number">02</span></div>
            <h3>Your Plan, in Your Pocket</h3><p>Keep your personalized plan easy to follow in a dedicated digital coaching app.</p>
            <div className="phone-preview"><div className="phone-top" /><p>Today’s plan</p><div className="progress"><i /></div><div className="app-item"><span>✓</span> Mobility routine</div><div className="app-item"><span>•</span> Nutrition focus</div></div>
            <ul><li>Personalized plan in the app</li><li>Easy habit and progress tracking</li><li>Updates that keep your plan current</li></ul>
            <div className="price"><strong>$50</strong><span>CAD setup<br />then $5/month</span></div>
          </article>
        </div>
        <p className="offer-note">Not sure what you need? Start with a Sunday session and we can talk after class—no hard sell.</p>
      </section>

      <section className="about" id="about">
        <div className="shell about-grid">
          <div className="about-portrait" aria-label="Coach portrait placeholder">
            <div className="portrait-sun" /><div className="portrait-figure"><i /><b /><span /></div>
            <p>Add your<br />photo here</p>
          </div>
          <div className="about-copy">
            <p className="section-kicker">Hello, I’m your coach</p>
            <h2>Methodical by nature.<br /><em>Human by experience.</em></h2>
            <p>I’m a fitness and nutrition coach, certified Ayurvedic coach, and 200-hour trained yoga teacher. I’m also a senior manager with 20 years in the tech field, a mom to two teenagers, and a fellow Torontonian navigating a full life.</p>
            <p>My career taught me how to turn complex problems into clear, workable systems. Motherhood taught me that even the best plan has to bend. I bring both to coaching: structure without rigidity, empathy without vagueness, and steady support that helps you keep moving forward.</p>
            <div className="credential-grid"><span><b>20</b> years in tech leadership</span><span><b>2</b> teenagers keeping it real</span><span><b>200</b> hours yoga teacher training</span><span><b>1</b> practical plan built around you</span></div>
          </div>
        </div>
      </section>

      <section className="signup" id="signup">
        <div className="shell signup-grid">
          <div><p className="section-kicker light">Start with Sunday</p><h2>Curious? Come move with me.</h2><p>Share your details and your email app will open with a ready-to-send signup message. I’ll reply with the next session’s Zoom details.</p><div className="next-class"><span>Every Sunday</span><strong>10:00 a.m. ET</strong><small>30 minutes · Online via Zoom</small></div></div>
          <form onSubmit={handleInterest}>
            <label>Name<input name="name" required placeholder="Your name" autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label>
            <label>What would you like support with? <small>(optional)</small><textarea name="note" rows={3} placeholder="Mobility, strength, nutrition, energy…" /></label>
            <button className="button button-coral full" type="submit">Request the Zoom link <span>↗</span></button>
            <p className="form-note">No spam. Just session details and a warm welcome.</p>
          </form>
        </div>
      </section>

      <footer>
        <div className="shell footer-top"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">GL</span><span>The Guided Life</span></a><p>Personal fitness and nutrition coaching for a stronger, more sustainable life.</p></div><div><h3>Explore</h3><a href="#move-with-me">Sunday sessions</a><a href="#coaching">Coaching</a><a href="#about">About</a></div><div><h3>Connect</h3><a href={`mailto:${contactEmail}`}>{contactEmail}</a><span>Toronto, Ontario</span><span>Online coaching available</span></div></div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} The Guided Life</span><span>Movement and nutrition education, not medical advice.</span></div>
      </footer>
    </main>
  );
}
