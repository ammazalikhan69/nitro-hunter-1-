import Head from 'next/head';
import Script from 'next/script';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../lib/session';

export default function DashboardPage({ username, avatar, initial }) {
  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nitro Hunter — Dashboard</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <div className="dash-body">

      {/* Top nav */}
      <header className="dash-nav">
        <div className="nav-left">
          <div className="nav-logo" id="nav-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
              <circle cx="12" cy="12" r="10"/>
              <line x1="22" y1="12" x2="18" y2="12"/>
              <line x1="6" y1="12" x2="2" y2="12"/>
              <line x1="12" y1="6" x2="12" y2="2"/>
              <line x1="12" y1="22" x2="12" y2="18"/>
            </svg>
            <span id="ping-ring" className="ping-ring" style={{ display: 'none' }} />
            <span id="ping-dot"  className="ping-dot"  style={{ display: 'none' }} />
          </div>
          <span className="nav-title">Nitro Hunter</span>
        </div>
        <div className="nav-right">
          <button className="sidebar-toggle" id="sidebar-toggle" type="button" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
            Controls
          </button>
          <div className="nav-user">
            {avatar ? (
              <>
                <img
                  src={avatar}
                  alt="avatar"
                  className="nav-avatar"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="nav-avatar-fallback" style={{ display: 'none' }}>{initial}</div>
              </>
            ) : (
              <div className="nav-avatar-fallback">{initial}</div>
            )}
            <span className="nav-username">{username}</span>
          </div>
          <a href="/api/logout" className="logout-btn" title="Logout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </a>
        </div>
      </header>

      {/* Main layout */}
      <main className="dash-main">

        {/* Sidebar */}
        <aside className="dash-sidebar">
          <div className="sidebar-inner">

            {/* Operation */}
            <section className="sidebar-section">
              <h2 className="section-label">Operation</h2>
              <div className="op-card">
                <div className="op-row">
                  <span className="op-key">Status</span>
                  <span id="hunt-status" className="status-badge status--idle">Idle</span>
                </div>
                <button id="start-btn" className="hunt-btn hunt-btn--start">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                  Start Hunt
                </button>
                <button id="stop-btn" className="hunt-btn hunt-btn--stop" style={{ display: 'none' }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                  </svg>
                  Stop Hunt
                </button>
              </div>
            </section>

            {/* Telemetry */}
            <section className="sidebar-section">
              <h2 className="section-label">Telemetry</h2>
              <div className="tele-grid">
                <div className="tele-card">
                  <div className="tele-head">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="2" width="14" height="14">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                    <span>Checked</span>
                  </div>
                  <div id="stat-checked" className="tele-val">0</div>
                </div>
                <div className="tele-card">
                  <div className="tele-head">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#3ba55d" strokeWidth="2" width="14" height="14">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>Valid</span>
                  </div>
                  <div id="stat-valid" className="tele-val">0</div>
                </div>
                <div className="tele-card">
                  <div className="tele-head">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#faa61a" strokeWidth="2" width="14" height="14">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                    </svg>
                    <span>Rate Ltd</span>
                  </div>
                  <div id="stat-ratelimited" className="tele-val">0</div>
                </div>
                <div className="tele-card">
                  <div className="tele-head">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#72767d" strokeWidth="2" width="14" height="14">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>Elapsed</span>
                  </div>
                  <div id="stat-elapsed" className="tele-val">00:00</div>
                </div>
              </div>

              <div className="speed-card">
                <div className="speed-row">
                  <span className="speed-key">Speed</span>
                  <span id="stat-speed" className="speed-val">0.0 req/s</span>
                </div>
                <div className="speed-row">
                  <span className="speed-key">Hit Rate</span>
                  <span id="stat-hitrate" className="speed-val">0.0000%</span>
                </div>
              </div>
            </section>

          </div>
        </aside>

        {/* Feed */}
        <div className="dash-feed">
          <div className="feed-header">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            Live Stream
          </div>
          <div className="feed-body">
            <div className="feed-fade" />
            <div className="feed-scroll">
              <div id="feed-empty" className="feed-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="22" y1="12" x2="18" y2="12"/>
                  <line x1="6" y1="12" x2="2" y2="12"/>
                  <line x1="12" y1="6" x2="12" y2="2"/>
                  <line x1="12" y1="22" x2="12" y2="18"/>
                </svg>
                <p>Awaiting initialization</p>
              </div>
              <div id="feed-list" />
            </div>
          </div>
        </div>

      </main>

      </div>{/* end .dash-body */}

      <Script src="/assets/dashboard.js" strategy="afterInteractive" />
      <Script id="sidebar-toggle" strategy="afterInteractive">{`
        (function () {
          const btn  = document.getElementById('sidebar-toggle');
          const side = document.querySelector('.dash-sidebar');
          if (!btn || !side) return;
          btn.addEventListener('click', function () {
            const open = side.classList.toggle('open');
            btn.classList.toggle('active', open);
            btn.setAttribute('aria-expanded', open);
          });
        })();
      `}</Script>
    </>
  );
}

export async function getServerSideProps({ req, res }) {
  const session = await getIronSession(req, res, sessionOptions);
  if (!session.token) {
    return { redirect: { destination: '/', permanent: false } };
  }
  const username = session.username || 'User';
  const avatar   = session.avatar   || '';
  const initial  = username.charAt(0).toUpperCase();
  return { props: { username, avatar, initial } };
}
