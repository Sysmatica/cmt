/* ============================================================================
   APP ROUTER & RENDERER GUIDE (EASY EDITING)
   - Each page has a `renderX()` function (e.g., renderHome, renderAbout,
     renderAllSermons, renderSermonDetails, renderCampaigns, renderCampaignDetails).
   - `renderRoute()` maps URL hashes (#about, #all-sermons, #campaigns, etc.) to
     those functions.
   - To add a new page: (1) add data in js/data.js, (2) add a render function,
     (3) add a `case` in renderRoute(), (4) add a link in index.html.
   ============================================================================ */

(function () {
  const data = window.SITE_DATA;
  const app = document.getElementById("app");
  const navLinks = document.querySelectorAll(".nav-link");
  const dropdownItems = document.querySelectorAll(".dropdown-item");
  const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const yearEl = document.getElementById("year");
  let sliderTimer = null;

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function closeAllDropdowns(exceptEl) {
    dropdowns.forEach((dd) => {
      if (dd !== exceptEl) {
        dd.classList.remove("open");
        const toggle = dd.querySelector(".nav-dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function stopSlider() {
    if (sliderTimer) { clearInterval(sliderTimer); sliderTimer = null; }
  }

  function initHeroSlider() {
    stopSlider();
    const slider = document.getElementById("heroSlider");
    if (!slider) return;
    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".slider-dot"));
    const prevBtn = slider.querySelector(".slider-prev");
    const nextBtn = slider.querySelector(".slider-next");
    if (slides.length <= 1) return;

    let current = 0;
    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }
    function startAuto() { stopSlider(); sliderTimer = setInterval(() => goTo(current + 1), 6500); }
    if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { goTo(i); startAuto(); }));
    startAuto();
  }

  // HOME PAGE: Hero slider, pillars, featured ministries, leaders, plan visit
  function renderHome() {
    const slidesHtml = data.heroSlides.map((s, i) => `
      <div class="hero-slide ${i === 0 ? "active" : ""}">
        <div class="hero-slide-bg" style="background-image: url('${s.image}');"></div>
        <div class="hero-slide-overlay"></div>
        <div class="hero-slide-content">
          <div class="eyebrow">${s.eyebrow}</div>
          <h1>${s.title}</h1>
          <p>${s.subtitle}</p>
          <div class="btn-group">
            <a href="${s.ctaHref}" class="btn btn-primary">${s.ctaText}</a>
            ${s.secondaryText ? `<a href="${s.secondaryHref}" class="btn btn-outline">${s.secondaryText}</a>` : ""}
          </div>
        </div>
      </div>`).join("");

    const dotsHtml = data.heroSlides.map((_, i) => `<button type="button" class="slider-dot ${i === 0 ? "active" : ""}" aria-label="Go to slide ${i + 1}"></button>`).join("");
    const pillarsHtml = data.pillars.map((p) => `<article class="card"><div><div class="card-meta">${p.label}</div><h3>${p.title}</h3><p>${p.body}</p></div></article>`).join("");

    return `
      <section class="hero-slider" id="heroSlider" aria-label="Featured Highlights">
        ${slidesHtml}
        <button type="button" class="slider-arrow slider-prev" aria-label="Previous slide">&#8249;</button>
        <button type="button" class="slider-arrow slider-next" aria-label="Next slide">&#8250;</button>
        <div class="slider-dots">${dotsHtml}</div>
      </section>
      <section class="hero-quote-strip">
        <div class="container">
          <blockquote class="scripture-quote">“And they overcame him by the blood of the Lamb, and by the word of their testimony.”<cite>Revelation 12:11</cite></blockquote>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-header"><div class="eyebrow">Our Foundation</div><h2>Rooted in Grace, Truth &amp; Belonging</h2><p>A welcoming church family where every generation can grow in Scripture, prayer, and everyday courage.</p></div>
          <div class="grid grid-3">${pillarsHtml}</div>
        </div>
      </section>
      <section class="section" style="background: #fffdf9;">
        <div class="container">
          <div class="section-header-row">
            <div class="section-header">
              <div class="eyebrow">Ministries</div>
              <h2>Growing Together in Every Season</h2>
              <p>Warm, Scripture-rooted spaces for children, couples, and young adults.</p>
            </div>
            <a href="#ministries" class="btn btn-outline">Show All Ministries</a>
          </div>
          <div class="grid grid-3">
            ${(data.homeMinistriesFeatured || ["kids-church", "married-couples", "youth-ministry"])
              .map((id) => data.ministries.find((m) => m.id === id))
              .filter(Boolean)
              .map((m) => `
                <article class="media-card">
                  <a href="#ministry-details?id=${encodeURIComponent(m.id)}" class="media-card-img-wrap">
                    <img src="${m.image || "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80"}" alt="${m.name}" loading="lazy" />
                  </a>
                  <div class="media-card-body">
                    <div>
                      <div class="media-card-meta">${m.category}</div>
                      <h3><a href="#ministry-details?id=${encodeURIComponent(m.id)}">${m.name}</a></h3>
                      <p>${m.summary}</p>
                    </div>
                    <div class="media-card-actions">
                      <a href="#ministry-details?id=${encodeURIComponent(m.id)}" class="btn btn-primary btn-sm">Explore ${m.name}</a>
                    </div>
                  </div>
                </article>
              `).join("")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Leadership</div>
            <h2>${(data.leaders && data.leaders.heading) || "Our Leaders"}</h2>
            <p>${(data.leaders && data.leaders.subheading) || "Shepherding the flock with reverence, humility, and sound doctrine."}</p>
          </div>
          <article class="leaders-showcase">
            <div class="leaders-photo-wrap">
              <img src="${(data.leaders && data.leaders.coupleImage) || "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80"}" alt="Pastor and wife placeholder" loading="lazy" />
              <div class="leaders-photo-caption">${(data.leaders && data.leaders.coupleCaption) || "Pastor & Wife — Placeholder photo"}</div>
            </div>
            <div class="leaders-body">
              <div class="card-meta">Pastoral &amp; Elder Oversight</div>
              <h3>Christ Martyrs Testimony Leadership</h3>
              <p>${(data.leaders && data.leaders.brief) || ""}</p>
              <div class="btn-group" style="justify-content:flex-start;">
                <a href="#about" class="btn btn-primary">Learn More About Our Leaders</a>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section class="section" style="background: #fffdf9;">
        <div class="container">
          <div class="visit-callout">
            <div>
              <div class="eyebrow" style="margin-bottom:0.35rem;">${(data.visitInfo && data.visitInfo.eyebrow) || "Plan Your Next Visit"}</div>
              <h2 style="margin:0 0 0.5rem;">${(data.visitInfo && data.visitInfo.heading) || "We Would Love to Welcome You"}</h2>
              <p style="margin:0;color:var(--text-muted);">${(data.visitInfo && data.visitInfo.subheading) || ""}</p>
              <div class="visit-details-grid">
                <div class="visit-detail-box"><strong>Where We Are</strong>${(data.visitInfo && data.visitInfo.hqLocation) || ""}</div>
                <div class="visit-detail-box"><strong>Service Times</strong>${(data.visitInfo && data.visitInfo.serviceTimes) || ""}</div>
                <div class="visit-detail-box"><strong>What to Expect</strong>${(data.visitInfo && data.visitInfo.whatToExpect) || ""}</div>
              </div>
            </div>
            <div class="btn-group" style="justify-content:flex-start;">
              <a href="#branches" class="btn btn-primary">View All Branches</a>
              <a href="#contact?topic=${encodeURIComponent("Plan My Visit")}" class="btn btn-outline">Plan a Visit</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  // ABOUT PAGE: Logo + title, Mission/Vision/Assemblies, Faith, Leaders, Visit
  function renderAbout() {
    const leaders = data.leaders || {};
    const faith = data.statementOfFaith || { heading: "Statement of Faith", intro: "", articles: [] };
    const leaderParas = (leaders.details || []).map((line) => `<p>${line}</p>`).join("");
    const faithCards = (faith.articles || []).map((a) => `<article class="card"><div><div class="card-meta">Confession</div><h3>${a.title}</h3><p>${a.summary}</p></div></article>`).join("");
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Our Church</div>
            <div class="about-title-row">
              <img src="assets/cmt-logo.jpeg" alt="Christ Martyrs Testimony Logo" class="about-logo" />
              <h2>Christ Martyrs Testimony</h2>
            </div>
            <p>Our name reflects a solemn conviction: the church exists to bear faithful witness to Jesus Christ in word, doctrine, and daily conduct.</p>
          </div>
          <div class="grid grid-3">
            <article class="card">
              <div><div class="card-meta">Mission</div><h3>Sound Doctrine &amp; Prayer</h3><p>We devote our gatherings to the preaching of scripture, earnest intercession, and the maturing of believers.</p></div>
              <a href="#branches" class="card-link">View Our Branches</a>
            </article>
            <article class="card">
              <div><div class="card-meta">Vision</div><h3>Faithful End-Time Witness</h3><p>To raise Scripture-rooted assemblies and courageous disciples who bear a credible, living testimony of Jesus Christ across every generation.</p></div>
              <a href="#partnership" class="card-link">Partner With Us</a>
            </article>
            <article class="card">
              <div><div class="card-meta">Assemblies</div><h3>Regional Witness</h3><p>Headquartered in Sasolburg, Free State, with assemblies and outreach teams serving communities across South Africa.</p></div>
              <a href="#ministries" class="card-link">Explore Ministries</a>
            </article>
          </div>

          <h3 class="subsection-title spacer-top">${faith.heading}</h3>
          <p style="color:var(--text-muted);margin-bottom:1.25rem;">${faith.intro}</p>
          <div class="faith-grid">${faithCards}</div>

          <h3 class="subsection-title spacer-top">${leaders.heading || "Our Leaders"}</h3>
          <article class="leaders-showcase">
            <div class="leaders-photo-wrap">
              <img src="${leaders.coupleImage || "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80"}" alt="Pastor and wife placeholder" loading="lazy" />
              <div class="leaders-photo-caption">${leaders.coupleCaption || "Pastor & Wife — Placeholder photo"}</div>
            </div>
            <div class="leaders-body">
              <div class="card-meta">Leadership Details</div>
              <h3>Prophet Elias Lechesa &amp; Oversight Team</h3>
              <p>${leaders.brief || ""}</p>
              ${leaderParas}
            </div>
          </article>

          <div class="visit-callout spacer-top">
            <div>
              <div class="eyebrow" style="margin-bottom:0.35rem;">${(data.visitInfo && data.visitInfo.eyebrow) || "Plan Your Next Visit"}</div>
              <h3 style="margin:0 0 0.45rem;">${(data.visitInfo && data.visitInfo.heading) || "We Would Love to Welcome You"}</h3>
              <p style="margin:0;color:var(--text-muted);">${(data.visitInfo && data.visitInfo.subheading) || ""}</p>
              <div class="visit-details-grid">
                <div class="visit-detail-box"><strong>Where We Are</strong>${(data.visitInfo && data.visitInfo.hqLocation) || ""}</div>
                <div class="visit-detail-box"><strong>Service Times</strong>${(data.visitInfo && data.visitInfo.serviceTimes) || ""}</div>
                <div class="visit-detail-box"><strong>What to Expect</strong>${(data.visitInfo && data.visitInfo.whatToExpect) || ""}</div>
              </div>
            </div>
            <div class="btn-group" style="justify-content:flex-start;">
              <a href="#branches" class="btn btn-primary">View All Branches</a>
              <a href="#contact?topic=${encodeURIComponent("Plan My Visit")}" class="btn btn-outline">Plan a Visit</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderMinistries() {
    const cards = data.ministries.map((m) => `<article class="card"><div><div class="card-meta">${m.category}</div><h3>${m.name}</h3><p>${m.summary}</p></div><a href="#ministry-details?id=${encodeURIComponent(m.id)}" class="card-link">Ministry Details</a></article>`).join("");
    return `<section class="section"><div class="container"><a href="#about" class="back-link">&larr; Back to Our Church</a><div class="section-header"><div class="eyebrow">About &bull; Ministries</div><h2>Church Ministries (${data.ministries.length})</h2><p>Select any ministry below to view its mandate, schedule, and focus areas.</p></div><div class="grid grid-3">${cards}</div></div></section>`;
  }

  function renderMinistryDetails(id) {
    const m = data.ministries.find((item) => item.id === id) || data.ministries[0];
    const focusHtml = m.focus.map((item) => `<li>${item}</li>`).join("");
    return `<section class="section"><div class="container"><a href="#ministries" class="back-link">&larr; Back to Ministries</a><div class="book-detail-grid"><div class="book-cover-card"><div class="cover-ornament">†</div><div><div class="card-meta">${m.category}</div><h2>${m.name}</h2></div><div class="cover-author">${m.lead}</div></div><div><div class="eyebrow">Ministry Details</div><h2>${m.name}</h2><p>${m.overview}</p><table class="meta-table"><tbody><tr><th>Category</th><td>${m.category}</td></tr><tr><th>Oversight</th><td>${m.lead}</td></tr><tr><th>Schedule</th><td>${m.schedule}</td></tr><tr><th>Location</th><td>${m.location}</td></tr></tbody></table><h3 class="subsection-title">Key Focus &amp; Activities</h3><ul class="theme-list">${focusHtml}</ul><div class="btn-group" style="justify-content:flex-start;"><a href="#contact?topic=${encodeURIComponent("Ministry Inquiry: " + m.name)}" class="btn btn-primary">Join or Inquire</a><a href="#ministries" class="btn btn-outline">All Ministries</a></div></div></div></div></section>`;
  }

  function renderBranches() {
    const cards = data.branches.map((b) => `<article class="card"><div><div class="card-meta">${b.region}</div><h3><a href="#branch-details?id=${encodeURIComponent(b.id)}">${b.name}</a></h3><p>${b.address}</p><p><strong>${b.schedule}</strong></p></div><a href="#branch-details?id=${encodeURIComponent(b.id)}" class="card-link">View Branch Details</a></article>`).join("");
    return `<section class="section"><div class="container"><a href="#about" class="back-link">&larr; Back to Our Church</a><div class="section-header"><div class="eyebrow">About &bull; Branches</div><h2>Branches &amp; Service Times</h2><p>Click any branch below to view full details, service times, lead pastor, and contact information.</p></div><div class="grid grid-3">${cards}</div></div></section>`;
  }

  function renderBranchDetails(id) {
    const b = data.branches.find((item) => item.id === id) || data.branches[0];
    const timesHtml = b.serviceTimes.map((t) => `<li>${t}</li>`).join("");
    return `<section class="section"><div class="container"><a href="#branches" class="back-link">&larr; Back to All Branches</a><div class="book-detail-grid"><div class="book-cover-card"><div class="cover-ornament">†</div><div><div class="card-meta">${b.region}</div><h2>${b.name}</h2></div><div class="cover-author">${b.pastor}</div></div><div><div class="eyebrow">Branch Details</div><h2>${b.name}</h2><p>${b.overview}</p><table class="meta-table"><tbody><tr><th>Region</th><td>${b.region}</td></tr><tr><th>Lead Pastor</th><td>${b.pastor}</td></tr><tr><th>Address</th><td>${b.address}</td></tr><tr><th>Phone</th><td>${b.phone}</td></tr><tr><th>Email</th><td>${b.email}</td></tr></tbody></table><h3 class="subsection-title">Service Times</h3><ul class="theme-list">${timesHtml}</ul><div class="btn-group" style="justify-content:flex-start;"><a href="#contact?topic=${encodeURIComponent("Visit: " + b.name)}" class="btn btn-primary">Plan a Visit</a><a href="#branches" class="btn btn-outline">All Branches</a></div></div></div></div></section>`;
  }

  function renderPartnership() {
    const p = data.partnership, b = p.banking;
    const prayerCards = p.prayerPoints.map((item) => `<article class="card"><div><div class="card-meta">${item.label}</div><h3>${item.title}</h3><p>${item.body}</p></div></article>`).join("");
    return `<section class="section"><div class="container"><a href="#branches" class="back-link">&larr; Back to Branches</a><div class="section-header"><div class="eyebrow">About &bull; Partnership</div><h2>${p.heading}</h2><p>${p.intro}</p></div><h3 class="subsection-title">Partnership in Prayer</h3><div class="grid grid-3">${prayerCards}</div><h3 class="subsection-title spacer-top">Tithes, Giving &amp; Offerings — Banking Details</h3><div class="banking-panel"><div class="card-meta">Official Ministry Account</div><table class="meta-table" style="margin-top:0.75rem;margin-bottom:0;"><tbody><tr><th>Bank</th><td>${b.bankName}</td></tr><tr><th>Account Holder</th><td>${b.accountHolder}</td></tr><tr><th>Account Type</th><td>${b.accountType}</td></tr><tr><th>Account Number</th><td>${b.accountNumber}</td></tr><tr><th>Branch Code</th><td>${b.branchCode}</td></tr><tr><th>SWIFT / BIC</th><td>${b.swiftCode}</td></tr></tbody></table><div class="banking-note">${b.referenceNote}</div><div class="section-actions"><a href="#contact?topic=${encodeURIComponent("Partnership & Giving Confirmation")}" class="btn btn-primary">Confirm Partnership / Prayer</a></div></div></div></section>`;
  }

  // SERMONS LIST (#all-sermons): Cards with sermon photos & details link
  function renderAllSermons() {
    const cards = data.sermons.map((s) => `
      <article class="media-card">
        <a href="#sermon-details?id=${encodeURIComponent(s.id)}" class="media-card-img-wrap sermon-card-media">
          <img src="${s.image || "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80"}" alt="${s.title}" loading="lazy" />
        </a>
        <div class="media-card-body">
          <div>
            <div class="media-card-meta">${s.series} &middot; ${s.date} &middot; ${s.duration}</div>
            <h3><a href="#sermon-details?id=${encodeURIComponent(s.id)}">${s.title}</a></h3>
            <p><strong>Preacher:</strong> ${s.speaker}</p>
            <p>${s.description}</p>
          </div>
          <div class="media-card-actions">
            <a href="#sermon-details?id=${encodeURIComponent(s.id)}" class="btn btn-primary btn-sm">Open Sermon &amp; Notes</a>
            <a href="#contact?topic=${encodeURIComponent("Sermon Request: " + s.title)}" class="btn btn-outline btn-sm">Request Audio</a>
          </div>
        </div>
      </article>`).join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Sermons</div>
            <h2>All Sermons</h2>
            <p>Select any sermon to open the message details, preacher, date, and sermon notes.</p>
          </div>
          <div class="grid grid-3">${cards}</div>
        </div>
      </section>`;
  }

  // SERMON DETAILS (#sermon-details?id=...): Title, date, preacher, notes
  function renderSermonDetails(id) {
    const s = data.sermons.find((item) => item.id === id) || data.sermons[0];
    const notesHtml = (s.notes || []).map((n) => `<li>${n}</li>`).join("");
    return `
      <section class="section">
        <div class="container">
          <a href="#all-sermons" class="back-link">&larr; Back to All Sermons</a>
          <article class="article-detail">
            <img src="${s.image || "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80"}" alt="${s.title}" class="article-hero-img" />
            <div class="eyebrow">${s.series} &middot; ${s.date}</div>
            <h1>${s.title}</h1>
            <p class="article-subtitle">${s.description}</p>
            <table class="meta-table">
              <tbody>
                <tr><th>Message Title</th><td>${s.title}</td></tr>
                <tr><th>Date</th><td>${s.date}</td></tr>
                <tr><th>Preacher</th><td>${s.speaker}</td></tr>
                <tr><th>Duration</th><td>${s.duration}</td></tr>
              </tbody>
            </table>
            <h3 class="subsection-title">Sermon Notes</h3>
            <ul class="theme-list">${notesHtml}</ul>
            <div class="btn-group" style="justify-content:flex-start;">
              <a href="#contact?topic=${encodeURIComponent("Sermon Audio Request: " + s.title)}" class="btn btn-primary">Request Audio</a>
              <a href="#all-sermons" class="btn btn-outline">All Sermons</a>
            </div>
          </article>
        </div>
      </section>`;
  }

  function renderAllBooks() {
    const rows = data.books.map((b) => `<article class="list-row"><div class="list-row-content"><div class="list-row-meta">${b.category} &middot; ${b.year} &middot; ${b.pages}</div><h3>${b.title}</h3><p>${b.summary}</p></div><div class="list-row-actions"><a href="#book-details?id=${encodeURIComponent(b.id)}" class="btn btn-primary">View Details</a></div></article>`).join("");
    return `<section class="section"><div class="container"><div class="section-header"><div class="eyebrow">Resources &bull; Books</div><h2>All Books (${data.books.length})</h2><p>Select any book below to view its full synopsis, details, and key themes.</p></div><div class="list-stack">${rows}</div></div></section>`;
  }

  function renderBookDetails(id) {
    const book = data.books.find((b) => b.id === id) || data.books[0];
    const themesHtml = book.themes.map((t) => `<li>${t}</li>`).join("");
    return `<section class="section"><div class="container"><a href="#all-books" class="back-link">&larr; Back to All Books</a><div class="book-detail-grid"><div class="book-cover-card"><div class="cover-ornament">†</div><div><div class="card-meta">${book.category}</div><h2>${book.title}</h2></div><div class="cover-author">${book.author}</div></div><div><div class="eyebrow">Book Details</div><h2>${book.title}</h2><p>${book.synopsis}</p><table class="meta-table"><tbody><tr><th>Author / Press</th><td>${book.author}</td></tr><tr><th>Category</th><td>${book.category}</td></tr><tr><th>Year</th><td>${book.year}</td></tr><tr><th>Length</th><td>${book.pages}</td></tr><tr><th>Format</th><td>${book.format}</td></tr><tr><th>ISBN</th><td>${book.isbn}</td></tr></tbody></table><h3 class="subsection-title">Key Themes</h3><ul class="theme-list">${themesHtml}</ul><div class="btn-group" style="justify-content:flex-start;"><a href="#contact?topic=${encodeURIComponent("Book Inquiry: " + book.title)}" class="btn btn-primary">Request / Order Copy</a><a href="#all-books" class="btn btn-outline">Browse All Books</a></div></div></div></div></section>`;
  }

  function renderCampaignCard(c) {
    return `
      <article class="media-card">
        <a href="#campaign-details?id=${encodeURIComponent(c.id)}" class="media-card-img-wrap campaign-card-media">
          <img src="${c.image || "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80"}" alt="${c.title}" loading="lazy" />
        </a>
        <div class="media-card-body">
          <div>
            <span class="campaign-badge">${c.status}</span>
            <div class="media-card-meta">${c.date || c.period} &middot; ${c.theme || c.title}</div>
            <h3><a href="#campaign-details?id=${encodeURIComponent(c.id)}">${c.title}</a></h3>
            <p>${c.summary}</p>
          </div>
          <div class="media-card-actions">
            <a href="#campaign-details?id=${encodeURIComponent(c.id)}" class="btn btn-primary btn-sm">Open Campaign</a>
            <a href="#contact?topic=${encodeURIComponent("Campaign: " + c.title)}" class="btn btn-outline btn-sm">Get Involved</a>
          </div>
        </div>
      </article>`;
  }

  // CAMPAIGNS PAGE (#campaigns): Active/ongoing + Previous campaigns
  function renderCampaigns() {
    const current = data.campaigns.filter((c) => c.statusType !== "previous");
    const previous = data.campaigns.filter((c) => c.statusType === "previous");
    const currentHtml = current.map(renderCampaignCard).join("");
    const previousHtml = previous.length
      ? `<h3 class="subsection-title spacer-top">Previous Campaigns</h3><div class="grid grid-2">${previous.map(renderCampaignCard).join("")}</div>`
      : "";
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Campaigns</div>
            <h2>Church Campaigns</h2>
            <p>Focused seasons of prayer, Scripture renewal, and community impact across all assemblies.</p>
          </div>
          <div class="grid grid-2">${currentHtml}</div>
          ${previousHtml}
        </div>
      </section>`;
  }

  // CAMPAIGN DETAILS (#campaign-details?id=...): Photo, theme, date, get involved
  function renderCampaignDetails(id) {
    const c = data.campaigns.find((item) => item.id === id) || data.campaigns[0];
    const highlightsHtml = (c.highlights || []).map((h) => `<li>${h}</li>`).join("");
    return `
      <section class="section">
        <div class="container">
          <a href="#campaigns" class="back-link">&larr; Back to All Campaigns</a>
          <article class="article-detail">
            <img src="${c.image || "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80"}" alt="${c.title}" class="article-hero-img" />
            <span class="campaign-badge">${c.status}</span>
            <div class="eyebrow">${c.date || c.period}</div>
            <h1>${c.title}</h1>
            <p class="article-subtitle"><strong>Theme:</strong> ${c.theme || c.title}</p>
            <p>${c.summary}</p>
            <p>${c.details}</p>
            <table class="meta-table">
              <tbody>
                <tr><th>Title</th><td>${c.title}</td></tr>
                <tr><th>Theme</th><td>${c.theme || c.title}</td></tr>
                <tr><th>Date / Period</th><td>${c.date || c.period}</td></tr>
                <tr><th>Status</th><td>${c.status}</td></tr>
              </tbody>
            </table>
            ${highlightsHtml ? `<h3 class="subsection-title">Campaign Highlights</h3><ul class="theme-list">${highlightsHtml}</ul>` : ""}
            <div class="btn-group" style="justify-content:flex-start;">
              <a href="#contact?topic=${encodeURIComponent("Get Involved — Campaign: " + c.title)}" class="btn btn-primary">Get Involved</a>
              <a href="#partnership" class="btn btn-outline">Partner &amp; Give</a>
            </div>
          </article>
        </div>
      </section>`;
  }

  /* --- PROJECTS --- */
  function renderProjects() {
    const cards = data.projects.map((p) => {
      const sponsorHref = `#partnership?ref=${encodeURIComponent("PROJECT - " + p.title)}`;
      const inquiryHref = `#contact?topic=${encodeURIComponent("Sponsor / Partner Project: " + p.title)}`;
      return `
        <article class="media-card">
          <a href="#project-details?id=${encodeURIComponent(p.id)}" class="media-card-img-wrap">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
          </a>
          <div class="media-card-body">
            <div>
              <div class="media-card-meta">${p.status} &middot; ${p.location}</div>
              <h3><a href="#project-details?id=${encodeURIComponent(p.id)}">${p.title}</a></h3>
              <p>${p.summary}</p>
              <div class="media-meta-facts">
                <div><strong>Start Date</strong>${p.startDate}</div>
                <div><strong>Expected Completion</strong>${p.expectedCompletion}</div>
              </div>
            </div>
            <div class="media-card-actions">
              <a href="#project-details?id=${encodeURIComponent(p.id)}" class="btn btn-primary btn-sm">View More</a>
              <a href="${sponsorHref}" class="btn btn-gold btn-sm">Partner &amp; Sponsor</a>
              <a href="${inquiryHref}" class="btn btn-outline btn-sm">Give / Support</a>
            </div>
          </div>
        </article>`;
    }).join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Projects</div>
            <h2>Ministry Projects</h2>
            <p>Building sanctuaries, Scripture distribution, and teaching infrastructure that serve the Kingdom of God for generations.</p>
          </div>
          <div class="grid grid-3">${cards}</div>
          <div class="sponsor-callout">
            <div>
              <div class="eyebrow" style="margin-bottom:0.35rem;">Kingdom Stewardship</div>
              <h3 style="margin:0 0 0.35rem;">Sponsor a Project in Full or in Part</h3>
              <p style="margin:0;color:var(--text-muted);">View official banking details or confirm your project pledge with our ministry office.</p>
            </div>
            <div class="btn-group">
              <a href="#partnership" class="btn btn-primary">Banking &amp; Partnership</a>
              <a href="#contact?topic=${encodeURIComponent("Project Sponsorship Inquiry")}" class="btn btn-outline">Contact Office</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderProjectDetails(id) {
    const p = data.projects.find((item) => item.id === id) || data.projects[0];
    const galleryHtml = (p.gallery && p.gallery.length)
      ? `<h3 class="subsection-title">Site &amp; Progress Gallery</h3><div class="gallery-strip">${p.gallery.map((src) => `<img src="${src}" alt="${p.title} gallery photo" loading="lazy" />`).join("")}</div>`
      : "";
    const milestonesHtml = (p.milestones && p.milestones.length)
      ? `<h3 class="subsection-title">Key Phases &amp; Milestones</h3><ul class="theme-list">${p.milestones.map((m) => `<li>${m}</li>`).join("")}</ul>`
      : "";

    return `
      <section class="section">
        <div class="container">
          <a href="#projects" class="back-link">&larr; Back to All Projects</a>
          <article class="article-detail">
            <img src="${p.image}" alt="${p.title}" class="article-hero-img" />
            <div class="eyebrow">${p.status} &middot; ${p.location}</div>
            <h1>${p.title}</h1>
            <p class="article-subtitle">${p.summary}</p>

            <table class="meta-table">
              <tbody>
                <tr><th>Location</th><td>${p.location}</td></tr>
                <tr><th>Start Date</th><td>${p.startDate}</td></tr>
                <tr><th>Expected Completion</th><td>${p.expectedCompletion}</td></tr>
                <tr><th>Purpose</th><td>${p.purpose}</td></tr>
                <tr><th>Kingdom Impact</th><td>${p.kingdomImpact}</td></tr>
              </tbody>
            </table>

            ${milestonesHtml}
            ${galleryHtml}

            <div class="sponsor-callout">
              <div>
                <div class="card-meta" style="margin-bottom:0.25rem;">Partner With This Project</div>
                <h3 style="margin:0 0 0.25rem;">Give, Sponsor, or Stand in Prayer</h3>
                <p style="margin:0;color:var(--text-muted);">Use reference <strong>PROJECT - ${p.title}</strong> when giving.</p>
              </div>
              <div class="btn-group">
                <a href="#partnership" class="btn btn-gold">Partner &amp; Give</a>
                <a href="#contact?topic=${encodeURIComponent("Sponsor Project: " + p.title)}" class="btn btn-primary">Sponsor / Pledge</a>
              </div>
            </div>
          </article>
        </div>
      </section>`;
  }

  /* --- OUTREACHES (SOCIAL-MEDIA SHOWCASE) --- */
  function renderOutreaches() {
    const featured = data.outreaches.find((o) => o.featured) || data.outreaches[0];
    const others = data.outreaches.filter((o) => o.id !== featured.id);

    const othersHtml = others.map((o) => {
      const sponsorHref = `#contact?topic=${encodeURIComponent("Sponsor Outreach: " + o.title)}`;
      return `
        <article class="media-card">
          <a href="#outreach-details?id=${encodeURIComponent(o.id)}" class="media-card-img-wrap">
            <img src="${o.image}" alt="${o.title}" loading="lazy" />
          </a>
          <div class="media-card-body">
            <div>
              <div class="media-card-meta">${o.category} &middot; ${o.status}</div>
              <h3><a href="#outreach-details?id=${encodeURIComponent(o.id)}">${o.title}</a></h3>
              <div class="impact-pill">${o.impact}</div>
              <p>${o.summary}</p>
              <div class="media-meta-facts">
                <div><strong>Where Held</strong>${o.location}</div>
                <div><strong>Schedule / History</strong>${o.whenHeld}</div>
              </div>
            </div>
            <div class="media-card-actions">
              <a href="#outreach-details?id=${encodeURIComponent(o.id)}" class="btn btn-primary btn-sm">View Outreach</a>
              <a href="${sponsorHref}" class="btn btn-gold btn-sm">Partner &amp; Sponsor</a>
              <a href="#partnership" class="btn btn-outline btn-sm">Give Now</a>
            </div>
          </div>
        </article>`;
    }).join("");

    return `
      <section class="outreach-hero">
        <div class="container">
          <div class="eyebrow">Events &bull; Frontline Witness &amp; Mercy</div>
          <h1>Taking the Gospel &amp; Mercy to Every Street</h1>
          <p>Christ Martyrs Testimony carries repentance, Scripture, and tangible compassion into town centres, hospitals, correctional facilities, and households across our regions.</p>
          <div class="btn-group" style="justify-content:flex-start;">
            <a href="#partnership" class="btn btn-gold">Partner &amp; Sponsor an Outreach</a>
            <a href="#contact?topic=${encodeURIComponent("Outreach Volunteer & Sponsorship")}" class="btn btn-outline">Volunteer or Support</a>
          </div>
          <div class="outreach-stats-strip">
            <div class="outreach-stat"><strong>8+</strong><span>Branches &amp; Witness Hubs</span></div>
            <div class="outreach-stat"><strong>Monthly</strong><span>Public &amp; Mercy Drives</span></div>
            <div class="outreach-stat"><strong>100%</strong><span>Scripture &amp; Prayer Centered</span></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Featured Outreach</div>
            <h2>Spotlight Mission</h2>
            <p>Shareable stories and photos of how your partnership fuels active evangelism and mercy.</p>
          </div>

          <article class="outreach-spotlight-card">
            <div class="outreach-spotlight-media">
              <img src="${featured.image}" alt="${featured.title}" loading="lazy" />
            </div>
            <div class="outreach-spotlight-body">
              <div>
                <div class="media-card-meta">${featured.category} &middot; ${featured.status}</div>
                <h3 style="font-size:1.95rem;margin-bottom:0.65rem;">${featured.title}</h3>
                <div class="impact-pill">${featured.impact}</div>
                <p style="color:var(--text-muted);">${featured.summary}</p>
                <div class="media-meta-facts">
                  <div><strong>Where Held</strong>${featured.location}</div>
                  <div><strong>When Held</strong>${featured.whenHeld}</div>
                </div>
              </div>
              <div class="media-card-actions">
                <a href="#outreach-details?id=${encodeURIComponent(featured.id)}" class="btn btn-primary btn-sm">Full Outreach Story</a>
                <a href="#partnership" class="btn btn-gold btn-sm">Partner &amp; Sponsor</a>
                <a href="#contact?topic=${encodeURIComponent("Sponsor Outreach: " + featured.title)}" class="btn btn-outline btn-sm">Support Drive</a>
              </div>
            </div>
          </article>

          <h3 class="subsection-title">More Outreach Programs</h3>
          <div class="grid grid-2">${othersHtml}</div>

          <div class="sponsor-callout">
            <div>
              <div class="eyebrow" style="margin-bottom:0.35rem;">Harvest &amp; Mercy Partnership</div>
              <h3 style="margin:0 0 0.35rem;">Sponsor Bibles, Relief Packs, or Transport</h3>
              <p style="margin:0;color:var(--text-muted);">Stand with our evangelism and chaplaincy teams through direct giving or sponsorship.</p>
            </div>
            <div class="btn-group">
              <a href="#partnership" class="btn btn-gold">View Banking Details</a>
              <a href="#contact?topic=${encodeURIComponent("Outreach Sponsorship")}" class="btn btn-primary">Become a Sponsor</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderOutreachDetails(id) {
    const o = data.outreaches.find((item) => item.id === id) || data.outreaches[0];
    const galleryHtml = (o.gallery && o.gallery.length)
      ? `<h3 class="subsection-title">Field Photographs</h3><div class="gallery-strip">${o.gallery.map((src) => `<img src="${src}" alt="${o.title} field photo" loading="lazy" />`).join("")}</div>`
      : "";
    const highlightsHtml = (o.highlights && o.highlights.length)
      ? `<h3 class="subsection-title">Program Highlights</h3><ul class="theme-list">${o.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>`
      : "";

    return `
      <section class="section">
        <div class="container">
          <a href="#outreaches" class="back-link">&larr; Back to All Outreaches</a>
          <article class="article-detail">
            <img src="${o.image}" alt="${o.title}" class="article-hero-img" />
            <div class="eyebrow">${o.category} &middot; ${o.status}</div>
            <h1>${o.title}</h1>
            <p class="article-subtitle">${o.summary}</p>
            <div class="impact-pill">${o.impact}</div>

            <table class="meta-table">
              <tbody>
                <tr><th>Where Held</th><td>${o.location}</td></tr>
                <tr><th>When Held</th><td>${o.whenHeld}</td></tr>
                <tr><th>Overview</th><td>${o.overview}</td></tr>
              </tbody>
            </table>

            ${highlightsHtml}
            ${galleryHtml}

            <div class="sponsor-callout">
              <div>
                <div class="card-meta" style="margin-bottom:0.25rem;">Partner With This Outreach</div>
                <h3 style="margin:0 0 0.25rem;">Sponsor, Give, or Volunteer</h3>
                <p style="margin:0;color:var(--text-muted);">Use reference <strong>OUTREACH - ${o.title}</strong> when giving.</p>
              </div>
              <div class="btn-group">
                <a href="#partnership" class="btn btn-gold">Partner &amp; Give</a>
                <a href="#contact?topic=${encodeURIComponent("Sponsor Outreach: " + o.title)}" class="btn btn-primary">Sponsor / Volunteer</a>
              </div>
            </div>
          </article>
        </div>
      </section>`;
  }

  /* --- BLOG --- */
  function countBy(list, getter) {
    const map = new Map();
    list.forEach((item) => getter(item).forEach((v) => map.set(v, (map.get(v) || 0) + 1)));
    return Array.from(map.entries());
  }

  function buildBlogFilterUrl(filters) {
    const p = new URLSearchParams();
    if (filters.q) p.set("q", filters.q);
    if (filters.category) p.set("category", filters.category);
    if (filters.author) p.set("author", filters.author);
    if (filters.tag) p.set("tag", filters.tag);
    const qs = p.toString();
    return qs ? `#blog?${qs}` : "#blog";
  }

  // BLOG PAGE (#blog): Feed + sidebar search (Go button) & filters
  function renderBlog(filters) {
    const q = (filters.q || "").trim();
    const qLower = q.toLowerCase();
    const category = filters.category || "";
    const author = filters.author || "";
    const tag = filters.tag || "";

    const filtered = data.blog.filter((post) => {
      if (category && post.category !== category) return false;
      if (author && post.author !== author) return false;
      if (tag && !post.tags.includes(tag)) return false;
      if (qLower) {
        const hay = `${post.title} ${post.subtitle} ${post.excerpt} ${post.category} ${post.author} ${post.tags.join(" ")} ${post.body.join(" ")}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    const hasFilter = Boolean(q || category || author || tag);
    const activeChips = [];
    if (q) activeChips.push(`Search: "${q}"`);
    if (category) activeChips.push(`Category: ${category}`);
    if (author) activeChips.push(`Writer: ${author}`);
    if (tag) activeChips.push(`Tag: #${tag}`);

    const cardsHtml = filtered.length
      ? filtered.map((post) => {
          const tagsHtml = post.tags.map((t) => `<a href="${buildBlogFilterUrl({ tag: t })}" class="meta-pill-link ${t === tag ? "active" : ""}">#${t}</a>`).join("");
          return `
            <article class="blog-card">
              <a href="#blog-article?id=${encodeURIComponent(post.id)}" class="blog-card-media"><img src="${post.image}" alt="${post.title}" loading="lazy" /></a>
              <div class="blog-card-body">
                <div>
                  <div class="blog-meta-line">
                    <a href="${buildBlogFilterUrl({ category: post.category })}" class="meta-pill-link ${post.category === category ? "active" : ""}">${post.category}</a>
                    <span class="blog-meta-sep">&bull;</span>
                    <span>${post.date}</span>
                    <span class="blog-meta-sep">&bull;</span>
                    <span class="blog-writer-inline">By <a href="${buildBlogFilterUrl({ author: post.author })}" class="meta-pill-link ${post.author === author ? "active" : ""}">${post.author}</a></span>
                  </div>
                  <h3><a href="#blog-article?id=${encodeURIComponent(post.id)}">${post.title}</a></h3>
                  <p class="blog-subtitle">${post.subtitle}</p>
                  <p class="blog-excerpt">${post.excerpt}</p>
                  <div class="blog-tags-row">${tagsHtml}</div>
                </div>
                <div class="blog-card-footer"><a href="#blog-article?id=${encodeURIComponent(post.id)}" class="btn btn-primary btn-sm">Read More &rarr;</a></div>
              </div>
            </article>`;
        }).join("")
      : `<div class="card"><div><h3>No matching articles found</h3><p>Try clearing your filter or searching with another keyword.</p></div><a href="#blog" class="btn btn-outline btn-sm">Show All Articles</a></div>`;

    const catListHtml = countBy(data.blog, (p) => [p.category]).map(([c, cnt]) => `<li><a href="${buildBlogFilterUrl({ category: c })}" class="sidebar-link-btn ${c === category ? "active" : ""}"><span>${c}</span><span>${cnt}</span></a></li>`).join("");
    const writerListHtml = countBy(data.blog, (p) => [p.author]).map(([w, cnt]) => `<li><a href="${buildBlogFilterUrl({ author: w })}" class="sidebar-link-btn ${w === author ? "active" : ""}"><span>${w}</span><span>${cnt}</span></a></li>`).join("");
    const tagsCloudHtml = countBy(data.blog, (p) => p.tags).map(([t, cnt]) => `<a href="${buildBlogFilterUrl({ tag: t })}" class="meta-pill-link ${t === tag ? "active" : ""}">#${t} (${cnt})</a>`).join("");
    const recentHtml = data.blog.slice(0, 5).map((p) => `<li><a href="#blog-article?id=${encodeURIComponent(p.id)}" class="sidebar-link-btn"><span>${p.title}</span></a></li>`).join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header"><div class="eyebrow">Resources &bull; Blog</div><h2>Articles &amp; Reflections</h2><p>Click any category, writer, or tag to filter articles—or select <strong>Read More</strong> to open the full post.</p></div>
          <div class="blog-layout">
            <div class="blog-feed">
              ${hasFilter ? `<div class="blog-filter-banner"><span>Showing <strong>${filtered.length}</strong> article(s) for <strong>${activeChips.join(" · ")}</strong></span><a href="#blog" class="btn btn-outline btn-sm">Clear Filters</a></div>` : ""}
              ${cardsHtml}
            </div>
            <aside class="blog-sidebar" aria-label="Blog Search and Filters">
              <div class="sidebar-box"><h3>Search Articles</h3><form id="blogSearchForm" class="sidebar-search-row"><input type="search" id="blogSearchInput" value="${q.replace(/"/g, "&quot;")}" placeholder="Search topics, words..." aria-label="Search blog articles" /><button type="submit" class="btn btn-primary btn-sm">Go</button></form></div>
              <div class="sidebar-box"><h3>Categories</h3><ul class="sidebar-list">${catListHtml}</ul></div>
              <div class="sidebar-box"><h3>Writers</h3><ul class="sidebar-list">${writerListHtml}</ul></div>
              <div class="sidebar-box"><h3>Tags</h3><div class="tag-cloud">${tagsCloudHtml}</div></div>
              <div class="sidebar-box"><h3>Previous Articles</h3><ul class="sidebar-list">${recentHtml}</ul></div>
            </aside>
          </div>
        </div>
      </section>`;
  }

  function renderBlogArticle(articleId) {
    const post = data.blog.find((p) => p.id === articleId) || data.blog[0];
    const tagsHtml = post.tags.map((t) => `<a href="${buildBlogFilterUrl({ tag: t })}" class="meta-pill-link">#${t}</a>`).join("");
    const paragraphsHtml = post.body.map((para) => `<p>${para}</p>`).join("");
    const galleryHtml = (post.gallery && post.gallery.length) ? `<div class="gallery-strip">${post.gallery.map((src) => `<img src="${src}" alt="${post.title} related photo" loading="lazy" />`).join("")}</div>` : "";
    return `<section class="section"><div class="container"><a href="#blog" class="back-link">&larr; Back to All Blog Articles</a><article class="article-detail"><img src="${post.image}" alt="${post.title}" class="article-hero-img" /><div class="blog-meta-line"><a href="${buildBlogFilterUrl({ category: post.category })}" class="meta-pill-link">${post.category}</a><span class="blog-meta-sep">&bull;</span><span>${post.date}</span><span class="blog-meta-sep">&bull;</span><span class="blog-writer-inline">By <a href="${buildBlogFilterUrl({ author: post.author })}" class="meta-pill-link">${post.author}</a></span></div><h1>${post.title}</h1><p class="article-subtitle">${post.subtitle}</p><div class="blog-tags-row">${tagsHtml}</div><div class="article-body">${paragraphsHtml}${galleryHtml}</div><div class="blog-card-footer" style="margin-top:2rem;"><a href="#blog" class="btn btn-outline btn-sm">&larr; All Articles</a><a href="#contact?topic=${encodeURIComponent("Blog Feedback: " + post.title)}" class="btn btn-primary btn-sm">Share Feedback / Prayer</a></div></article></div></section>`;
  }

  function renderConference() {
    const c = data.conference;
    const focusHtml = c.focusAreas.map((f) => `<article class="card"><div><div class="card-meta">${f.label}</div><h3>${f.title}</h3><p>${f.body}</p></div></article>`).join("");
    const speakersHtml = c.speakers.map((s) => `<article class="card"><div><div class="card-meta">${s.role} &middot; ${s.region}</div><h3>${s.name}</h3><p>${s.bio}</p></div></article>`).join("");
    return `<section class="conference-banner"><div class="container"><div class="eyebrow">${c.subtitle}</div><h1>${c.name}</h1><p>${c.description}</p><p><strong>${c.schedule}</strong> &mdash; ${c.location}</p><div class="btn-group"><a href="#contact?topic=${encodeURIComponent("Conference Registration: " + c.name)}" class="btn btn-primary">Register Interest</a><a href="#branches" class="btn btn-outline">View Host Assemblies</a></div></div></section><section class="section"><div class="container"><div class="section-header"><div class="eyebrow">Convocation Mandate</div><h2>Empowering Strong End-Time Witness</h2><p>Each year, believers gather to be fortified in scripture, prayer, and bold testimony.</p></div><div class="grid grid-3">${focusHtml}</div><h3 class="subsection-title spacer-top">Invited World Leaders &amp; Speakers</h3><div class="grid grid-3">${speakersHtml}</div></div></section>`;
  }

  function renderContact(prefillTopic) {
    return `<section class="section"><div class="container"><div class="section-header"><div class="eyebrow">Connect</div><h2>Visit, Inquire, Sponsor, or Request Prayer</h2><p>Reach out to our ministry office for branch directions, project sponsorship, outreach support, or book orders.</p></div><div class="form-wrap"><form id="contactForm"><div class="form-field"><label for="fullName">Full Name</label><input id="fullName" name="fullName" type="text" required placeholder="Your name" /></div><div class="form-field"><label for="email">Email Address</label><input id="email" name="email" type="email" required placeholder="you@example.com" /></div><div class="form-field"><label for="topic">Subject</label><input id="topic" name="topic" type="text" value="${prefillTopic || ""}" placeholder="Sponsorship, prayer request, conference, or book inquiry" /></div><div class="form-field"><label for="message">Message</label><textarea id="message" name="message" rows="5" required placeholder="Write your message here..."></textarea></div><button type="submit" class="btn btn-primary">Send Message</button><div id="formStatus" class="form-status" role="status"></div></form></div></div></section>`;
  }

  // DYNAMIC OPEN GRAPH UPDATER: Updates <meta property="og:*"> & twitter:* on each route
  function setMetaContent(selector, value) {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (selector.includes("property=")) {
        el.setAttribute("property", selector.match(/property="([^"]+)"/)[1]);
      } else if (selector.includes("name=")) {
        el.setAttribute("name", selector.match(/name="([^"]+)"/)[1]);
      }
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  }

  function toAbsoluteUrl(pathOrUrl) {
    if (!pathOrUrl) return window.location.href;
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    return new URL(pathOrUrl, window.location.href).href;
  }

  function updateOpenGraph(meta) {
    const title = meta.title || data.churchName;
    const description = meta.description || data.tagline;
    const image = toAbsoluteUrl(meta.image || "assets/cmt-logo.jpeg");
    const url = window.location.href;
    const type = meta.type || "website";

    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:type"]', type);
    setMetaContent('meta[property="og:site_name"]', data.churchName);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:image"]', image);
    setMetaContent('meta[property="og:url"]', url);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="twitter:image"]', image);
  }

  function getRouteOpenGraph(route, itemId) {
    const defaultImg = "assets/cmt-logo.jpeg";
    switch (route) {
      case "about":
        return { title: "Our Church — " + data.churchName, description: "Mission, Vision, Assemblies, Statement of Faith, and Leadership.", image: defaultImg };
      case "ministries":
        return { title: "Ministries — " + data.churchName, description: "Explore Kids Church, Youth, Married Couples, Music, and Outreach ministries.", image: defaultImg };
      case "ministry-details": {
        const m = data.ministries.find((x) => x.id === itemId) || data.ministries[0];
        return { title: m.name + " — " + data.churchName, description: m.summary, image: m.image || defaultImg };
      }
      case "branches":
        return { title: "Branches & Service Times — " + data.churchName, description: "Headquarters in Sasolburg and regional branches across South Africa.", image: defaultImg };
      case "branch-details": {
        const b = data.branches.find((x) => x.id === itemId) || data.branches[0];
        return { title: b.name + " — " + data.churchName, description: b.overview, image: defaultImg };
      }
      case "partnership":
        return { title: "Partnership & Giving — " + data.churchName, description: data.partnership.intro, image: defaultImg };
      case "all-sermons":
        return { title: "Sermons — " + data.churchName, description: "Expository sermons and teaching notes.", image: (data.sermons[0] && data.sermons[0].image) || defaultImg };
      case "sermon-details": {
        const s = data.sermons.find((x) => x.id === itemId) || data.sermons[0];
        return { title: s.title + " — " + data.churchName, description: s.description, image: s.image || defaultImg, type: "article" };
      }
      case "all-books":
        return { title: "Books — " + data.churchName, description: "Publications by Prophet Elias Lechesa and ministry press.", image: defaultImg };
      case "book-details": {
        const bk = data.books.find((x) => x.id === itemId) || data.books[0];
        return { title: bk.title + " — " + data.churchName, description: bk.summary, image: defaultImg, type: "book" };
      }
      case "campaigns":
        return { title: "Campaigns — " + data.churchName, description: "Active and previous church-wide prayer and Scripture campaigns.", image: (data.campaigns[0] && data.campaigns[0].image) || defaultImg };
      case "campaign-details": {
        const c = data.campaigns.find((x) => x.id === itemId) || data.campaigns[0];
        return { title: c.title + " — " + data.churchName, description: (c.theme ? c.theme + " — " : "") + c.summary, image: c.image || defaultImg, type: "article" };
      }
      case "projects":
        return { title: "Projects — " + data.churchName, description: "Building, literature, and broadcast infrastructure projects.", image: (data.projects[0] && data.projects[0].image) || defaultImg };
      case "project-details": {
        const p = data.projects.find((x) => x.id === itemId) || data.projects[0];
        return { title: p.title + " — " + data.churchName, description: p.summary, image: p.image || defaultImg, type: "article" };
      }
      case "blog":
        return { title: "Blog & Reflections — " + data.churchName, description: "Articles on Scripture, family, discipleship, and witness.", image: (data.blog[0] && data.blog[0].image) || defaultImg };
      case "blog-article": {
        const post = data.blog.find((x) => x.id === itemId) || data.blog[0];
        return { title: post.title + " — " + data.churchName, description: post.excerpt, image: post.image || defaultImg, type: "article" };
      }
      case "conference":
        return { title: data.conference.name + " — " + data.churchName, description: data.conference.description, image: defaultImg };
      case "outreaches":
        return { title: "Outreaches — " + data.churchName, description: "Streets, prison, hospital, and household relief missions.", image: (data.outreaches[0] && data.outreaches[0].image) || defaultImg };
      case "outreach-details": {
        const o = data.outreaches.find((x) => x.id === itemId) || data.outreaches[0];
        return { title: o.title + " — " + data.churchName, description: o.summary, image: o.image || defaultImg, type: "article" };
      }
      case "contact":
        return { title: "Visit & Contact — " + data.churchName, description: "Plan your visit, inquire about sponsorship, or send a prayer request.", image: defaultImg };
      case "home":
      default:
        return { title: data.churchName, description: (data.heroSlides[0] && data.heroSlides[0].subtitle) || data.tagline, image: defaultImg };
    }
  }

  // HASH ROUTER: Parses #route?params and renders the matching view
  function renderRoute() {
    stopSlider();
    const rawHash = window.location.hash.replace(/^#/, "") || "home";
    const [route, queryString] = rawHash.split("?");
    const params = new URLSearchParams(queryString || "");
    const prefillTopic = params.get("topic") || "";
    const itemId = params.get("id") || "";

    let html = "";
    let activeNav = route;

    switch (route) {
      case "about": html = renderAbout(); activeNav = "about"; break;
      case "ministries": html = renderMinistries(); activeNav = "about"; break;
      case "ministry-details": html = renderMinistryDetails(itemId); activeNav = "about"; break;
      case "branches": html = renderBranches(); activeNav = "about"; break;
      case "branch-details": html = renderBranchDetails(itemId); activeNav = "about"; break;
      case "partnership": html = renderPartnership(); activeNav = "about"; break;
      case "all-sermons": html = renderAllSermons(); activeNav = "resources"; break;
      case "sermon-details": html = renderSermonDetails(itemId); activeNav = "resources"; break;
      case "all-books": html = renderAllBooks(); activeNav = "resources"; break;
      case "book-details": html = renderBookDetails(itemId); activeNav = "resources"; break;
      case "campaigns": html = renderCampaigns(); activeNav = "resources"; break;
      case "campaign-details": html = renderCampaignDetails(itemId); activeNav = "resources"; break;
      case "projects": html = renderProjects(); activeNav = "resources"; break;
      case "project-details": html = renderProjectDetails(itemId); activeNav = "resources"; break;
      case "blog":
        html = renderBlog({
          q: params.get("q") || "",
          category: params.get("category") || "",
          author: params.get("author") || "",
          tag: params.get("tag") || ""
        });
        activeNav = "resources";
        break;
      case "blog-article": html = renderBlogArticle(itemId); activeNav = "resources"; break;
      case "conference": html = renderConference(); activeNav = "events"; break;
      case "outreaches": html = renderOutreaches(); activeNav = "events"; break;
      case "outreach-details": html = renderOutreachDetails(itemId); activeNav = "events"; break;
      case "contact": html = renderContact(prefillTopic); break;
      case "home":
      default: html = renderHome(); activeNav = "home"; break;
    }

    app.innerHTML = html;
    updateOpenGraph(getRouteOpenGraph(route, itemId));
    if (route === "home" || !route) initHeroSlider();

    const searchForm = document.getElementById("blogSearchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const input = document.getElementById("blogSearchInput");
        const val = input ? input.value.trim() : "";
        window.location.hash = buildBlogFilterUrl({ q: val });
      });
    }

    navLinks.forEach((link) => link.classList.toggle("active", link.dataset.route === activeNav));
    dropdownItems.forEach((item) => item.classList.toggle("active", item.dataset.route === route));

    closeAllDropdowns(null);
    if (siteNav) {
      siteNav.classList.remove("open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }

    const form = document.getElementById("contactForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const status = document.getElementById("formStatus");
        status.textContent = "Thank you. Connect this form to your server endpoint or email service (e.g., Formspree or PHP mailer) to receive submissions.";
        form.reset();
      });
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  dropdowns.forEach((dd) => {
    const toggle = dd.querySelector(".nav-dropdown-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains("open");
      closeAllDropdowns(willOpen ? dd : null);
      dd.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", function (e) {
    if (!dropdowns.some((dd) => dd.contains(e.target))) {
      closeAllDropdowns(null);
    }
  });

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  window.addEventListener("hashchange", renderRoute);
  renderRoute();
})();
