(function () {
  const data = window.SITE_DATA;
  const app = document.getElementById("app");
  const navLinks = document.querySelectorAll(".nav-link");
  const dropdownItems = document.querySelectorAll(".dropdown-item");
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function closeAllDropdowns(exceptEl) {
    dropdowns.forEach((dd) => {
      if (dd !== exceptEl) {
        dd.classList.remove("open");
        const toggle = dd.querySelector(".nav-dropdown-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function renderHome() {
    const pillarsHtml = data.pillars
      .map(
        (p) => `
        <article class="card">
          <div>
            <div class="card-meta">${p.label}</div>
            <h3>${p.title}</h3>
            <p>${p.body}</p>
          </div>
        </article>`
      )
      .join("");

    return `
      <section class="hero">
        <div class="container">
          <div class="eyebrow">${data.tagline}</div>
          <h1>A Warm Home for Faith, Hope &amp; Living Witness</h1>
          <p class="hero-lead">
            ${data.churchName} welcomes families, youth, and seekers into Scripture-rooted teaching, joyful community, and unshakeable hope in Jesus Christ.
          </p>
          <blockquote class="scripture-quote">
            “And they overcame him by the blood of the Lamb, and by the word of their testimony.”
            <cite>Revelation 12:11</cite>
          </blockquote>
          <div class="btn-group">
            <a href="#conference" class="btn btn-primary" data-route="conference">Annual Conference</a>
            <a href="#partnership" class="btn btn-outline" data-route="partnership">Partner With Us</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Our Foundation</div>
            <h2>Rooted in Grace, Truth &amp; Belonging</h2>
            <p>A welcoming church family where every generation can grow in Scripture, prayer, and everyday courage.</p>
          </div>
          <div class="grid grid-3">${pillarsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Our Church</div>
            <h2>Christ Martyrs Testimony</h2>
            <p>
              Our name reflects a solemn conviction: the church exists to bear faithful witness to Jesus Christ in word,
              doctrine, and daily conduct.
            </p>
          </div>
          <div class="grid grid-2">
            <article class="card">
              <div>
                <div class="card-meta">Mission</div>
                <h3>Sound Doctrine &amp; Prayer</h3>
                <p>We devote our gatherings to the preaching of scripture, earnest intercession, and the maturing of believers.</p>
              </div>
              <a href="#branches" class="card-link">View Our Branches</a>
            </article>
            <article class="card">
              <div>
                <div class="card-meta">Leadership</div>
                <h3>Prophet Elias Lechesa</h3>
                <p>Founder of Christ Martyrs Testimony, headquartered in Sasolburg, Free State, with regional assemblies across South Africa.</p>
              </div>
              <a href="#ministries" class="card-link">Explore Ministries</a>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  function renderMinistries() {
    const cards = data.ministries
      .map(
        (m) => `
        <article class="card">
          <div>
            <div class="card-meta">${m.category}</div>
            <h3>${m.name}</h3>
            <p>${m.summary}</p>
          </div>
          <a href="#ministry-details?id=${encodeURIComponent(m.id)}" class="card-link">Ministry Details</a>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <a href="#about" class="back-link">&larr; Back to Our Church</a>
          <div class="section-header">
            <div class="eyebrow">About &bull; Ministries</div>
            <h2>Church Ministries (${data.ministries.length})</h2>
            <p>Select any ministry below to view its mandate, schedule, focus areas, and how to join or serve.</p>
          </div>
          <div class="grid grid-3">${cards}</div>
        </div>
      </section>
    `;
  }

  function renderMinistryDetails(ministryId) {
    const m = data.ministries.find((item) => item.id === ministryId) || data.ministries[0];
    const focusHtml = m.focus.map((item) => `<li>${item}</li>`).join("");

    return `
      <section class="section">
        <div class="container">
          <a href="#ministries" class="back-link">&larr; Back to Ministries</a>
          <div class="book-detail-grid">
            <div class="book-cover-card">
              <div class="cover-ornament">†</div>
              <div>
                <div class="card-meta">${m.category}</div>
                <h2>${m.name}</h2>
              </div>
              <div class="cover-author">${m.lead}</div>
            </div>

            <div>
              <div class="eyebrow">Ministry Details</div>
              <h2>${m.name}</h2>
              <p>${m.overview}</p>

              <table class="meta-table">
                <tbody>
                  <tr><th>Category</th><td>${m.category}</td></tr>
                  <tr><th>Oversight</th><td>${m.lead}</td></tr>
                  <tr><th>Schedule</th><td>${m.schedule}</td></tr>
                  <tr><th>Location</th><td>${m.location}</td></tr>
                </tbody>
              </table>

              <h3 class="subsection-title">Key Focus &amp; Activities</h3>
              <ul class="theme-list">${focusHtml}</ul>

              <div class="btn-group" style="justify-content: flex-start;">
                <a href="#contact?topic=${encodeURIComponent("Ministry Inquiry: " + m.name)}" class="btn btn-primary">Join or Inquire</a>
                <a href="#ministries" class="btn btn-outline">All Ministries</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderBranches() {
    const cards = data.branches
      .map(
        (b) => `
        <article class="card">
          <div>
            <div class="card-meta">${b.region}</div>
            <h3><a href="#branch-details?id=${encodeURIComponent(b.id)}">${b.name}</a></h3>
            <p>${b.address}</p>
            <p><strong>${b.schedule}</strong></p>
          </div>
          <a href="#branch-details?id=${encodeURIComponent(b.id)}" class="card-link">View Branch Details</a>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <a href="#about" class="back-link">&larr; Back to Our Church</a>
          <div class="section-header">
            <div class="eyebrow">About &bull; Branches</div>
            <h2>Branches &amp; Service Times</h2>
            <p>Click any branch below to view full details, service times, lead pastor, and contact information.</p>
          </div>
          <div class="grid grid-3">${cards}</div>
        </div>
      </section>
    `;
  }

  function renderBranchDetails(branchId) {
    const b = data.branches.find((item) => item.id === branchId) || data.branches[0];
    const timesHtml = b.serviceTimes.map((t) => `<li>${t}</li>`).join("");

    return `
      <section class="section">
        <div class="container">
          <a href="#branches" class="back-link">&larr; Back to All Branches</a>
          <div class="book-detail-grid">
            <div class="book-cover-card">
              <div class="cover-ornament">†</div>
              <div>
                <div class="card-meta">${b.region}</div>
                <h2>${b.name}</h2>
              </div>
              <div class="cover-author">${b.pastor}</div>
            </div>

            <div>
              <div class="eyebrow">Branch Details</div>
              <h2>${b.name}</h2>
              <p>${b.overview}</p>

              <table class="meta-table">
                <tbody>
                  <tr><th>Region</th><td>${b.region}</td></tr>
                  <tr><th>Lead Pastor</th><td>${b.pastor}</td></tr>
                  <tr><th>Address</th><td>${b.address}</td></tr>
                  <tr><th>Phone</th><td>${b.phone}</td></tr>
                  <tr><th>Email</th><td>${b.email}</td></tr>
                </tbody>
              </table>

              <h3 class="subsection-title">Service Times</h3>
              <ul class="theme-list">${timesHtml}</ul>

              <div class="btn-group" style="justify-content: flex-start;">
                <a href="#contact?topic=${encodeURIComponent("Visit: " + b.name)}" class="btn btn-primary">Plan a Visit</a>
                <a href="#branches" class="btn btn-outline">All Branches</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderPartnership() {
    const p = data.partnership;
    const b = p.banking;
    const prayerCards = p.prayerPoints
      .map(
        (item) => `
        <article class="card">
          <div>
            <div class="card-meta">${item.label}</div>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
          </div>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <a href="#branches" class="back-link">&larr; Back to Branches</a>
          <div class="section-header">
            <div class="eyebrow">About &bull; Partnership</div>
            <h2>${p.heading}</h2>
            <p>${p.intro}</p>
          </div>

          <h3 class="subsection-title">Partnership in Prayer</h3>
          <div class="grid grid-3">${prayerCards}</div>

          <h3 class="subsection-title spacer-top">Tithes, Giving &amp; Offerings — Banking Details</h3>
          <div class="banking-panel">
            <div class="card-meta">Official Ministry Account</div>
            <table class="meta-table" style="margin-top: 0.75rem; margin-bottom: 0;">
              <tbody>
                <tr><th>Bank</th><td>${b.bankName}</td></tr>
                <tr><th>Account Holder</th><td>${b.accountHolder}</td></tr>
                <tr><th>Account Type</th><td>${b.accountType}</td></tr>
                <tr><th>Account Number</th><td>${b.accountNumber}</td></tr>
                <tr><th>Branch Code</th><td>${b.branchCode}</td></tr>
                <tr><th>SWIFT / BIC</th><td>${b.swiftCode}</td></tr>
              </tbody>
            </table>
            <div class="banking-note">${b.referenceNote}</div>
            <div class="section-actions">
              <a href="#contact?topic=${encodeURIComponent("Partnership & Giving Confirmation")}" class="btn btn-primary">Confirm Partnership / Prayer</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSermonsOverview() {
    const featuredSermons = data.sermons.slice(0, 3)
      .map(
        (s) => `
        <article class="card">
          <div>
            <div class="card-meta">${s.series} &middot; ${s.duration}</div>
            <h3>${s.title}</h3>
            <p>${s.description}</p>
          </div>
          <a href="#contact?topic=${encodeURIComponent("Sermon Request: " + s.title)}" class="card-link">Request Audio</a>
        </article>`
      )
      .join("");

    const featuredBooks = data.books.slice(0, 3)
      .map(
        (b) => `
        <article class="card">
          <div>
            <div class="card-meta">${b.category} &middot; ${b.year}</div>
            <h3>${b.title}</h3>
            <p>${b.summary}</p>
          </div>
          <a href="#book-details?id=${encodeURIComponent(b.id)}" class="card-link">View Book Details</a>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources</div>
            <h2>Sermons &amp; Books</h2>
            <p>Explore featured teachings and publications, or view the full archives below.</p>
          </div>

          <h3 class="subsection-title">Featured Sermons</h3>
          <div class="grid grid-3">${featuredSermons}</div>
          <div class="section-actions">
            <a href="#all-sermons" class="btn btn-outline">Show More Sermons</a>
          </div>

          <h3 class="subsection-title spacer-top">Featured Books</h3>
          <div class="grid grid-3">${featuredBooks}</div>
          <div class="section-actions">
            <a href="#all-books" class="btn btn-outline">Show More Books</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderAllSermons() {
    const rows = data.sermons
      .map(
        (s) => `
        <article class="list-row">
          <div class="list-row-content">
            <div class="list-row-meta">${s.series} &middot; ${s.date} &middot; ${s.duration}</div>
            <h3>${s.title}</h3>
            <p>${s.description}</p>
          </div>
          <div class="list-row-actions">
            <a href="#contact?topic=${encodeURIComponent("Sermon Request: " + s.title)}" class="btn btn-outline">Request Audio</a>
          </div>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Sermons</div>
            <h2>All Sermons</h2>
            <p>Complete list of recorded teachings from Christ Martyrs Testimony.</p>
          </div>
          <div class="list-stack">${rows}</div>
        </div>
      </section>
    `;
  }

  function renderAllBooks() {
    const rows = data.books
      .map(
        (b) => `
        <article class="list-row">
          <div class="list-row-content">
            <div class="list-row-meta">${b.category} &middot; ${b.year} &middot; ${b.pages}</div>
            <h3>${b.title}</h3>
            <p>${b.summary}</p>
          </div>
          <div class="list-row-actions">
            <a href="#book-details?id=${encodeURIComponent(b.id)}" class="btn btn-primary">View Details</a>
          </div>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Books</div>
            <h2>All Books (${data.books.length})</h2>
            <p>Select any book below to view its full synopsis, details, and key themes.</p>
          </div>
          <div class="list-stack">${rows}</div>
        </div>
      </section>
    `;
  }

  function renderBookDetails(bookId) {
    const book = data.books.find((b) => b.id === bookId) || data.books[0];
    const themesHtml = book.themes.map((t) => `<li>${t}</li>`).join("");

    return `
      <section class="section">
        <div class="container">
          <a href="#all-books" class="back-link">&larr; Back to All Books</a>
          <div class="book-detail-grid">
            <div class="book-cover-card">
              <div class="cover-ornament">†</div>
              <div>
                <div class="card-meta">${book.category}</div>
                <h2>${book.title}</h2>
              </div>
              <div class="cover-author">${book.author}</div>
            </div>

            <div>
              <div class="eyebrow">Book Details</div>
              <h2>${book.title}</h2>
              <p>${book.synopsis}</p>

              <table class="meta-table">
                <tbody>
                  <tr><th>Author / Press</th><td>${book.author}</td></tr>
                  <tr><th>Category</th><td>${book.category}</td></tr>
                  <tr><th>Year</th><td>${book.year}</td></tr>
                  <tr><th>Length</th><td>${book.pages}</td></tr>
                  <tr><th>Format</th><td>${book.format}</td></tr>
                  <tr><th>ISBN</th><td>${book.isbn}</td></tr>
                </tbody>
              </table>

              <h3 class="subsection-title">Key Themes</h3>
              <ul class="theme-list">${themesHtml}</ul>

              <div class="btn-group" style="justify-content: flex-start;">
                <a href="#contact?topic=${encodeURIComponent("Book Inquiry: " + book.title)}" class="btn btn-primary">Request / Order Copy</a>
                <a href="#all-books" class="btn btn-outline">Browse All Books</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCampaigns() {
    const cards = data.campaigns
      .map(
        (c) => `
        <article class="card">
          <div>
            <div class="card-meta">${c.status} &middot; ${c.period}</div>
            <h3>${c.title}</h3>
            <p>${c.summary}</p>
            <p>${c.details}</p>
          </div>
          <a href="#contact?topic=${encodeURIComponent("Campaign: " + c.title)}" class="card-link">Get Involved</a>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Campaigns</div>
            <h2>Church Campaigns</h2>
            <p>Focused seasons of prayer, Scripture renewal, and community impact across all assemblies.</p>
          </div>
          <div class="grid grid-2">${cards}</div>
        </div>
      </section>
    `;
  }

  function renderProjects() {
    const cards = data.projects
      .map(
        (p) => `
        <article class="card">
          <div>
            <div class="card-meta">${p.status} &middot; ${p.location}</div>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <p>${p.details}</p>
          </div>
          <a href="#partnership" class="card-link">Support This Project</a>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Projects</div>
            <h2>Ministry Projects</h2>
            <p>Building facilities and outreach initiatives that serve families and communities for years to come.</p>
          </div>
          <div class="grid grid-2">${cards}</div>
        </div>
      </section>
    `;
  }

  function renderBlog() {
    const rows = data.blog
      .map(
        (post) => `
        <article class="list-row">
          <div class="list-row-content">
            <div class="list-row-meta">${post.category} &middot; ${post.date} &middot; ${post.author}</div>
            <h3>${post.title}</h3>
            <p>${post.summary}</p>
          </div>
          <div class="list-row-actions">
            <a href="#contact?topic=${encodeURIComponent("Blog Feedback: " + post.title)}" class="btn btn-outline">Respond / Inquire</a>
          </div>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Resources &bull; Blog</div>
            <h2>Articles &amp; Reflections</h2>
            <p>Short, practical encouragement on Scripture, family life, prayer, and everyday faith.</p>
          </div>
          <div class="list-stack">${rows}</div>
        </div>
      </section>
    `;
  }

  function renderOutreaches() {
    const cards = data.outreaches
      .map(
        (o) => `
        <article class="card">
          <div>
            <div class="card-meta">${o.category}</div>
            <h3>${o.title}</h3>
            <p>${o.summary}</p>
            <p><strong>${o.schedule}</strong><br />${o.location}</p>
          </div>
          <a href="#contact?topic=${encodeURIComponent("Outreach Volunteer: " + o.title)}" class="card-link">Join an Outreach</a>
        </article>`
      )
      .join("");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Events &bull; Outreaches</div>
            <h2>Community Outreaches</h2>
            <p>Taking the hope, compassion, and good news of Jesus Christ beyond the church walls.</p>
          </div>
          <div class="grid grid-2">${cards}</div>
        </div>
      </section>
    `;
  }

  function renderConference() {
    const c = data.conference;
    const focusHtml = c.focusAreas
      .map(
        (f) => `
        <article class="card">
          <div>
            <div class="card-meta">${f.label}</div>
            <h3>${f.title}</h3>
            <p>${f.body}</p>
          </div>
        </article>`
      )
      .join("");

    const speakersHtml = c.speakers
      .map(
        (s) => `
        <article class="card">
          <div>
            <div class="card-meta">${s.role} &middot; ${s.region}</div>
            <h3>${s.name}</h3>
            <p>${s.bio}</p>
          </div>
        </article>`
      )
      .join("");

    return `
      <section class="conference-banner">
        <div class="container">
          <div class="eyebrow">${c.subtitle}</div>
          <h1>${c.name}</h1>
          <p>${c.description}</p>
          <p><strong>${c.schedule}</strong> &mdash; ${c.location}</p>
          <div class="btn-group">
            <a href="#contact?topic=${encodeURIComponent("Conference Registration: " + c.name)}" class="btn btn-primary">Register Interest</a>
            <a href="#branches" class="btn btn-outline">View Host Assemblies</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Convocation Mandate</div>
            <h2>Empowering Strong End-Time Witness</h2>
            <p>Each year, believers gather to be fortified in scripture, prayer, and bold testimony.</p>
          </div>
          <div class="grid grid-3">${focusHtml}</div>

          <h3 class="subsection-title spacer-top">Invited World Leaders &amp; Speakers</h3>
          <div class="grid grid-3">${speakersHtml}</div>
        </div>
      </section>
    `;
  }

  function renderContact(prefillTopic) {
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="eyebrow">Connect</div>
            <h2>Visit, Inquire, or Request Prayer</h2>
            <p>Reach out to our ministry office for branch directions, conference registration, prayer requests, or book orders.</p>
          </div>
          <div class="form-wrap">
            <form id="contactForm">
              <div class="form-field">
                <label for="fullName">Full Name</label>
                <input id="fullName" name="fullName" type="text" required placeholder="Your name" />
              </div>
              <div class="form-field">
                <label for="email">Email Address</label>
                <input id="email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <div class="form-field">
                <label for="topic">Subject</label>
                <input id="topic" name="topic" type="text" value="${prefillTopic || ""}" placeholder="Prayer request, conference, or book inquiry" />
              </div>
              <div class="form-field">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="5" required placeholder="Write your message here..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Send Message</button>
              <div id="formStatus" class="form-status" role="status"></div>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderRoute() {
    const rawHash = window.location.hash.replace(/^#/, "") || "home";
    const [route, queryString] = rawHash.split("?");
    const params = new URLSearchParams(queryString || "");
    const prefillTopic = params.get("topic") || "";
    const itemId = params.get("id") || "";

    let html = "";
    let activeNav = route;

    switch (route) {
      case "about":
        html = renderAbout();
        activeNav = "about";
        break;
      case "ministries":
        html = renderMinistries();
        activeNav = "about";
        break;
      case "ministry-details":
        html = renderMinistryDetails(itemId);
        activeNav = "about";
        break;
      case "branches":
        html = renderBranches();
        activeNav = "about";
        break;
      case "branch-details":
        html = renderBranchDetails(itemId);
        activeNav = "about";
        break;
      case "partnership":
        html = renderPartnership();
        activeNav = "about";
        break;
      case "sermons":
        html = renderSermonsOverview();
        activeNav = "resources";
        break;
      case "all-sermons":
        html = renderAllSermons();
        activeNav = "resources";
        break;
      case "all-books":
        html = renderAllBooks();
        activeNav = "resources";
        break;
      case "book-details":
        html = renderBookDetails(itemId);
        activeNav = "resources";
        break;
      case "campaigns":
        html = renderCampaigns();
        activeNav = "resources";
        break;
      case "projects":
        html = renderProjects();
        activeNav = "resources";
        break;
      case "blog":
        html = renderBlog();
        activeNav = "resources";
        break;
      case "conference":
        html = renderConference();
        activeNav = "events";
        break;
      case "outreaches":
        html = renderOutreaches();
        activeNav = "events";
        break;
      case "contact":
        html = renderContact(prefillTopic);
        break;
      case "home":
      default:
        html = renderHome();
        activeNav = "home";
        break;
    }

    app.innerHTML = html;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.route === activeNav);
    });

    dropdownItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.route === route);
    });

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
      const willOpen = !dd.classList.contains("open");
      closeAllDropdowns(willOpen ? dd : null);
      dd.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", function (e) {
    if (![...dropdowns].some((dd) => dd.contains(e.target))) {
      closeAllDropdowns(null);
    }
  });

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  window.addEventListener("hashchange", renderRoute);
  renderRoute();
})();