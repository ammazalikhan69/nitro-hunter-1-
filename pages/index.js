import Head from 'next/head';
import Script from 'next/script';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../lib/session';

export default function LoginPage() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    size:  6 + (i % 5) * 4,
    top:   (i * 19 + 7)  % 100,
    left:  (i * 23 + 13) % 100,
    dur:   4 + (i % 5),
    delay: Math.round((i * 0.4) % 3 * 10) / 10,
  }));

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nitro Hunter</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <div className="login-body">

      {/* Glow blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* Particles */}
      <div className="particles" aria-hidden="true">
        {particles.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="login-wrap">

        {/* Brand */}
        <div className="brand slide-up">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="white" width="44" height="44">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            <span className="brand-pulse" />
          </div>
          <h1 className="brand-title">Nitro Hunter</h1>
          <p className="brand-sub">The most powerful Discord Nitro scanner</p>
        </div>

        {/* Stats */}
        <div className="stats-row slide-up-2">
          <div className="stat-card">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/>
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
            </svg>
            <span className="stat-num" data-target="120000" data-suffix="k+" suppressHydrationWarning>0</span>
            <span className="stat-label">Links Generated</span>
          </div>
          <div className="stat-card">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span className="stat-num" data-target="79000" suppressHydrationWarning>0</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-card">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#3ba55d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            <span className="stat-num" id="active-count" suppressHydrationWarning>4,539</span>
            <span className="stat-label">Active Now</span>
          </div>
        </div>

        {/* Login card */}
        <div className="login-card slide-up-3">
          <div className="card-accent-bar" />
          <div className="card-body">
            <h2 className="card-title">Welcome back!</h2>
            <p className="card-desc">Paste your token to start hunting</p>

            <div id="error-msg" className="error-msg" style={{ display: 'none' }}>
              ⚠ Invalid token. Please check and try again.
            </div>

            <form id="login-form">
              <label className="field-label" htmlFor="token-input">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
                </svg>
                Authorization Token
              </label>
              <input
                type="password"
                id="token-input"
                className="token-input"
                placeholder="Paste your Discord token here"
                autoComplete="off"
                spellCheck="false"
              />
              <button type="submit" className="submit-btn" id="submit-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
                <span id="btn-label">Connect &amp; Start Hunting</span>
              </button>
            </form>

            {/* How to get your token */}
            <div className="how-to">
              <button className="how-to-toggle" id="how-toggle" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                How to get your token
                <svg className="how-chevron" id="how-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <ol className="how-steps" id="how-steps" style={{ display: 'none' }}>
                <li>Open Discord in your web browser.</li>
                <li>Press <kbd>F12</kbd> to open Developer Tools.</li>
                <li>Navigate to the <strong>Network</strong> tab.</li>
                <li>In the filter box, type <code>api</code>.</li>
                <li>Click on any channel in Discord — this will load some requests in the list.</li>
                <li>In the request list, look for one called <code>science</code> and click on it.</li>
                <li>Scroll down a little until you see a section called <strong>Request Headers</strong>. Find the line that says <strong>Authorization</strong> and copy the value next to it — that long string of letters and numbers is your token.</li>
              </ol>
            </div>
          </div>
        </div>

        <p className="footer-note slide-up-3">Nitro Hunter v2.0 &mdash; Trusted by 79,000+ users worldwide</p>
      </div>

      </div>{/* end .login-body */}

      <Script id="login-scripts" strategy="afterInteractive">{`
        // Counter animation
        document.querySelectorAll('.stat-num[data-target]').forEach(el => {
          const target = parseInt(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          const steps  = 60, dur = 2000;
          let cur = 0;
          const inc = target / steps;
          const iv = setInterval(() => {
            cur += inc;
            if (cur >= target) { cur = target; clearInterval(iv); }
            const v = Math.floor(cur);
            el.textContent = (v >= 1000 ? Math.floor(v / 1000) + 'k' : v) + suffix;
          }, dur / steps);
        });

        // Active count ticker
        let activeCount = 4539;
        setInterval(() => {
          activeCount += Math.floor(Math.random() * 11) - 5;
          if (activeCount < 4400) activeCount = 4400;
          if (activeCount > 4700) activeCount = 4700;
          document.getElementById('active-count').textContent = activeCount.toLocaleString();
        }, 4000);

        // Token form submit
        document.getElementById('login-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const token = document.getElementById('token-input').value.trim();
          if (!token) return;
          const btn   = document.getElementById('submit-btn');
          const label = document.getElementById('btn-label');
          const err   = document.getElementById('error-msg');
          btn.disabled = true;
          label.textContent = 'Authenticating\u2026';
          err.style.display = 'none';
          try {
            const res  = await fetch('/api/validate-token', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token }),
            });
            const data = await res.json();
            if (data.success) {
              window.location.href = '/dashboard';
            } else {
              err.textContent   = '\u26a0 ' + (data.error || 'Invalid token. Please check and try again.');
              err.style.display = 'block';
              btn.disabled      = false;
              label.textContent = 'Connect & Start Hunting';
            }
          } catch {
            err.textContent   = '\u26a0 Network error. Please try again.';
            err.style.display = 'block';
            btn.disabled      = false;
            label.textContent = 'Connect & Start Hunting';
          }
        });

        // How-to accordion
        document.getElementById('how-toggle').addEventListener('click', () => {
          const steps   = document.getElementById('how-steps');
          const chevron = document.getElementById('how-chevron');
          const open    = steps.style.display !== 'none';
          steps.style.display     = open ? 'none' : 'block';
          chevron.style.transform = open ? '' : 'rotate(180deg)';
        });
      `}</Script>
    </>
  );
}

export async function getServerSideProps({ req, res }) {
  const session = await getIronSession(req, res, sessionOptions);
  if (session.token) {
    return { redirect: { destination: '/dashboard', permanent: false } };
  }
  return { props: {} };
}
