(function () {
  const { profile, caseStudies } = PORTFOLIO_DATA;

  const homeView = document.getElementById("home-view");
  const detailView = document.getElementById("case-detail-view");
  const caseGrid = document.getElementById("case-grid");
  const metricsStrip = document.getElementById("metrics-strip");
  const toastEl = document.getElementById("toast");

  let activeFilter = "all";

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Card Visual Mockups (Bespoke per Case Study) ----------
  function renderCardVisual(cs) {
    if (cs.id === "medtrack") {
      return `
        <div class="mini-stage">
          <div class="mini-phone">
            <div class="mini-phone-bar"><span>12:30</span><span style="color:#00897B;">MedTracK</span></div>
            <div style="font-weight:700;font-size:0.72rem;margin-bottom:2px;">Upcoming</div>
            <div style="color:#696B79;font-size:0.6rem;margin-bottom:8px;">at 1:30 PM</div>
            <div style="background:#00897B;color:#fff;padding:7px 8px;border-radius:8px;margin-bottom:5px;display:flex;justify-content:space-between;">
              <div><strong>Sinarest</strong><div style="font-size:0.56rem;opacity:0.85;">1 tablet · 3x/day</div></div>
              <span style="font-weight:700;">2/3</span>
            </div>
            <div style="background:#00897B;color:#fff;padding:7px 8px;border-radius:8px;margin-bottom:5px;display:flex;justify-content:space-between;">
              <div><strong>Cetjoint</strong><div style="font-size:0.56rem;opacity:0.85;">1 tablet · 3x/day</div></div>
              <span style="font-weight:700;">2/2</span>
            </div>
            <div style="background:#F4F7F6;padding:6px 8px;border-radius:7px;display:flex;justify-content:space-between;color:#121C1B;">
              <span>Gutokay</span><span style="color:#00897B;font-weight:600;">3:00 PM</span>
            </div>
          </div>
          <div class="mini-phone" style="transform:translateY(14px);">
            <div class="mini-phone-bar"><span>12:30</span><span style="color:#FFB74D;">● AI</span></div>
            <div style="font-weight:700;font-size:0.72rem;margin-bottom:4px;">Paracetamol</div>
            <div style="font-size:0.58rem;color:#696B79;margin-bottom:8px;">500mg · Progress 2/45</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;">
              <div style="background:#E6F4F2;padding:6px;border-radius:7px;text-align:center;">
                <div style="font-size:0.55rem;color:#4C4A46;">Success</div>
                <strong style="color:#00897B;">100%</strong>
              </div>
              <div style="background:#FFF6E8;padding:6px;border-radius:7px;text-align:center;">
                <div style="font-size:0.55rem;color:#4C4A46;">Next take</div>
                <strong style="color:#B45309;">2h 25m</strong>
              </div>
            </div>
            <div style="background:#00897B;color:#fff;text-align:center;padding:6px;border-radius:8px;font-weight:700;font-size:0.6rem;">Add Reminders with AI</div>
          </div>
        </div>
      `;
    }

    if (cs.id === "harvestly") {
      return `
        <div class="mini-stage">
          <div class="mini-phone">
            <div class="mini-phone-bar"><span>Gurugram</span><span style="color:#2E7D32;">10 min</span></div>
            <div style="background:#2E7D32;color:#fff;border-radius:9px;padding:8px;margin-bottom:7px;">
              <div style="font-size:0.55rem;opacity:0.85;">HARVESTLY</div>
              <div style="font-weight:700;font-size:0.7rem;">Freshness You Can Taste!</div>
              <div style="font-size:0.56rem;margin-top:2px;">Vegan Day · Up to 50% Off</div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:7px;text-align:center;">
              <div style="background:#ECF7ED;padding:5px 2px;border-radius:6px;font-weight:600;color:#2E7D32;">Fruits</div>
              <div style="background:#ECF7ED;padding:5px 2px;border-radius:6px;font-weight:600;color:#2E7D32;">Veggies</div>
              <div style="background:#ECF7ED;padding:5px 2px;border-radius:6px;font-weight:600;color:#2E7D32;">Spices</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;border:1px solid #E5E0D8;border-radius:7px;padding:5px 7px;">
              <div><strong>Lemon</strong><div style="font-size:0.55rem;color:#696B79;">₹16 <s style="opacity:0.6;">₹22</s></div></div>
              <span class="mini-chip" style="background:#2E7D32;color:#fff;">ADD</span>
            </div>
          </div>
          <div class="mini-phone" style="transform:translateY(14px);">
            <div class="mini-phone-bar"><span>Checkout</span><span style="color:#2E7D32;">5 Steps</span></div>
            <div style="font-weight:700;margin-bottom:6px;">Bill Details</div>
            <div style="display:flex;justify-content:space-between;font-size:0.6rem;margin-bottom:3px;"><span>Items total</span><strong>₹51</strong></div>
            <div style="display:flex;justify-content:space-between;font-size:0.6rem;margin-bottom:3px;color:#696B79;"><span>Delivery</span><span>₹30</span></div>
            <div style="display:flex;justify-content:space-between;font-size:0.6rem;margin-bottom:6px;color:#696B79;"><span>Handling</span><span>₹11</span></div>
            <div style="border-top:1px dashed #DDD;padding-top:5px;display:flex;justify-content:space-between;font-weight:700;margin-bottom:8px;"><span>Grand total</span><span style="color:#2E7D32;">₹72</span></div>
            <div style="background:#2E7D32;color:#fff;text-align:center;padding:6px;border-radius:8px;font-weight:700;font-size:0.6rem;">Pay & Place Order</div>
          </div>
        </div>
      `;
    }

    if (cs.id === "pawsitively-perfect") {
      return `
        <div class="mini-stage">
          <div class="mini-phone">
            <div class="mini-phone-bar"><span>Gurugram</span><span style="color:#795548;">🐾 Pets</span></div>
            <div style="background:#795548;color:#fff;border-radius:9px;padding:8px;margin-bottom:7px;">
              <div style="font-weight:700;font-size:0.68rem;">Pets & 24×7 Vet Care</div>
              <div style="font-size:0.55rem;opacity:0.9;">Buy · Adopt · Supplies · Vet</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">
              <div style="background:#F7F1ED;padding:6px;border-radius:7px;font-weight:600;color:#5D4037;">Buy Pet</div>
              <div style="background:#F7F1ED;padding:6px;border-radius:7px;font-weight:600;color:#5D4037;">Adoption</div>
            </div>
            <div style="border:1px solid #E5E0D8;border-radius:7px;padding:6px;display:flex;justify-content:space-between;align-items:center;">
              <div><strong>SAVE25</strong><div style="font-size:0.55rem;color:#696B79;">25% off up to ₹120</div></div>
              <span style="color:#795548;font-weight:700;">Apply</span>
            </div>
          </div>
          <div class="mini-phone" style="transform:translateY(14px);">
            <div class="mini-phone-bar"><span>24×7 Vet</span><span style="color:#16A34A;">● Online</span></div>
            <div style="font-weight:700;font-size:0.7rem;">Dr. Kapoor Vet</div>
            <div style="font-size:0.58rem;color:#696B79;margin-bottom:6px;">★ 4.6 (2,365) · ₹360</div>
            <div style="background:#F4F2EE;padding:6px 8px;border-radius:8px;font-size:0.58rem;margin-bottom:5px;">"Show me your dog"</div>
            <div style="background:#795548;color:#fff;padding:6px 8px;border-radius:8px;font-size:0.58rem;margin-bottom:7px;">"Video consult in 1 min"</div>
            <div style="display:flex;justify-content:space-between;font-size:0.58rem;font-weight:700;color:#795548;">
              <span>Chat</span><span>Ongoing 0:36</span>
            </div>
          </div>
        </div>
      `;
    }

    // Specscart
    return `
      <div class="mini-web">
        <div class="mini-web-chrome">
          <span class="mini-dot"></span><span class="mini-dot"></span><span class="mini-dot"></span>
          <span style="margin-left:6px;font-family:var(--font-mono);font-size:0.62rem;color:#76726B;">specscart.co.uk · Heuristic Redesign</span>
        </div>
        <div style="background:#0D9488;color:#fff;text-align:center;padding:4px 8px;font-size:0.58rem;font-weight:600;">
          Free Shipping & 24 hour Dispatch. Even on weekends!
        </div>
        <div style="padding:12px 14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="color:#4C1D95;font-size:0.82rem;">Specscart.</strong>
            <div style="display:flex;gap:5px;">
              <span class="mini-chip" style="border:1px solid #0D9488;color:#0D9488;">Log In</span>
              <span class="mini-chip" style="background:#0D9488;color:#fff;">Sign Up</span>
            </div>
          </div>
          <div style="background:#F0FDFA;border:1px solid #CCFBF1;border-radius:8px;padding:10px;margin-bottom:10px;">
            <div style="font-weight:700;font-size:0.78rem;">Summertime Hues</div>
            <div style="font-size:0.6rem;color:#4C4A46;margin-bottom:6px;">A spectrum of summer colors is live now!</div>
            <div style="display:flex;gap:6px;">
              <span class="mini-chip" style="background:#161513;color:#fff;">Glasses</span>
              <span class="mini-chip" style="background:#fff;border:1px solid #161513;">Sunglasses</span>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;font-size:0.58rem;font-weight:700;color:#0F766E;">
            <div style="background:#F8F6F2;padding:5px;border-radius:6px;">50% Less Prices</div>
            <div style="background:#F8F6F2;padding:5px;border-radius:6px;">24hr Delivery</div>
            <div style="background:#F8F6F2;padding:5px;border-radius:6px;">No Hidden Cost</div>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- Render Home ----------
  function initHome() {
    document.getElementById("hero-bio").textContent = profile.bio;
    document.getElementById("nav-resume-btn").href = profile.resumeUrl;
    document.getElementById("hero-resume-link").href = profile.resumeUrl;
    document.getElementById("hero-linkedin-link").href = profile.contact.linkedin;
    document.getElementById("contact-linkedin-link").href = profile.contact.linkedin;

    metricsStrip.innerHTML = profile.highlights.map(h => `
      <div class="metric-item">
        <div class="metric-value">${escapeHtml(h.value)}</div>
        <div class="metric-label">${escapeHtml(h.label)}</div>
        <div class="metric-detail">${escapeHtml(h.detail)}</div>
      </div>
    `).join("");

    renderCaseCards();

    document.querySelectorAll(".filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-pill").forEach(b => b.classList.toggle("active", b === btn));
        renderCaseCards();
      });
    });

    document.getElementById("copy-email-btn").addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(profile.contact.email).then(() => showToast("Email copied: " + profile.contact.email));
      } else {
        showToast(profile.contact.email);
      }
    });

    document.getElementById("nav-brand-link").addEventListener("click", (e) => {
      e.preventDefault();
      navigateHome();
    });

    document.querySelectorAll(".nav-links a, #nav-contact-btn").forEach(a => {
      a.addEventListener("click", () => {
        if (!detailView.classList.contains("view-hidden")) {
          navigateHome(false);
        }
      });
    });
  }

  function renderCaseCards() {
    const filtered = activeFilter === "all"
      ? caseStudies
      : caseStudies.filter(c => c.filterGroup === activeFilter);

    caseGrid.innerHTML = filtered.map(cs => `
      <article class="case-card" data-case-id="${cs.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(cs.fullTitle)}">
        <div class="case-visual" style="background: linear-gradient(145deg, ${cs.accentSoft}, rgba(248, 246, 242, 0.9));">
          <span class="case-number-tag">Case ${cs.order} · ${escapeHtml(cs.status)}</span>
          ${renderCardVisual(cs)}
        </div>
        <div class="case-body">
          <div class="case-cat">${escapeHtml(cs.category)}</div>
          <h3>${escapeHtml(cs.fullTitle)}</h3>
          <p>${escapeHtml(cs.summary)}</p>
          <div class="case-metric-pill" style="background: ${cs.accentSoft}; color: ${cs.accent};">
            <span>●</span>
            <span>${escapeHtml(cs.keyMetric)}</span>
          </div>
          <div class="case-card-footer">
            <span>Read Full Case Study</span>
            <span class="case-arrow">→</span>
          </div>
        </div>
      </article>
    `).join("");

    caseGrid.querySelectorAll(".case-card").forEach(card => {
      const open = () => openCaseStudy(card.dataset.caseId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ---------- Donut SVG Helper ----------
  function donutSvg(pct, color) {
    const r = 26;
    const c = 2 * Math.PI * r;
    const dash = (pct / 100) * c;
    return `
      <svg class="donut-svg" viewBox="0 0 64 64" aria-label="${pct}% Yes">
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="#FFB74D" stroke-width="8" opacity="0.45"></circle>
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="${color}" stroke-width="8"
          stroke-dasharray="${dash.toFixed(1)} ${c.toFixed(1)}"
          stroke-linecap="round" transform="rotate(-90 32 32)"></circle>
        <text x="32" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#161513">${pct}%</text>
      </svg>
    `;
  }

  // ---------- Case Study Specific Renderers ----------
  function renderMedTrackBody(cs) {
    const s = cs.sections;
    const toc = [
      ["overview", "Overview & Approach"],
      ["process", "Design Process"],
      ["research", "User Survey (90%)"],
      ["define", "Personas & Empathy"],
      ["flows", "AI vs Manual Flows"],
      ["screens", "Hi-Fi Walkthrough"],
      ["system", "Branding & Design System"],
      ["conclusion", "Conclusion"]
    ];

    const contentHtml = `
      <section id="overview" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">01 / Overview</div>
        <h2>Problem Statement & Strategic Approach</h2>
        <div class="grid-3">
          <div class="card-panel">
            <h3>Problem Statement</h3>
            <p class="cs-prose" style="font-size:0.88rem;">${escapeHtml(s.problemStatement)}</p>
          </div>
          <div class="card-panel">
            <h3>Possible Solution</h3>
            <p class="cs-prose" style="font-size:0.88rem;">${escapeHtml(s.possibleSolution)}</p>
          </div>
          <div class="card-panel">
            <h3>The Approach</h3>
            <p class="cs-prose" style="font-size:0.88rem;">${escapeHtml(s.approach)}</p>
          </div>
        </div>
      </section>

      <section id="process" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">02 / Methodology</div>
        <h2>5-Stage Design Process</h2>
        <div class="process-row">
          ${s.designProcess.map(p => `
            <div class="process-step">
              <div class="process-step-num" style="color:${cs.accent};">${p.step}</div>
              <h4>${escapeHtml(p.name)}</h4>
              <ul>${p.activities.map(a => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </div>
      </section>

      <section id="research" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">03 / Empathize Phase</div>
        <h2>Google Forms User Survey & Insights</h2>
        <div class="donut-grid" style="margin-bottom:18px;">
          ${s.surveyStats.map(st => `
            <div class="donut-card">
              <div class="donut-head">
                ${donutSvg(st.yes, cs.accent)}
                <div>
                  <strong style="font-size:0.9rem;">${escapeHtml(st.label)}</strong>
                  <div style="font-size:0.75rem;color:var(--ink-muted);">Yes ${st.yes}% · No ${st.no}%</div>
                </div>
              </div>
              <p>${escapeHtml(st.insight)}</p>
            </div>
          `).join("")}
        </div>

        <div class="card-panel" style="border-left:4px solid #FFB74D;background:#FFFDF8;margin-bottom:18px;">
          <h3 style="color:#92400E;">${escapeHtml(s.counterInsight.title)}</h3>
          <p class="cs-prose" style="font-size:0.9rem;">${escapeHtml(s.counterInsight.body)}</p>
        </div>

        <div class="grid-2">
          <div class="card-panel">
            <h3>6 Key Features Derived from Research</h3>
            <ul style="margin:10px 0 0;padding-left:18px;font-size:0.9rem;color:var(--ink-secondary);display:grid;gap:6px;">
              ${s.keyFeaturesDerived.map(f => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
          <div class="card-panel">
            <h3>All 8 Survey Questions Asked</h3>
            <ol style="margin:10px 0 0;padding-left:18px;font-size:0.84rem;color:var(--ink-secondary);display:grid;gap:6px;">
              ${s.surveyQuestions.map(q => `<li>${escapeHtml(q)}</li>`).join("")}
            </ol>
          </div>
        </div>
      </section>

      <section id="define" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">04 / Define Phase</div>
        <h2>User Personas & Empathy Map</h2>
        <div class="grid-2" style="margin-bottom:20px;">
          ${s.personas.map(p => `
            <div class="card-panel" style="border-top:4px solid ${p.tone === "blue" ? "#2563EB" : "#00897B"};">
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;">
                <h3 style="margin:0;font-size:1.15rem;">${escapeHtml(p.name)} — ${escapeHtml(p.archetype)}</h3>
                <span class="tag">${p.age} · ${escapeHtml(p.role)}</span>
              </div>
              <p style="font-size:0.88rem;margin:0 0 8px;"><strong>Challenges:</strong> ${escapeHtml(p.challenges)}</p>
              <p style="font-size:0.88rem;margin:0 0 8px;"><strong>Goals:</strong> ${escapeHtml(p.goals)}</p>
              <p style="font-size:0.88rem;margin:0;color:var(--ink-secondary);"><strong>Why MedTrack?</strong> ${escapeHtml(p.whyApp)}</p>
            </div>
          `).join("")}
        </div>

        <div class="grid-4">
          ${[
            ["Says", s.empathyMap.says],
            ["Thinks", s.empathyMap.thinks],
            ["Does", s.empathyMap.does],
            ["Feels", s.empathyMap.feels]
          ].map(([quad, items]) => `
            <div class="card-panel" style="padding:18px;">
              <div class="cs-block-label" style="color:${cs.accent};">${quad}</div>
              <ul style="margin:8px 0 0;padding-left:16px;font-size:0.83rem;color:var(--ink-secondary);display:grid;gap:7px;">
                ${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </section>

      <section id="flows" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">05 / Information Architecture</div>
        <h2>Dual Task Flows: AI vs. Manual Entry</h2>
        <div class="tab-strip">
          <button class="tab-btn active" data-mt-flow="ai">AI Prescription Scan Flow</button>
          <button class="tab-btn" data-mt-flow="manual">Manual Input Flow</button>
        </div>
        <div id="mt-flow-stage" class="card-panel"></div>
      </section>

      <section id="screens" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">06 / High-Fidelity Design</div>
        <h2>Annotated Screen Walkthrough</h2>
        <div class="tab-strip">
          ${s.screenWalkthrough.map((sc, i) => `
            <button class="tab-btn ${i === 0 ? "active" : ""}" data-mt-screen="${sc.id}">${escapeHtml(sc.label)}</button>
          `).join("")}
        </div>
        <div id="mt-screen-stage" class="card-panel"></div>
      </section>

      <section id="system" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">07 / Design System & Branding</div>
        <h2>Colors, Grid & Figtree Typography</h2>
        <div class="swatch-grid" style="margin-bottom:20px;">
          ${s.designSystem.colors.map(c => `
            <div class="swatch-card">
              <div class="swatch-color" style="background:${c.hex};${c.bordered ? "border-bottom:1px solid var(--border);" : ""}"></div>
              <div class="swatch-meta">
                <strong>${escapeHtml(c.name)}</strong>
                <code>${c.hex}</code>
                <div style="font-size:0.74rem;color:var(--ink-muted);margin-top:4px;">${escapeHtml(c.role)}</div>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="grid-2">
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Style (${escapeHtml(s.designSystem.typography.font)})</th><th>Size</th><th>Line Height</th></tr></thead>
              <tbody>
                ${s.designSystem.typography.scale.map(row => `
                  <tr><td><strong>${escapeHtml(row.name)}</strong></td><td><code>${row.size}</code></td><td><code>${row.lineHeight}</code></td></tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="card-panel">
            <h3>Layout Grid & Iconography</h3>
            <p class="cs-prose" style="font-size:0.9rem;margin-bottom:14px;">Designed on a responsive mobile grid with 17 custom UI icons (Home, Store, Calendar, Profile, Gallery, Flash, Bell, Edit Pencil, Check, Close, Shutter, etc.).</p>
            <div class="grid-2" style="gap:10px;">
              <div style="background:var(--bg-subtle);padding:12px;border-radius:10px;"><small style="color:var(--ink-muted);">Columns</small><div style="font-weight:700;">${s.designSystem.grid.columns} (${s.designSystem.grid.type})</div></div>
              <div style="background:var(--bg-subtle);padding:12px;border-radius:10px;"><small style="color:var(--ink-muted);">Spacing</small><div style="font-weight:700;">Margin ${s.designSystem.grid.margin} · Gutter ${s.designSystem.grid.gutter}</div></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:14px;height:46px;">
              ${Array(6).fill('<div style="background:rgba(0,137,123,0.14);border-radius:4px;"></div>').join("")}
            </div>
          </div>
        </div>
      </section>

      <section id="conclusion" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">08 / Conclusion</div>
        <h2>Closing Reflection</h2>
        <div class="card-panel">
          <p class="cs-prose">${escapeHtml(s.conclusion)}</p>
        </div>
      </section>
    `;

    return {
      toc,
      contentHtml,
      bind: () => {
        const flowStage = document.getElementById("mt-flow-stage");
        function renderFlow(key) {
          const fl = s.taskFlows[key];
          flowStage.innerHTML = `
            <h3 style="margin-bottom:4px;">${escapeHtml(fl.title)}</h3>
            <p style="margin:0 0 16px;font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(fl.subtitle)}</p>
            <div class="flow-steps">
              ${fl.steps.map((st, idx) => `
                <span class="flow-node" style="${idx === fl.steps.length - 1 ? "background:#00897B;color:#fff;border-color:#00897B;" : ""}">${idx + 1}. ${escapeHtml(st)}</span>
                ${idx < fl.steps.length - 1 ? '<span class="flow-arrow">→</span>' : ""}
              `).join("")}
            </div>
          `;
        }
        renderFlow("ai");
        detailView.querySelectorAll("[data-mt-flow]").forEach(btn => {
          btn.addEventListener("click", () => {
            detailView.querySelectorAll("[data-mt-flow]").forEach(b => b.classList.toggle("active", b === btn));
            renderFlow(btn.dataset.mtFlow);
          });
        });

        const screenStage = document.getElementById("mt-screen-stage");
        function renderScreen(id) {
          const item = s.screenWalkthrough.find(x => x.id === id);
          let phoneBody = "";
          if (id === "home") {
            phoneBody = `
              <div style="display:flex;justify-content:space-between;font-weight:700;color:#00897B;margin-bottom:14px;"><span>MedTracK</span><span>12:30</span></div>
              <div style="background:#F0FAF8;border-radius:14px;padding:18px;text-align:center;margin-bottom:14px;">
                <div style="font-size:1.5rem;margin-bottom:6px;">💊</div>
                <div style="font-weight:700;font-size:0.82rem;line-height:1.35;">Let's get started with MedTrack by adding your medication reminders.</div>
              </div>
              <div style="background:#00897B;color:#fff;text-align:center;padding:10px;border-radius:10px;font-weight:700;margin-bottom:8px;">Add Reminders with AI</div>
              <div style="border:1.5px solid #00897B;color:#00897B;text-align:center;padding:10px;border-radius:10px;font-weight:700;margin-bottom:14px;">Add Reminders Manually</div>
              <div style="display:flex;justify-content:space-around;padding-top:10px;border-top:1px solid #EEE;color:#696B79;font-size:0.7rem;"><span>Home</span><span>Store</span><span>Calendar</span><span>Profile</span></div>
            `;
          } else if (id === "reminders") {
            phoneBody = `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <div><strong>Upcoming</strong><div style="font-size:0.7rem;color:#696B79;">at 1:30 PM</div></div>
                <span style="background:#FFB74D;color:#121C1B;padding:3px 9px;border-radius:99px;font-size:0.68rem;font-weight:700;">Alerts ON</span>
              </div>
              <div style="background:#00897B;color:#fff;padding:9px 10px;border-radius:10px;margin-bottom:6px;display:flex;justify-content:space-between;"><div><strong>Sinarest</strong><div style="font-size:0.66rem;opacity:0.85;">1 tab · 3x/day</div></div><strong>2/3 ✓</strong></div>
              <div style="background:#00897B;color:#fff;padding:9px 10px;border-radius:10px;margin-bottom:6px;display:flex;justify-content:space-between;"><div><strong>Cetjoint</strong><div style="font-size:0.66rem;opacity:0.85;">1 tab · 3x/day</div></div><strong>2/2</strong></div>
              <div style="background:#F8F6F2;padding:8px 10px;border-radius:9px;margin-bottom:8px;display:flex;justify-content:space-between;font-size:0.72rem;"><span>Gutokay · 1/3</span><span style="color:#00897B;font-weight:600;">3:00 PM</span></div>
              <div style="border-top:1px solid #EEE;padding-top:8px;">
                <div style="font-size:0.68rem;font-weight:700;color:#696B79;margin-bottom:5px;">RESTOCK MEDICINES</div>
                <div style="display:flex;justify-content:space-between;align-items:center;background:#FFF8EC;padding:7px 9px;border-radius:8px;">
                  <div><strong>Dolo 650 Tablet</strong><div style="font-size:0.65rem;color:#696B79;">15 tablets · 12% OFF</div></div>
                  <strong style="color:#00897B;">₹29 +</strong>
                </div>
              </div>
            `;
          } else if (id === "details") {
            phoneBody = `
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong>← Paracetamol</strong><span style="color:#00897B;font-weight:700;">Edit ✎</span></div>
              <div style="font-size:0.72rem;color:#696B79;margin-bottom:8px;">500mg · Upcoming at 1:30 PM</div>
              <div style="display:flex;justify-content:space-between;font-size:0.7rem;margin-bottom:4px;"><span>Progress</span><strong>2 / 45</strong></div>
              <div style="height:6px;background:#E6F4F2;border-radius:99px;margin-bottom:10px;"><div style="width:12%;height:100%;background:#00897B;border-radius:99px;"></div></div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:10px;text-align:center;">
                <div style="background:#00897B;color:#fff;padding:6px 4px;border-radius:8px;font-size:0.66rem;font-weight:600;">1 Tablet</div>
                <div style="background:#00897B;color:#fff;padding:6px 4px;border-radius:8px;font-size:0.66rem;font-weight:600;">3x / Day</div>
                <div style="background:#00897B;color:#fff;padding:6px 4px;border-radius:8px;font-size:0.66rem;font-weight:600;">15 Days</div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <div style="background:#F4F7F6;padding:8px;border-radius:9px;text-align:center;"><div style="font-size:0.65rem;color:#696B79;">Success Rate</div><strong style="color:#00897B;font-size:1rem;">100%</strong></div>
                <div style="background:#FFF8EC;padding:8px;border-radius:9px;text-align:center;"><div style="font-size:0.65rem;color:#696B79;">Next take in</div><strong style="color:#B45309;font-size:1rem;">2h 25m</strong></div>
              </div>
            `;
          } else {
            phoneBody = `
              <div style="font-weight:700;margin-bottom:8px;">Scan Your Prescription</div>
              <div style="background:#121C1B;color:#fff;border-radius:12px;padding:16px;text-align:center;margin-bottom:10px;">
                <div style="border:1.5px dashed #FFB74D;border-radius:8px;padding:16px 8px;font-size:0.7rem;">Rx Camera Viewfinder<br/><span style="opacity:0.7;">Tap to scan prescription</span></div>
              </div>
              <div style="background:#F4F7F6;border-radius:9px;padding:9px;font-size:0.72rem;margin-bottom:8px;">
                <strong>Previously Scanned Prescriptions</strong>
                <div style="color:#00897B;font-size:0.68rem;margin-top:2px;">View Past Prescriptions →</div>
              </div>
              <div style="border-top:1px solid #EEE;padding-top:8px;font-size:0.7rem;color:#4C4A46;">
                <strong>Manual Inventory Alert:</strong> 30 pills · Remind when 10 pills remain
              </div>
            `;
          }

          screenStage.innerHTML = `
            <div class="walkthrough-split">
              <div>
                <div class="cs-block-label" style="color:${cs.accent};">${escapeHtml(item.label)}</div>
                <h3 style="font-size:1.25rem;margin-bottom:12px;">${escapeHtml(item.title)}</h3>
                <ul style="margin:0;padding-left:18px;display:grid;gap:10px;color:var(--ink-secondary);font-size:0.92rem;">
                  ${item.annotations.map(a => `<li>${escapeHtml(a)}</li>`).join("")}
                </ul>
              </div>
              <div class="phone-device">
                <div class="phone-notch"></div>
                ${phoneBody}
              </div>
            </div>
          `;
        }
        renderScreen("home");
        detailView.querySelectorAll("[data-mt-screen]").forEach(btn => {
          btn.addEventListener("click", () => {
            detailView.querySelectorAll("[data-mt-screen]").forEach(b => b.classList.toggle("active", b === btn));
            renderScreen(btn.dataset.mtScreen);
          });
        });
      }
    };
  }

  function renderHarvestlyBody(cs) {
    const s = cs.sections;
    const toc = [
      ["overview", "Problem & Objectives"],
      ["outcomes", "9 → 5 Checkout Impact"],
      ["walkthrough", "5-Module UI Walkthrough"],
      ["process", "Process & Wireframes"],
      ["system", "Brand & Design System"]
    ];

    const contentHtml = `
      <section id="overview" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">01 / Overview</div>
        <h2>Problem Statement & UX Objectives</h2>
        <div class="grid-2">
          <div class="card-panel">
            <h3>Problem Statement</h3>
            <p class="cs-prose" style="font-size:0.92rem;">${escapeHtml(s.problemStatement)}</p>
          </div>
          <div class="card-panel">
            <h3>4 Core UX Objectives</h3>
            <ol style="margin:8px 0 0;padding-left:18px;display:grid;gap:8px;font-size:0.92rem;color:var(--ink-secondary);">
              ${s.uxObjectives.map(o => `<li>${escapeHtml(o)}</li>`).join("")}
            </ol>
          </div>
        </div>
      </section>

      <section id="outcomes" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">02 / Measurable Impact</div>
        <h2>Key Outcomes: Discovery to Checkout (9 → 5 Steps)</h2>
        <div class="grid-4" style="margin-bottom:20px;">
          ${s.keyOutcomes.map(k => `
            <div class="card-panel" style="padding:18px;">
              <div style="font-family:var(--font-display);font-size:1.75rem;color:${cs.accent};line-height:1.1;">${escapeHtml(k.metric)}</div>
              <h3 style="margin:8px 0 6px;font-size:0.95rem;">${escapeHtml(k.title)}</h3>
              <p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);">${escapeHtml(k.desc)}</p>
            </div>
          `).join("")}
        </div>
        <div class="grid-2">
          <div class="card-panel" style="background:#FDF7F5;">
            <div class="cs-block-label" style="color:#B45309;">Traditional E-Grocery (9 Steps)</div>
            <ol style="margin:8px 0 0;padding-left:18px;font-size:0.84rem;color:var(--ink-secondary);display:grid;gap:5px;">
              ${s.checkoutComparison.before.map(b => `<li>${escapeHtml(b)}</li>`).join("")}
            </ol>
          </div>
          <div class="card-panel" style="background:#F3FAF4;border-color:#B7DFB9;">
            <div class="cs-block-label" style="color:#2E7D32;">Harvestly Redesigned Flow (5 Steps · −44%)</div>
            <ol style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;color:#1B4332;font-weight:500;display:grid;gap:8px;">
              ${s.checkoutComparison.after.map(a => `<li>${escapeHtml(a)}</li>`).join("")}
            </ol>
          </div>
        </div>
      </section>

      <section id="walkthrough" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">03 / Interactive UI Walkthrough</div>
        <h2>End-to-End Shopping Experience</h2>
        <div class="tab-strip">
          ${s.uiWalkthrough.map((w, i) => `
            <button class="tab-btn ${i === 0 ? "active" : ""}" data-hv-tab="${w.id}">${w.step}. ${escapeHtml(w.label)}</button>
          `).join("")}
        </div>
        <div id="hv-stage" class="card-panel"></div>
      </section>

      <section id="process" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">04 / Process & Tools</div>
        <h2>Design Process & 12 Low-Fidelity Wireframes</h2>
        <div class="process-row" style="margin-bottom:20px;">
          ${s.designProcess.map(p => `
            <div class="process-step">
              <div class="process-step-num" style="color:${cs.accent};">${p.step}</div>
              <h4>${escapeHtml(p.name)}</h4>
              <ul>${p.activities.map(a => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </div>
        <div class="grid-2">
          <div class="card-panel">
            <h3>12 Paper Wireframe Screens Sketched</h3>
            <div class="tag-list" style="margin-top:10px;">
              ${s.designSystem.wireframeScreens.map(w => `<span class="tag">${escapeHtml(w)}</span>`).join("")}
            </div>
          </div>
          <div class="card-panel">
            <h3>Tools Used</h3>
            <ul style="margin:10px 0 0;padding-left:18px;display:grid;gap:8px;font-size:0.9rem;color:var(--ink-secondary);">
              ${s.tools.map(t => `<li><strong>${escapeHtml(t.name)}</strong> — ${escapeHtml(t.role)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <section id="system" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">05 / Brand Identity</div>
        <h2>Why Green & Lato Typography</h2>
        <div class="card-panel" style="margin-bottom:18px;border-left:4px solid #2E7D32;">
          <h3>Why Green as a Primary Color?</h3>
          <p class="cs-prose" style="font-size:0.92rem;">${escapeHtml(s.designSystem.primaryRationale)}</p>
        </div>
        <div class="swatch-grid" style="margin-bottom:18px;">
          ${s.designSystem.colors.map(c => `
            <div class="swatch-card">
              <div class="swatch-color" style="background:${c.hex};${c.bordered ? "border-bottom:1px solid var(--border);" : ""}"></div>
              <div class="swatch-meta">
                <strong>${escapeHtml(c.name)}</strong>
                <code>${c.hex}</code>
                <div style="font-size:0.74rem;color:var(--ink-muted);margin-top:4px;">${escapeHtml(c.role)}</div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="card-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px;">
            <div>
              <h3 style="margin-bottom:4px;">Typography: ${escapeHtml(s.designSystem.typography.font)}</h3>
              <p style="margin:0;font-size:0.86rem;color:var(--ink-muted);">Weights: ${s.designSystem.typography.weights.join(" · ")}</p>
            </div>
            <div class="tag-list">
              ${s.designSystem.typography.sizes.map(sz => `<span class="tag">${escapeHtml(sz)}</span>`).join("")}
            </div>
          </div>
        </div>
      </section>
    `;

    return {
      toc,
      contentHtml,
      bind: () => {
        const stage = document.getElementById("hv-stage");
        function renderTab(id) {
          const item = s.uiWalkthrough.find(x => x.id === id);
          let screen = "";
          if (id === "homepage") {
            screen = `
              <div style="font-size:0.7rem;color:#696B79;margin-bottom:8px;">📍 Gurugram · Sector 12</div>
              <div style="background:#2E7D32;color:#fff;padding:12px;border-radius:12px;margin-bottom:10px;">
                <div style="font-size:0.64rem;opacity:0.85;">ONLY TODAY · VEGAN DAY</div>
                <div style="font-weight:700;font-size:0.9rem;">Big Sale Up To 50% Off</div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;text-align:center;">
                <div style="background:#ECF7ED;padding:8px 4px;border-radius:8px;font-weight:700;color:#2E7D32;font-size:0.72rem;">Fruits</div>
                <div style="background:#ECF7ED;padding:8px 4px;border-radius:8px;font-weight:700;color:#2E7D32;font-size:0.72rem;">Vegetables</div>
                <div style="background:#ECF7ED;padding:8px 4px;border-radius:8px;font-weight:700;color:#2E7D32;font-size:0.72rem;">Spices</div>
              </div>
              <div style="background:#161513;color:#fff;padding:8px 12px;border-radius:99px;display:flex;justify-content:space-between;font-size:0.72rem;font-weight:700;"><span>View Cart · 1 Item</span><span>→</span></div>
            `;
          } else if (id === "product") {
            screen = `
              <div style="background:#ECF7ED;border-radius:12px;padding:18px;text-align:center;margin-bottom:10px;font-size:2rem;">🍋</div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <strong>Lemon (220g - 250g)</strong>
                <span style="background:#DCFCE7;color:#166534;padding:2px 6px;border-radius:4px;font-size:0.66rem;font-weight:700;">21% OFF</span>
              </div>
              <div style="margin:4px 0 10px;font-size:0.86rem;"><strong style="color:#2E7D32;">₹16</strong> <s style="color:#76726B;font-size:0.74rem;">MRP ₹22</s></div>
              <div style="background:#F8F6F2;padding:9px;border-radius:8px;font-size:0.7rem;color:#4C4A46;margin-bottom:10px;">
                <strong>Health Benefits:</strong> Rich in Vitamin C. Adds fresh zest to drinks, salads & marinades.
              </div>
              <div style="background:#2E7D32;color:#fff;text-align:center;padding:9px;border-radius:10px;font-weight:700;">Add to Cart</div>
            `;
          } else if (id === "cart") {
            screen = `
              <div style="font-weight:700;margin-bottom:10px;">My Cart</div>
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px;background:#F8F6F2;border-radius:9px;margin-bottom:10px;">
                <div><strong>Garden Tomato</strong><div style="font-size:0.66rem;color:#696B79;">220g–250g · ₹51</div></div>
                <span style="background:#2E7D32;color:#fff;padding:3px 9px;border-radius:6px;font-weight:700;">− 1 +</span>
              </div>
              <div style="font-size:0.74rem;display:grid;gap:5px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;"><span>Items total</span><span><s>₹65</s> <strong>₹51</strong></span></div>
                <div style="display:flex;justify-content:space-between;color:#696B79;"><span>Delivery charge</span><span>₹30</span></div>
                <div style="display:flex;justify-content:space-between;color:#696B79;"><span>Handling charge</span><span>₹11</span></div>
                <div style="display:flex;justify-content:space-between;border-top:1px solid #EEE;padding-top:6px;font-weight:700;"><span>Grand total</span><span style="color:#2E7D32;">₹72</span></div>
              </div>
              <div style="background:#2E7D32;color:#fff;text-align:center;padding:9px;border-radius:10px;font-weight:700;">Buy Now</div>
            `;
          } else if (id === "address") {
            screen = `
              <div style="font-weight:700;margin-bottom:8px;">Select Delivery Location</div>
              <div style="background:#ECF7ED;color:#2E7D32;padding:9px;border-radius:9px;font-weight:700;font-size:0.74rem;margin-bottom:8px;">◎ Use Current Location ›<div style="font-weight:400;font-size:0.65rem;color:#4C4A46;">F25G+QMR, Jacobpura, Sector 12, Gurugram</div></div>
              <div style="font-size:0.68rem;color:#696B79;margin-bottom:6px;">SAVE ADDRESS AS</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
                <span style="background:#2E7D32;color:#fff;padding:4px 9px;border-radius:99px;font-size:0.68rem;font-weight:700;">Home</span>
                <span style="background:#F4F2EE;padding:4px 9px;border-radius:99px;font-size:0.68rem;">Work</span>
                <span style="background:#F4F2EE;padding:4px 9px;border-radius:99px;font-size:0.68rem;">Hotel</span>
                <span style="background:#F4F2EE;padding:4px 9px;border-radius:99px;font-size:0.68rem;">Other</span>
              </div>
              <div style="background:#F8F6F2;padding:8px;border-radius:8px;font-size:0.7rem;">Ordering for: <strong>Myself</strong> · 246/56A, Sector 16</div>
            `;
          } else {
            screen = `
              <div style="background:#FEF3C7;border-radius:10px;padding:10px;text-align:center;margin-bottom:10px;">
                <span style="background:#2E7D32;color:#fff;padding:3px 10px;border-radius:99px;font-size:0.68rem;font-weight:700;">Arriving in 10 minutes</span>
                <div style="font-size:0.7rem;margin-top:6px;font-weight:600;">I'm Gaurav Jamini, your delivery partner</div>
              </div>
              <div style="font-size:0.7rem;color:#696B79;margin-bottom:5px;">Saved Payment: <strong>Visa •••• 8932</strong> · UPI</div>
              <div style="font-size:0.7rem;margin-bottom:6px;">Leave a tip:</div>
              <div style="display:flex;gap:6px;margin-bottom:10px;">
                <span style="border:1px solid #2E7D32;color:#2E7D32;padding:4px 8px;border-radius:6px;font-weight:700;font-size:0.7rem;">₹10</span>
                <span style="background:#2E7D32;color:#fff;padding:4px 8px;border-radius:6px;font-weight:700;font-size:0.7rem;">₹50</span>
                <span style="border:1px solid #DDD;padding:4px 8px;border-radius:6px;font-size:0.7rem;">₹75</span>
                <span style="border:1px solid #DDD;padding:4px 8px;border-radius:6px;font-size:0.7rem;">Other</span>
              </div>
              <div style="font-size:0.68rem;color:#4C4A46;">Past orders delivered in 4–12 min with 1-tap Reorder.</div>
            `;
          }

          stage.innerHTML = `
            <div class="walkthrough-split">
              <div>
                <div class="cs-block-label" style="color:${cs.accent};">Module ${item.step} · ${escapeHtml(item.label)}</div>
                <h3 style="font-size:1.3rem;margin-bottom:10px;">${escapeHtml(item.title)}</h3>
                <p class="cs-prose">${escapeHtml(item.description)}</p>
              </div>
              <div class="phone-device">
                <div class="phone-notch"></div>
                ${screen}
              </div>
            </div>
          `;
        }
        renderTab("homepage");
        detailView.querySelectorAll("[data-hv-tab]").forEach(btn => {
          btn.addEventListener("click", () => {
            detailView.querySelectorAll("[data-hv-tab]").forEach(b => b.classList.toggle("active", b === btn));
            renderTab(btn.dataset.hvTab);
          });
        });
      }
    };
  }

  function renderPawsitivelyBody(cs) {
    const s = cs.sections;
    const toc = [
      ["overview", "Problem & Hypothesis"],
      ["research", "Secondary & Survey Data"],
      ["analyze", "Persona & Affinity Map"],
      ["competitive", "Competitive Matrix"],
      ["ideate", "Features & User Flows"],
      ["design", "Design System & UI"],
      ["conclusion", "Conclusion"]
    ];

    const affinityKeys = Object.keys(s.affinityMap);

    const contentHtml = `
      <section id="overview" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">01 / Problem & Hypothesis</div>
        <h2>Solving Pet Buying, Adoption & 24×7 Vet Access</h2>
        <div class="card-panel" style="margin-bottom:18px;">
          <h3>Problem Statement</h3>
          <p class="cs-prose">${escapeHtml(s.problemStatement)}</p>
        </div>
        <div class="card-panel" style="margin-bottom:18px;">
          <h3>Hypothesis</h3>
          <p class="cs-prose" style="margin-bottom:14px;">${escapeHtml(s.hypothesis)}</p>
          <div class="grid-2">
            ${s.hypothesisPoints.map((pt, i) => `
              <div style="background:var(--bg-subtle);padding:14px 16px;border-radius:10px;font-size:0.88rem;">
                <strong style="color:${cs.accent};">0${i + 1}.</strong> ${escapeHtml(pt)}
              </div>
            `).join("")}
          </div>
        </div>
        <div class="process-row">
          ${s.designProcess.map(p => `
            <div class="process-step">
              <div class="process-step-num" style="color:${cs.accent};">${p.step}</div>
              <h4>${escapeHtml(p.name)}</h4>
              <ul>${p.activities.map(a => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </div>
      </section>

      <section id="research" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">02 / Research</div>
        <h2>Play Store Audit, Google Survey & Interviews</h2>
        <div class="grid-3" style="margin-bottom:18px;">
          ${s.secondaryResearch.appsAudited.map(app => `
            <div class="card-panel" style="padding:18px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <strong style="font-size:0.9rem;">${escapeHtml(app.name)}</strong>
                <span class="tag">${escapeHtml(app.rating)}</span>
              </div>
              <p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);">${escapeHtml(app.issues)}</p>
            </div>
          `).join("")}
        </div>

        <h3 style="margin:18px 0 12px;">Primary Survey Metrics (Google Forms)</h3>
        <div class="stat-bar-list" style="margin-bottom:18px;">
          ${s.surveyStats.map(st => `
            <div class="stat-bar-card">
              <div class="stat-bar-top">
                <span class="stat-ratio" style="color:${cs.accent};">${escapeHtml(st.ratio)}</span>
                <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--ink-muted);">${st.pct}%</span>
              </div>
              <div class="stat-track"><div class="stat-fill" style="width:${st.pct}%;background:${cs.accent};"></div></div>
              <div style="font-size:0.86rem;color:var(--ink-secondary);">${escapeHtml(st.label)}</div>
            </div>
          `).join("")}
        </div>

        <div class="grid-2">
          <div class="card-panel">
            <h3>User Interview Insights (5 Participants)</h3>
            <ul style="margin:10px 0 0;padding-left:18px;display:grid;gap:8px;font-size:0.88rem;color:var(--ink-secondary);">
              ${s.interviewInsights.map(ins => `<li>${escapeHtml(ins)}</li>`).join("")}
            </ul>
          </div>
          <div class="card-panel">
            <h3>Research Artifacts & Sampling</h3>
            <ul style="margin:10px 0 14px;padding-left:18px;display:grid;gap:6px;font-size:0.88rem;color:var(--ink-secondary);">
              ${s.samplingDecisions.map(d => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
            <div class="hero-cta-row">
              <a class="btn btn-outline" href="${cs.externalLinks.survey}" target="_blank" rel="noopener noreferrer">Survey Form ↗</a>
              <a class="btn btn-outline" href="${cs.externalLinks.interviewGuide}" target="_blank" rel="noopener noreferrer">Interview Guide ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section id="analyze" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">03 / Analyze</div>
        <h2>Persona & Interactive Affinity Map</h2>
        <div class="card-panel" style="margin-bottom:20px;border-left:4px solid ${cs.accent};">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-bottom:10px;">
            <div>
              <h3 style="font-size:1.3rem;margin:0;">${escapeHtml(s.persona.name)}</h3>
              <div style="font-size:0.85rem;color:var(--ink-muted);">${escapeHtml(s.persona.age)} · ${escapeHtml(s.persona.occupation)} · Pet: ${escapeHtml(s.persona.petName)}</div>
            </div>
            <span class="tag" style="background:${cs.accentSoft};color:${cs.accent};border-color:transparent;">"${escapeHtml(s.persona.quote)}"</span>
          </div>
          <p class="cs-prose" style="font-size:0.9rem;margin-bottom:12px;">${escapeHtml(s.persona.bio)}</p>
          <div class="tag-list">
            ${s.persona.traits.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>

        <div class="tab-strip">
          <button class="tab-btn active" data-pp-aff="all">All Affinity Notes</button>
          ${affinityKeys.map(k => `<button class="tab-btn" data-pp-aff="${escapeHtml(k)}">${escapeHtml(k)}</button>`).join("")}
        </div>
        <div id="pp-affinity-grid" class="grid-2"></div>
      </section>

      <section id="competitive" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">04 / Competitive Analysis</div>
        <h2>Feature Gap Matrix</h2>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Feature</th>
                ${s.competitiveAnalysis.competitors.map(c => `<th>${escapeHtml(c)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${s.competitiveAnalysis.rows.map(r => `
                <tr>
                  <td><strong>${escapeHtml(r.feature)}</strong></td>
                  ${r.values.map((v, idx) => `<td style="${idx === 3 ? "background:" + cs.accentSoft + ";font-weight:700;" : ""}">${v ? "✅ Available" : "—"}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ideate" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">05 / Ideate</div>
        <h2>User Stories, Core Features & Interactive Flows</h2>
        <div class="grid-2" style="margin-bottom:20px;">
          ${s.features.map((f, i) => `
            <div class="card-panel">
              <div class="cs-block-label" style="color:${cs.accent};">Feature 0${i + 1}</div>
              <h3>${escapeHtml(f.title)}</h3>
              <p class="cs-prose" style="font-size:0.88rem;">${escapeHtml(f.desc)}</p>
            </div>
          `).join("")}
        </div>
        <div class="card-panel" style="margin-bottom:18px;">
          <h3>4 User Stories Mapped to Features</h3>
          <ul style="margin:10px 0 0;padding-left:18px;display:grid;gap:6px;font-size:0.9rem;color:var(--ink-secondary);">
            ${s.userStories.map(u => `<li>"${escapeHtml(u)}"</li>`).join("")}
          </ul>
        </div>
        <div class="card-panel">
          <h3>Interactive User Flow Explorer</h3>
          <p style="margin:0 0 12px;font-size:0.84rem;color:var(--ink-muted);">Entry: ${s.userFlow.entry.join(" → ")}</p>
          <div class="tab-strip">
            ${s.userFlow.branches.map((b, i) => `<button class="tab-btn ${i === 0 ? "active" : ""}" data-pp-flow="${i}">${escapeHtml(b.name)}</button>`).join("")}
          </div>
          <div id="pp-flow-stage" class="flow-steps"></div>
        </div>
      </section>

      <section id="design" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">06 / Visual Design</div>
        <h2>Warm Earthy Brown System & Hi-Fi Screens</h2>
        <div class="card-panel" style="margin-bottom:18px;border-left:4px solid ${cs.accent};">
          <h3>Why Brown as a Primary Color?</h3>
          <p class="cs-prose" style="font-size:0.9rem;">${escapeHtml(s.designSystem.primaryRationale)}</p>
        </div>
        <div class="swatch-grid" style="margin-bottom:18px;">
          ${s.designSystem.colors.map(c => `
            <div class="swatch-card">
              <div class="swatch-color" style="background:${c.hex};${c.bordered ? "border-bottom:1px solid var(--border);" : ""}"></div>
              <div class="swatch-meta"><strong>${escapeHtml(c.name)}</strong><code>${c.hex}</code><div style="font-size:0.74rem;color:var(--ink-muted);margin-top:4px;">${escapeHtml(c.role)}</div></div>
            </div>
          `).join("")}
        </div>
        <div class="card-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center;">
            <div>
              <h3 style="margin-bottom:4px;">Typography: ${escapeHtml(s.designSystem.typography.font)}</h3>
              <p style="margin:0;font-size:0.86rem;color:var(--ink-muted);">Weights: ${s.designSystem.typography.weights.join(" · ")} · 32 Hi-Fi Screens + Empty States</p>
            </div>
            <div class="tag-list">${s.designSystem.typography.sizes.map(sz => `<span class="tag">${escapeHtml(sz)}</span>`).join("")}</div>
          </div>
        </div>
      </section>

      <section id="conclusion" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">07 / Conclusion</div>
        <h2>Business & User Impact</h2>
        <div class="card-panel"><p class="cs-prose">${escapeHtml(s.conclusion)}</p></div>
      </section>
    `;

    return {
      toc,
      contentHtml,
      bind: () => {
        const affGrid = document.getElementById("pp-affinity-grid");
        function renderAff(filter) {
          const keys = filter === "all" ? affinityKeys : [filter];
          affGrid.innerHTML = keys.map(k => `
            <div class="card-panel">
              <div class="cs-block-label" style="color:${cs.accent};">${escapeHtml(k)}</div>
              <ul style="margin:8px 0 0;padding-left:16px;display:grid;gap:8px;font-size:0.86rem;color:var(--ink-secondary);">
                ${s.affinityMap[k].map(n => `<li>${escapeHtml(n)}</li>`).join("")}
              </ul>
            </div>
          `).join("");
        }
        renderAff("all");
        detailView.querySelectorAll("[data-pp-aff]").forEach(btn => {
          btn.addEventListener("click", () => {
            detailView.querySelectorAll("[data-pp-aff]").forEach(b => b.classList.toggle("active", b === btn));
            renderAff(btn.dataset.ppAff);
          });
        });

        const flowEl = document.getElementById("pp-flow-stage");
        function renderBranch(idx) {
          const b = s.userFlow.branches[idx];
          const allSteps = ["Home Page", b.name, ...b.steps];
          flowEl.innerHTML = allSteps.map((st, i) => `
            <span class="flow-node" style="${i === allSteps.length - 1 ? "background:#795548;color:#fff;border-color:#795548;" : ""}">${escapeHtml(st)}</span>
            ${i < allSteps.length - 1 ? '<span class="flow-arrow">→</span>' : ""}
          `).join("");
        }
        renderBranch(0);
        detailView.querySelectorAll("[data-pp-flow]").forEach(btn => {
          btn.addEventListener("click", () => {
            detailView.querySelectorAll("[data-pp-flow]").forEach(b => b.classList.toggle("active", b === btn));
            renderBranch(Number(btn.dataset.ppFlow));
          });
        });
      }
    };
  }

  function renderSpecscartWireframe(auditId, mode) {
    if (auditId === "landing") {
      if (mode === "before") {
        return `
          <div class="wireframe-frame">
            <div style="font-size:0.72rem;color:#696B79;border-bottom:1px solid #DDD;padding-bottom:6px;margin-bottom:10px;display:flex;justify-content:space-between;">
              <span>Free Returns | 24 Hr Dispatch | Offers</span>
              <span style="text-decoration:underline;">Help | Login | Register (tiny)</span>
            </div>
            <div class="grid-2" style="gap:10px;">
              <div style="background:#F3E8FF;padding:12px;border-radius:8px;">
                <strong style="font-size:0.84rem;">HOP INTO EASTER WITH STYLE</strong>
                <div style="font-size:0.74rem;color:#4C4A46;margin:4px 0 8px;">Free Sunglasses Tints</div>
                <span class="tag">Glasses</span> <span class="tag">Sunglasses</span>
              </div>
              <div style="background:#FFF;border:1px dashed #B8B2A7;padding:12px;border-radius:8px;font-size:0.76rem;">
                <div><strong>Blue Light Glasses</strong> + <strong>Try at Home</strong></div>
                <div style="color:#B45309;margin-top:6px;">⚠ Ambiguous heading: "24hr dispatch & Venture Further 2018"</div>
              </div>
            </div>
          </div>
        `;
      }
      return `
        <div class="wireframe-frame" style="background:#F0FDFA;border-color:#99F6E4;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong style="color:#4C1D95;">Specscart.</strong>
            <div style="font-size:0.72rem;color:#4C4A46;">Glasses · Sunglasses · Try at home · Eye test</div>
            <div style="display:flex;gap:6px;">
              <span class="mini-chip" style="border:1px solid #0D9488;color:#0D9488;padding:4px 10px;">Log In</span>
              <span class="mini-chip" style="background:#0D9488;color:#fff;padding:4px 10px;">Sign Up</span>
            </div>
          </div>
          <div style="background:#0D9488;color:#fff;text-align:center;padding:6px;border-radius:6px;font-size:0.74rem;font-weight:600;margin-bottom:10px;">
            Free Shipping & 24 hour Dispatch. Even on weekends!
          </div>
          <div style="background:#FFF;border-radius:10px;padding:16px;text-align:center;">
            <div style="font-family:var(--font-display);font-size:1.5rem;">Summertime Hues</div>
            <div style="font-size:0.8rem;color:#4C4A46;margin-bottom:10px;">A spectrum of summer colors is live now!</div>
            <span class="btn btn-primary" style="padding:6px 14px;font-size:0.76rem;">Glasses</span>
            <span class="btn btn-outline" style="padding:6px 14px;font-size:0.76rem;">Sunglasses</span>
          </div>
        </div>
      `;
    }

    if (auditId === "style") {
      if (mode === "before") {
        return `<div class="wireframe-frame"><div style="font-size:0.84rem;color:#4C4A46;padding:10px;background:#FFF;border:1px solid #DDD;"><strong>Choose Style |</strong> Clip-on &nbsp; Round &nbsp; Rectangular &nbsp; Rimless &nbsp; Cat Eye &nbsp; Wayfarer &nbsp; Halfrim &nbsp; Aviator &nbsp; Square</div><p style="margin:8px 0 0;font-size:0.78rem;color:#B45309;">Blends in like plain copy — easy for shoppers to miss.</p></div>`;
      }
      return `
        <div class="wireframe-frame" style="background:#F0FDFA;border-color:#99F6E4;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div><strong>Choose your style</strong><div style="font-size:0.74rem;color:#4C4A46;">From our hottest collection</div></div>
            <div style="display:flex;gap:6px;"><span class="tag">‹</span><span class="tag">›</span></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;text-align:center;">
            ${["Clip-on", "Round", "Rectangular", "Rimless", "Cat Eye"].map(st => `
              <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:10px 6px;">
                <div style="font-size:1.1rem;margin-bottom:4px;">👓</div>
                <div style="font-size:0.74rem;font-weight:700;">${st}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (auditId === "offers") {
      if (mode === "before") {
        return `<div class="wireframe-frame"><p style="margin:0;font-size:0.82rem;color:#4C4A46;background:#FFF;padding:12px;border:1px solid #DDD;">"With 50% less prices of glasses online than market price, free tracked 24hr delivery even on weekends and no hidden costs, it's finally easy to own 5 – even 10 – pairs of new glasses..."</p><p style="margin:8px 0 0;font-size:0.76rem;color:#B45309;">Key value props buried inside a single dense paragraph.</p></div>`;
      }
      return `
        <div class="wireframe-frame" style="background:#F0FDFA;border-color:#99F6E4;">
          <div class="grid-3" style="margin-bottom:10px;">
            <div style="background:#FFF;padding:12px;border-radius:10px;text-align:center;"><strong style="color:#0D9488;">50% less prices</strong></div>
            <div style="background:#FFF;padding:12px;border-radius:10px;text-align:center;"><strong style="color:#0D9488;">24hr delivery</strong></div>
            <div style="background:#FFF;padding:12px;border-radius:10px;text-align:center;"><strong style="color:#0D9488;">No hidden cost</strong></div>
          </div>
          <div style="text-align:center;font-size:0.78rem;font-weight:700;color:#4C1D95;">Anti Glare &nbsp;|&nbsp; Anti UV &nbsp;|&nbsp; Anti Scratch</div>
        </div>
      `;
    }

    if (auditId === "videos") {
      if (mode === "before") {
        return `<div class="wireframe-frame"><div class="grid-2"><div style="background:#DDD;border-radius:6px;padding:18px;text-align:center;font-size:0.78rem;">Video Player<div style="margin-top:8px;font-size:0.68rem;">[5 cramped horizontal thumbs below]</div></div><div style="font-size:0.78rem;"><strong>Superheroes who Make Your Designer Frames</strong><div style="margin-top:8px;display:grid;gap:4px;max-width:110px;"><span class="tag">Glasses</span><span class="tag">Sunglasses</span></div></div></div></div>`;
      }
      return `<div class="wireframe-frame" style="background:#F0FDFA;border-color:#99F6E4;"><div class="grid-2" style="align-items:center;"><div style="background:#0D9488;color:#fff;border-radius:10px;padding:12px;display:grid;grid-template-columns:46px 1fr;gap:8px;"><div style="display:grid;gap:4px;font-size:0.62rem;text-align:center;"><div style="background:rgba(255,255,255,0.25);padding:4px;border-radius:4px;">01</div><div style="background:rgba(255,255,255,0.25);padding:4px;border-radius:4px;">02</div><div style="background:rgba(255,255,255,0.25);padding:4px;border-radius:4px;">03</div><div style="background:rgba(255,255,255,0.25);padding:4px;border-radius:4px;">04</div></div><div style="background:rgba(0,0,0,0.22);border-radius:8px;display:grid;place-items:center;font-size:0.76rem;font-weight:700;">▶ Main Feature Video</div></div><div style="text-align:center;"><strong>Superheroes who make your designer frames</strong><div style="margin-top:10px;display:flex;justify-content:center;gap:8px;"><span class="btn btn-primary" style="padding:6px 14px;font-size:0.76rem;">Glasses</span><span class="btn btn-outline" style="padding:6px 14px;font-size:0.76rem;">Sunglasses</span></div></div></div></div>`;
    }

    if (auditId === "faqs") {
      const faqs = PORTFOLIO_DATA.caseStudies.find(c => c.id === "specscart").sections.audits.find(a => a.id === "faqs").sampleFaqs;
      if (mode === "before") {
        return `<div class="wireframe-frame">${faqs.map(q => `<div class="faq-box"><span>${escapeHtml(q)}</span><strong>+</strong></div>`).join("")}</div>`;
      }
      return `<div class="wireframe-frame" style="background:#F0FDFA;border-color:#99F6E4;">${faqs.map(q => `<div class="faq-pill"><span>${escapeHtml(q)}</span><strong style="color:#0D9488;">⌄</strong></div>`).join("")}</div>`;
    }

    // Footer
    if (mode === "before") {
      return `<div class="wireframe-frame" style="background:#2E1065;color:#EDE9FE;font-size:0.76rem;"><div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong>Specscart.</strong><span>[Newsletter]</span><span>6 Social Icons</span></div><div style="opacity:0.75;">5 dense columns (6+ links & "+ More" each) · Stripe / Visa / MC / AMEX</div></div>`;
    }
    return `<div class="wireframe-frame" style="background:#3B0764;color:#FAF5FF;font-size:0.76rem;"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.16);padding-bottom:8px;margin-bottom:8px;"><span>Newsletter →</span><strong style="font-size:0.95rem;">Specscart</strong><span>in · f · ig · x</span></div><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;opacity:0.9;margin-bottom:8px;"><span>Glasses</span><span>Lenses</span><span>Services</span><span>Help & FAQs</span><span>About us</span></div><div style="text-align:center;opacity:0.75;font-size:0.7rem;">Brands: Tom Archer · Marc Fabien · Ted Baker · Hackett · Salvatore Ferragamo · Calvin Klein · Actics</div></div>`;
  }

  function renderSpecscartBody(cs) {
    const s = cs.sections;
    const toc = [
      ["context", "About & Role"],
      ["audits", "6 Heuristic Audits"],
      ["conclusion", "Conclusion"]
    ];

    const contentHtml = `
      <section id="context" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">01 / Context</div>
        <h2>About Specscart & Design Brief</h2>
        <div class="grid-2">
          <div class="card-panel">
            <h3>About Specscart</h3>
            <p class="cs-prose" style="font-size:0.92rem;">${escapeHtml(s.about)}</p>
          </div>
          <div class="card-panel">
            <h3>My Role</h3>
            <p class="cs-prose" style="font-size:0.92rem;">${escapeHtml(s.role)}</p>
          </div>
        </div>
      </section>

      <section id="audits" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">02 / Heuristic Evaluation</div>
        <h2>6-Section Before & After UX Overhaul</h2>
        <div style="display:grid;gap:20px;">
          ${s.audits.map(a => `
            <article class="card-panel" data-sc-audit="${a.id}">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
                <div>
                  <span class="cs-block-label" style="color:${cs.accent};">Heuristic ${a.number}</span>
                  <h3 style="font-size:1.2rem;margin:2px 0 0;">${escapeHtml(a.title)}</h3>
                </div>
                <div class="ba-toggle-bar">
                  <button class="ba-btn" data-ba-mode="before">Before</button>
                  <button class="ba-btn active" data-ba-mode="after">After Redesign</button>
                </div>
              </div>
              <ol style="margin:0 0 14px;padding-left:18px;font-size:0.88rem;color:var(--ink-secondary);display:grid;gap:5px;">
                ${a.findings.map(f => `<li>${escapeHtml(f)}</li>`).join("")}
              </ol>
              <div class="sc-wireframe-slot">${renderSpecscartWireframe(a.id, "after")}</div>
              <p class="sc-summary-slot" style="margin:12px 0 0;font-size:0.84rem;color:var(--ink-muted);"><strong>After:</strong> ${escapeHtml(a.afterSummary)}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="conclusion" class="cs-block">
        <div class="cs-block-label" style="color:${cs.accent};">03 / Outcome</div>
        <h2>Conclusion</h2>
        <div class="card-panel"><p class="cs-prose">${escapeHtml(s.conclusion)}</p></div>
      </section>
    `;

    return {
      toc,
      contentHtml,
      bind: () => {
        detailView.querySelectorAll("[data-sc-audit]").forEach(card => {
          const auditId = card.dataset.scAudit;
          const auditObj = s.audits.find(x => x.id === auditId);
          const slot = card.querySelector(".sc-wireframe-slot");
          const summarySlot = card.querySelector(".sc-summary-slot");
          card.querySelectorAll(".ba-btn").forEach(btn => {
            btn.addEventListener("click", () => {
              const mode = btn.dataset.baMode;
              card.querySelectorAll(".ba-btn").forEach(b => b.classList.toggle("active", b === btn));
              slot.innerHTML = renderSpecscartWireframe(auditId, mode);
              summarySlot.innerHTML = mode === "before"
                ? `<strong>Before:</strong> ${escapeHtml(auditObj.beforeSummary)}`
                : `<strong>After:</strong> ${escapeHtml(auditObj.afterSummary)}`;
            });
          });
        });
      }
    };
  }

  // ---------- Open / Close Case Study ----------
  function openCaseStudy(id, pushHash = true) {
    const idx = caseStudies.findIndex(c => c.id === id);
    if (idx === -1) return navigateHome();

    const cs = caseStudies[idx];
    const nextCs = caseStudies[(idx + 1) % caseStudies.length];

    let built;
    if (cs.id === "medtrack") built = renderMedTrackBody(cs);
    else if (cs.id === "harvestly") built = renderHarvestlyBody(cs);
    else if (cs.id === "pawsitively-perfect") built = renderPawsitivelyBody(cs);
    else built = renderSpecscartBody(cs);

    detailView.innerHTML = `
      <div class="cs-topbar">
        <div class="container cs-topbar-inner">
          <button type="button" id="back-to-home-btn" class="btn btn-outline">← All Case Studies</button>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            ${cs.liveSiteUrl ? `<a href="${cs.liveSiteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Specscart.co.uk ↗</a>` : ""}
          </div>
        </div>
      </div>

      <section class="cs-hero" style="background: linear-gradient(180deg, ${cs.accentSoft}, transparent);">
        <div class="container">
          <div class="eyebrow" style="color:${cs.accent};">Case ${cs.order} · ${escapeHtml(cs.category)} · Status: ${escapeHtml(cs.status)}</div>
          <h1>${escapeHtml(cs.fullTitle)}</h1>
          <p class="cs-hero-tagline">${escapeHtml(cs.tagline)}</p>
          <div class="tag-list">${cs.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
        </div>
      </section>

      <div class="container cs-layout">
        <aside class="cs-toc" aria-label="Case study sections">
          <div class="cs-toc-title">On this page</div>
          ${built.toc.map(([anchor, label]) => `<a href="#${anchor}">${escapeHtml(label)}</a>`).join("")}
        </aside>
        <div class="cs-content">
          ${built.contentHtml}
          <div class="card-panel" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;background:var(--surface-tint);">
            <div>
              <div class="cs-block-label" style="color:var(--ink-muted);">Next Case Study</div>
              <strong style="font-family:var(--font-display);font-size:1.6rem;font-weight:400;">${escapeHtml(nextCs.fullTitle)}</strong>
            </div>
            <button type="button" id="next-case-btn" class="btn btn-primary">Read Next Case Study →</button>
          </div>
        </div>
      </div>
    `;

    homeView.classList.add("view-hidden");
    detailView.classList.remove("view-hidden");
    window.scrollTo({ top: 0, behavior: "instant" });

    document.getElementById("back-to-home-btn").addEventListener("click", () => navigateHome());
    document.getElementById("next-case-btn").addEventListener("click", () => openCaseStudy(nextCs.id));
    built.bind();

    if (pushHash) {
      history.pushState({ caseId: id }, "", `#case/${id}`);
    }
  }

  function navigateHome(scrollTop = true) {
    detailView.classList.add("view-hidden");
    homeView.classList.remove("view-hidden");
    if (location.hash.startsWith("#case/")) {
      history.pushState({}, "", "#home");
    }
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleHashRoute() {
    if (location.hash.startsWith("#case/")) {
      const id = location.hash.replace("#case/", "");
      openCaseStudy(id, false);
    } else if (!detailView.classList.contains("view-hidden")) {
      detailView.classList.add("view-hidden");
      homeView.classList.remove("view-hidden");
    }
  }

  window.addEventListener("hashchange", handleHashRoute);
  initHome();
  handleHashRoute();
})();
