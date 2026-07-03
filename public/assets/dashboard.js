// Nitro Hunter — Dashboard JS

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const MAX_RESULTS = 100;
const INTERVAL_MS = 200; // 5 req/s

let isHunting    = false;
let intervalId   = null;
let timerId      = null;
let startTime    = 0;
let idCounter    = 0;
let results      = [];
let stats        = { checked: 0, valid: 0, rateLimited: 0, elapsedMs: 0 };

// ── Helpers ─────────────────────────────────────────────────────────────────
function generateCode() {
    let s = '';
    for (let i = 0; i < 16; i++) s += CHARS[Math.floor(Math.random() * CHARS.length)];
    return s;
}

function formatTime(ms) {
    const tot = Math.floor(ms / 1000);
    const m = Math.floor(tot / 60).toString().padStart(2, '0');
    const s = (tot % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

// ── DOM refs ─────────────────────────────────────────────────────────────────
const elStatus      = document.getElementById('hunt-status');
const elStartBtn    = document.getElementById('start-btn');
const elStopBtn     = document.getElementById('stop-btn');
const elChecked     = document.getElementById('stat-checked');
const elValid       = document.getElementById('stat-valid');
const elRateLimited = document.getElementById('stat-ratelimited');
const elElapsed     = document.getElementById('stat-elapsed');
const elSpeed       = document.getElementById('stat-speed');
const elHitRate     = document.getElementById('stat-hitrate');
const elFeed        = document.getElementById('feed-list');
const elEmpty       = document.getElementById('feed-empty');
const elPingDot     = document.getElementById('ping-dot');
const elPingRing    = document.getElementById('ping-ring');

// ── UI update ────────────────────────────────────────────────────────────────
function updateStats() {
    elChecked.textContent     = stats.checked.toLocaleString();
    elValid.textContent       = stats.valid.toLocaleString();
    elRateLimited.textContent = stats.rateLimited.toLocaleString();
    elElapsed.textContent     = formatTime(stats.elapsedMs);

    const speed   = stats.elapsedMs > 0 ? (stats.checked / (stats.elapsedMs / 1000)).toFixed(1) : '0.0';
    const hitRate = stats.checked > 0   ? ((stats.valid / stats.checked) * 100).toFixed(4) : '0.0000';
    elSpeed.textContent   = speed + ' req/s';
    elHitRate.textContent = hitRate + '%';

    elValid.style.color = stats.valid > 0 ? 'var(--success)' : '';
}

function addResult(result) {
    results.unshift(result);
    if (results.length > MAX_RESULTS) results.pop();

    if (elEmpty) elEmpty.style.display = 'none';

    const row = document.createElement('div');
    row.className = 'feed-row' + (result.valid ? ' feed-row--valid' : result.rateLimited ? ' feed-row--ratelimited' : '');
    row.innerHTML = `
        <div class="feed-left">
            <span class="feed-dot ${result.valid ? 'dot--valid' : result.rateLimited ? 'dot--ratelimited' : 'dot--invalid'}"></span>
            <span class="feed-code">${result.code}</span>
        </div>
        <div class="feed-right">
            ${result.valid
                ? `<a href="${result.link}" target="_blank" rel="noreferrer" class="claim-btn">Claim ↗</a>`
                : `<span class="feed-label ${result.rateLimited ? 'label--ratelimited' : 'label--invalid'}">${result.rateLimited ? 'Rate Limited' : 'Invalid'}</span>`
            }
            <span class="feed-time">${new Date(result.timestamp).toLocaleTimeString(undefined, { hour12: false })}</span>
        </div>`;

    elFeed.prepend(row);

    // Keep DOM trimmed
    while (elFeed.children.length > MAX_RESULTS) elFeed.lastChild.remove();
}

// ── Hunt controls ─────────────────────────────────────────────────────────────
function start() {
    if (isHunting) return;
    isHunting = true;

    // Reset
    results    = [];
    stats      = { checked: 0, valid: 0, rateLimited: 0, elapsedMs: 0 };
    idCounter  = 0;
    startTime  = Date.now();
    elFeed.innerHTML = '';
    if (elEmpty) elEmpty.style.display = 'flex';

    updateStats();
    setHuntingUI(true);

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }

    // Elapsed timer
    timerId = setInterval(() => {
        stats.elapsedMs = Date.now() - startTime;
        elElapsed.textContent = formatTime(stats.elapsedMs);
        const speed = stats.elapsedMs > 0 ? (stats.checked / (stats.elapsedMs / 1000)).toFixed(1) : '0.0';
        elSpeed.textContent = speed + ' req/s';
    }, 100);

    // Hunt interval
    intervalId = setInterval(async () => {
        if (!isHunting) return;
        const code = generateCode();
        const myId = idCounter++;
        stats.checked++;
        elChecked.textContent = stats.checked.toLocaleString();

        try {
            const res  = await fetch(`/api/check-gift?code=${code}`);
            const data = await res.json();

            if (!isHunting) return;

            const result = {
                code:            data.code || code,
                link:            data.link || `https://discord.gift/${code}`,
                valid:           !!data.valid,
                rateLimited:     !!data.rateLimited,
                alreadyRedeemed: !!data.alreadyRedeemed,
                plan:            data.plan || null,
                timestamp:       Date.now(),
                id:              String(myId),
            };

            if (result.valid) {
                stats.valid++;
                elValid.textContent = stats.valid.toLocaleString();
                elValid.style.color = 'var(--success)';
                if ('Notification' in window && Notification.permission === 'granted') {
                    new Notification('✅ Valid Nitro Code Found!', { body: result.link });
                }
            } else if (result.rateLimited) {
                stats.rateLimited++;
                elRateLimited.textContent = stats.rateLimited.toLocaleString();
            }

            const hitRate = stats.checked > 0 ? ((stats.valid / stats.checked) * 100).toFixed(4) : '0.0000';
            elHitRate.textContent = hitRate + '%';

            addResult(result);
        } catch (err) {
            if (!isHunting) return;
            addResult({ code, link: `https://discord.gift/${code}`, valid: false, rateLimited: false, alreadyRedeemed: false, plan: null, timestamp: Date.now(), id: String(myId) });
        }
    }, INTERVAL_MS);
}

function stop() {
    if (!isHunting) return;
    isHunting = false;
    clearInterval(intervalId);
    clearInterval(timerId);
    intervalId = null;
    timerId    = null;
    setHuntingUI(false);
}

function setHuntingUI(hunting) {
    elStatus.textContent      = hunting ? 'Hunting' : 'Idle';
    elStatus.className        = 'status-badge ' + (hunting ? 'status--hunting' : 'status--idle');
    elStartBtn.style.display  = hunting ? 'none' : 'flex';
    elStopBtn.style.display   = hunting ? 'flex' : 'none';
    if (elPingDot)  elPingDot.style.display  = hunting ? 'block' : 'none';
    if (elPingRing) elPingRing.style.display  = hunting ? 'block' : 'none';
}

// ── Bind buttons ──────────────────────────────────────────────────────────────
elStartBtn.addEventListener('click', start);
elStopBtn.addEventListener('click', stop);
