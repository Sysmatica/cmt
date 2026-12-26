/* ============================================================================
   SITE DATA GUIDE (EASY EDITING)
   All editable text, images, sermons, books, campaigns, projects, blog posts,
   branches, ministries, leaders, and visit info live in window.SITE_DATA below.
   - To add a sermon: copy one object in `sermons` and give it a unique `id`.
   - To add a campaign: copy one object in `campaigns` (statusType: "current" or "previous").
   - To update logo/visit details: edit `visitInfo` and `leaders`.
   ============================================================================ */

window.SITE_DATA = {
  churchName: "Christ Martyrs Testimony",
  tagline: "Witness, Scripture, and Prophetic Order",
  // --- HERO SLIDER: Slides shown at the top of the Home page ---
  heroSlides: [
    {
      eyebrow: "Welcome Home",
      title: "A Warm Home for Faith, Hope & Living Witness",
      subtitle: "Christ Martyrs Testimony welcomes families, young adults, and seekers into Scripture-rooted teaching, joyful fellowship, and unshakeable hope in Jesus Christ.",
      ctaText: "Visit a Branch",
      ctaHref: "#branches",
      secondaryText: "About Our Church",
      secondaryHref: "#about",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=80"
    },
    {
      eyebrow: "Annual International Convocation",
      title: "Gathering of Christ Martyrs",
      subtitle: "Join believers from across the nation and beyond as we gather for sound doctrine, earnest prayer, and bold courage for the hour.",
      ctaText: "Explore Conference",
      ctaHref: "#conference",
      secondaryText: "Register Interest",
      secondaryHref: "#contact?topic=Conference+Registration",
      image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1600&q=80"
    },
    {
      eyebrow: "Next Generation & Family",
      title: "Raising a Strong, Joyful Generation in Christ",
      subtitle: "From Kids Church and Youth Fellowship to Married Couples, every generation has a welcoming place to grow, serve, and belong.",
      ctaText: "Explore Ministries",
      ctaHref: "#ministries",
      secondaryText: "Join an Outreach",
      secondaryHref: "#outreaches",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80"
    },
    {
      eyebrow: "Resources & Teaching",
      title: "Rooted in Scripture & Sound Teaching",
      subtitle: "Read books by Prophet Elias Lechesa, listen to expository sermons, and stay encouraged through our campaigns and reflections.",
      ctaText: "Browse Books",
      ctaHref: "#all-books",
      secondaryText: "All Sermons",
      secondaryHref: "#all-sermons",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1600&q=80"
    }
  ],

  homeMinistriesFeatured: ["kids-church", "married-couples", "youth-ministry"],
  // --- LEADERSHIP: Shown on Home and About pages ---
  leaders: {
    heading: "Our Leaders",
    subheading: "Shepherding the flock with reverence, humility, and sound doctrine.",
    coupleImage: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
    coupleCaption: "Prophet Elias Lechesa & First Lady — Placeholder photo (update later)",
    brief: "Christ Martyrs Testimony is guided by pastoral oversight, elders, and ministry teams committed to Scripture-rooted teaching, prayer, and faithful witness across every branch.",
    details: [
      "Headquartered in Sasolburg, Free State, our leadership team serves both local congregations and regional branches with doctrinal clarity and pastoral care.",
      "Every ministry—from Kids Church and Youth Fellowship to Married Couples and Mercy Outreaches—operates under accountable spiritual oversight."
    ]
  },
  // --- STATEMENT OF FAITH: Shown on About page before Our Leaders ---
  statementOfFaith: {
    heading: "Statement of Faith",
    intro: "Placeholder structure — add your church's full doctrinal statement of faith here.",
    articles: [
      { title: "1. Holy Scripture", summary: "Placeholder: Add your church's confession on the inspiration, authority, and sufficiency of the Bible." },
      { title: "2. The Triune God", summary: "Placeholder: Add your confession on God the Father, Jesus Christ the Son, and the Holy Spirit." },
      { title: "3. Salvation & Living Witness", summary: "Placeholder: Add your confession on repentance, grace, discipleship, and the testimony of Christ." },
      { title: "4. The Church & Ordinances", summary: "Placeholder: Add your confession on local assemblies, prayer, fellowship, and Christian order." }
    ]
  },
  pillars: [
    { label: "Pillar I", title: "The Living Testimony", body: "Proclaiming the unchanging witness of Jesus Christ through scripture, prayer, and faithful endurance." },
    { label: "Pillar II", title: "Prophetic Order", body: "Building assemblies grounded in reverence, sound doctrine, and spiritual accountability rather than spectacle." },
    { label: "Pillar III", title: "Steadfast Fellowship", body: "Strengthening believers across every branch to carry a credible witness in their homes and communities." }
  ],
  partnership: {
    heading: "Partner in Witness, Prayer & Giving",
    intro: "Those who sense a call from the Lord are invited to stand with Christ Martyrs Testimony through steadfast prayer and financial partnership—supporting our assemblies, outreach ministries, publications, and the annual Gathering of Christ Martyrs.",
    prayerPoints: [
      { label: "Intercession I", title: "End-Time Courage & Discernment", body: "Pray for pastors, elders, and believers across every branch to hold fast to sound doctrine without compromise." },
      { label: "Intercession II", title: "Harvest & Mercy Missions", body: "Pray for open doors and protection across our Streets, Prison, and Hospital ministries." },
      { label: "Intercession III", title: "The Gathering of Christ Martyrs", body: "Pray for spiritual weight, unity, and anointing over invited global speakers and attending assemblies." }
    ],
    banking: {
      bankName: "Update with Bank Name (e.g., FNB / Standard Bank / Capitec)",
      accountHolder: "Christ Martyrs Testimony",
      accountType: "Current / Cheque Account",
      accountNumber: "Update with Account Number",
      branchCode: "Update with Branch Code",
      swiftCode: "Update with SWIFT / BIC (for international giving)",
      referenceNote: "Use reference: PROJECT, OUTREACH, TITHE, OFFERING, or PARTNERSHIP + Your Name"
    }
  },
  // --- MINISTRIES: Featured on Home and listed under #ministries ---
  ministries: [
    { id: "kids-church", category: "Next Generation", name: "Kids Church", image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80", lead: "Children's Ministry Team", schedule: "Sundays during main service", location: "All Assemblies", summary: "Grounding children in scripture, reverence for God, and simple, unshakeable faith from an early age.", overview: "Kids Church creates a safe, structured, and Scripture-centered environment where children learn the stories of the Bible, memory verses, prayer, and the fear of the Lord without diluting truth.", focus: ["Age-appropriate Bible teaching and catechism", "Guided prayer and worship habits", "Character formation and obedience to Christ"] },
    { id: "youth-ministry", category: "Next Generation", name: "Youth Ministry", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80", lead: "Youth Oversight Team", schedule: "Weekly fellowships & monthly gatherings", location: "Sasolburg HQ & Regional Branches", summary: "Equipping teenagers and young adults to stand firm in doctrine, purity, and bold witness.", overview: "Youth Ministry disciples young believers to navigate pressure, cultural compromise, and calling with biblical conviction.", focus: ["Apologetics, sound doctrine, and discernment", "Accountability circles and mentorship", "Service in local assemblies and outreach"] },
    { id: "married-couples", category: "Family & Covenant", name: "Married Couples", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80", lead: "Family & Covenant Elders", schedule: "Quarterly seminars & prayer nights", location: "All Assemblies", summary: "Strengthening Christian marriages through covenant fidelity, biblical leadership, and shared prayer.", overview: "Supports husbands and wives in building Christ-centered homes marked by sacrificial love and mutual intercession.", focus: ["Biblical roles, unity, and conflict resolution", "Couples prayer altars and marriage retreats", "Mentorship for engaged and newly married couples"] },
    { id: "music-ministry", category: "Altar & Worship", name: "Music Ministry", lead: "Worship & Psalmists Team", schedule: "Rehearsals & Sunday services", location: "All Assemblies", summary: "Leading congregations in reverent, Scripture-saturated worship that centers on Christ rather than performance.", overview: "Serves the altar through disciplined preparation, spiritual consecration, and songs rooted in biblical truth.", focus: ["Doctrinally sound hymns, psalms, and spiritual songs", "Spiritual discipline and team unity", "Supporting prayer nights and annual convocations"] },
    { id: "streets-ministry", category: "Outreach & Witness", name: "Streets Ministry", lead: "Evangelism & Witness Team", schedule: "Scheduled weekend outreaches", location: "Town centers, taxi ranks & communities", summary: "Carrying the gospel, repentance, and practical compassion directly into public streets and neighborhoods.", overview: "Preaches Christ, distributes scripture materials, prays with passersby, and bears a sober witness in public spaces.", focus: ["Public proclamation of the gospel and repentance", "Personal one-on-one prayer and follow-up", "Partnering with local assemblies for discipleship"] },
    { id: "prison-ministry", category: "Mercy & Redemption", name: "Prison Ministry", lead: "Chaplaincy & Visitation Team", schedule: "Approved facility visits & correspondence", location: "Correctional centres across regions", summary: "Ministering grace, restoration, and the hope of Christ to inmates and correctional staff.", overview: "Brings scripture teaching, pastoral counsel, prayer, and literature to men and women in correctional facilities.", focus: ["Bible study and discipleship inside facilities", "Prayer, repentance, and spiritual restoration", "Reintegration encouragement and family support"] },
    { id: "hospital-ministry", category: "Mercy & Intercession", name: "Hospital Ministry", lead: "Pastoral Care & Intercessors", schedule: "Scheduled visitation & on-call prayer", location: "Local hospitals & care wards", summary: "Bringing comfort, scripture, and anointed prayer to the sick, families, and healthcare workers.", overview: "Stands with patients and families in seasons of affliction with quiet presence, biblical hope, and prayer.", focus: ["Bedside prayer and scripture encouragement", "Support for grieving or anxious families", "Coordination with local pastors and elders"] }
  ],
  // --- BRANCHES: Regional assemblies and service times ---
  branches: [
    { id: "sasolburg", region: "Headquarters", name: "Sasolburg Assembly", address: "Update with street address, Sasolburg, Free State", schedule: "Sunday Service: 09:00 | Midweek Prayer: Wednesday 18:00", pastor: "Prophet Elias Lechesa", phone: "Update with branch phone number", email: "sasolburg@example.com", overview: "Our headquarters assembly in Sasolburg, hosting weekly worship, prayer altars, discipleship, and our annual Gathering of Christ Martyrs.", serviceTimes: ["Sunday Main Service: 09:00", "Wednesday Prayer & Word: 18:00", "Friday Youth Fellowship: 17:30"] },
    { id: "pretoria", region: "Gauteng", name: "Pretoria Branch", address: "Update with street address, Pretoria, Gauteng", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "pretoria@example.com", overview: "Serving believers and families across Tshwane with sound biblical teaching, prayer, and welcoming fellowship.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] },
    { id: "bloemfontein", region: "Free State", name: "Bloemfontein Branch", address: "Update with street address, Bloemfontein, Free State", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "bloemfontein@example.com", overview: "Gathering families and students across Bloemfontein around Scripture, worship, and living witness.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] },
    { id: "kimberley", region: "Northern Cape", name: "Kimberley Branch", address: "Update with street address, Kimberley, Northern Cape", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "kimberley@example.com", overview: "A growing community in the Northern Cape devoted to faithful doctrine, prayer, and outreach.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] },
    { id: "east-london", region: "Eastern Cape", name: "East London Branch", address: "Update with street address, East London, Eastern Cape", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "eastlondon@example.com", overview: "Building strong, Christ-centered families and bold witnesses along the Eastern Cape coast.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] },
    { id: "durban", region: "KwaZulu-Natal", name: "Durban Branch", address: "Update with street address, Durban, KwaZulu-Natal", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "durban@example.com", overview: "Reaching KwaZulu-Natal through worship, prayer, community outreach, and discipleship.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] },
    { id: "secunda", region: "Mpumalanga", name: "Secunda Branch", address: "Update with street address, Secunda, Mpumalanga", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "secunda@example.com", overview: "A warm local assembly in Mpumalanga rooted in Scripture, fellowship, and practical care.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] },
    { id: "cape-town", region: "Western Cape", name: "Cape Town Branch", address: "Update with street address, Cape Town, Western Cape", schedule: "Sunday Service: 09:00", pastor: "Update with Lead Pastor name", phone: "Update with branch phone number", email: "capetown@example.com", overview: "Standing as a welcoming light in the Western Cape with clear teaching and earnest prayer.", serviceTimes: ["Sunday Main Service: 09:00", "Midweek Prayer: Update day & time"] }
  ],
  // --- SERMONS: Add image + notes[] so #sermon-details shows full notes ---
  sermons: [
    {
      id: "holding-fast",
      series: "Expository Series",
      title: "Holding Fast the Confession",
      speaker: "Prophet Elias Lechesa",
      date: "October 18, 2026",
      duration: "54 min",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
      description: "An expository study on remaining rooted in Christ through trial and compromise.",
      notes: [
        "Hebrews 4:14 calls believers to hold fast our confession with steadfastness rather than drifting under pressure.",
        "Genuine endurance is anchored in Christ our High Priest, not in outward comfort or applause.",
        "Keep a clear, uncompromised testimony in your household, workplace, and local assembly."
      ]
    },
    {
      id: "order-of-altar",
      series: "Prophetic Order",
      title: "The Order of the Altar",
      speaker: "Prophet Elias Lechesa",
      date: "November 8, 2026",
      duration: "48 min",
      image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
      description: "A call back to solemn worship, intercession, and biblical discipleship.",
      notes: [
        "Public ministry cannot outlast private consecration and a guarded prayer altar.",
        "Order in the church protects sound doctrine, humility, and mutual accountability.",
        "Return to Scripture-saturated worship that centers on Christ rather than performance."
      ]
    },
    {
      id: "faithful-witness",
      series: "End-Time Witness",
      title: "The Faithful and True Witness",
      speaker: "Prophet Elias Lechesa",
      date: "December 6, 2026",
      duration: "62 min",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
      description: "Preparing the church to stand unshaken with clarity of doctrine in the last days.",
      notes: [
        "Revelation 3:14 anchors the church in the faithfulness of Jesus Christ when culture shifts.",
        "Boldness and gentleness belong together: speak truth clearly without losing compassion.",
        "Build assemblies that disciple new believers into living, everyday witness."
      ]
    }
  ],
  books: [
    { id: "prophetic-lineages-mantles-and-scepters", category: "Prophecy & Spiritual Authority", title: "Prophetic Lineages, Mantles and Scepters", author: "Elias Lechesa", year: "2026", pages: "Replace with page count", format: "Paperback & eBook", isbn: "978-0-00000-001-0", summary: "A foundational study of how God transfers spiritual authority, prophetic mantles, and kingdom governance across generations.", synopsis: "Examines the biblical patterns by which God establishes, preserves, and passes on spiritual authority.", themes: ["Understanding biblical lineages", "Weight and accountability of prophetic mantles", "True kingdom authority"] },
    { id: "prophetic-order", category: "Prophecy & Spiritual Authority", title: "Prophetic Order", author: "Elias Lechesa", year: "2026", pages: "Replace with page count", format: "Paperback & eBook", isbn: "978-0-00000-002-7", summary: "A clear, Scripture-anchored guide to restoring discernment, accountability, and biblical order in prophetic ministry.", synopsis: "Addresses the urgent need for structure, humility, and scriptural alignment in prophetic ministry.", themes: ["Scriptural protocols for prophecy", "Humility and accountability", "Local church alignment"] }
  ],
  conference: {
    name: "Gathering of Christ Martyrs",
    subtitle: "Annual International Convocation",
    schedule: "Held Annually — Update with exact 2027 dates & venue",
    location: "Sasolburg Headquarters & Partner Assemblies",
    description: "The Gathering of Christ Martyrs is our yearly conference dedicated to empowering believers for strong end-time witness.",
    focusAreas: [
      { label: "Session Focus I", title: "Strong End-Time Witness", body: "Equipping the saints to stand firm with biblical conviction and bold testimony." },
      { label: "Session Focus II", title: "Global Apostolic & Prophetic Voice", body: "Proven Christian leaders from around the world invited to impart wisdom." },
      { label: "Session Focus III", title: "Corporate Prayer & Consecration", body: "Dedicated altars of intercession for the global church and national awakening." }
    ],
    speakers: [
      { role: "International Guest Speaker", name: "Speaker Name 1", region: "Region / Nation", bio: "Replace with confirmed speaker biography." },
      { role: "International Guest Speaker", name: "Speaker Name 2", region: "Region / Nation", bio: "Replace with confirmed speaker biography." },
      { role: "Host Ministry", name: "Prophet Elias Lechesa", region: "South Africa", bio: "Founder of Christ Martyrs Testimony, headquartered in Sasolburg, Free State." }
    ]
  },
  // --- PLAN YOUR NEXT VISIT: Shown on Home (under Leaders) and About ---
  visitInfo: {
    eyebrow: "Plan Your Next Visit",
    heading: "We Would Love to Welcome You",
    subheading: "Whether you are visiting for the first time or returning to fellowship, our doors are open.",
    hqLocation: "Sasolburg Headquarters (Free State) & 8 Regional Branches",
    serviceTimes: "Sundays: 09:00 Main Service · Wednesdays: 18:00 Prayer & Word · Fridays: 17:30 Youth",
    whatToExpect: "Scripture-rooted preaching, reverent worship, welcoming kids & family spaces, and personal prayer."
  },
  // --- CAMPAIGNS: statusType 'current' vs 'previous' separates active & past ---
  campaigns: [
    {
      id: "prayer-chain-2026",
      statusType: "current",
      status: "Active Campaign",
      title: "40 Days of Prayer & Fasting",
      theme: "Returning to the Altar in Humility & Courage",
      period: "January – February 2026",
      date: "2026 Season",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
      summary: "Uniting every branch in daily intercession for spiritual renewal, families, and the nations.",
      details: "Daily prayer guides and focus points are shared through local assemblies and branch WhatsApp groups, calling believers to consecrated fasting and corporate altars.",
      highlights: [
        "Daily Scripture & fasting guide across all branches",
        "Wednesday & Friday corporate prayer vigils",
        "Focused intercession for marriages, youth, and regional witness"
      ]
    },
    {
      id: "back-to-the-word",
      statusType: "current",
      status: "Ongoing Initiative",
      title: "Back to the Word Initiative",
      theme: "Rooted in Sound Doctrine & Daily Scripture",
      period: "2026 – 2027",
      date: "Year-Round",
      image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
      summary: "Encouraging every believer and household to read, study, and apply Scripture faithfully together.",
      details: "Includes reading plans, small-group study notes, and book distributions across our branches so every member grows in discernment.",
      highlights: [
        "Household Bible reading plans & study notes",
        "Small-group expository discussions",
        "Book and Scripture distribution to new believers"
      ]
    },
    {
      id: "word-and-witness-2025",
      statusType: "previous",
      status: "Completed Campaign",
      title: "Word & Witness Assembly Drive",
      theme: "Unashamed Testimony in Every Town",
      period: "August – October 2025",
      date: "October 2025",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
      summary: "A previous church-wide mobilization strengthening local evangelism teams and home fellowships.",
      details: "Completed across Free State, Gauteng, and partner branches with scripture distribution, prayer walks, and follow-up discipleship.",
      highlights: [
        "Mobilized local branch evangelism teams",
        "Distributed Bibles and study booklets",
        "Connected seekers into neighborhood fellowships"
      ]
    },
    {
      id: "altar-of-mercy-2024",
      statusType: "previous",
      status: "Completed Campaign",
      title: "Altar of Mercy & Covenant Care",
      theme: "Bearing One Another's Burdens",
      period: "May – July 2024",
      date: "July 2024",
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80",
      summary: "A prior seasonal drive uniting families in practical care, hospital prayer, and widow/orphan support.",
      details: "Brought together congregations and partners to deliver relief packs, visit care wards, and uphold vulnerable households.",
      highlights: [
        "Coordinated branch mercy & care teams",
        "Delivered household relief & warmth hampers",
        "Sustained follow-up pastoral visits"
      ]
    }
  ],
  // --- PROJECTS: Building, literature, and media funds ---
  projects: [
    {
      id: "sanctuary-expansion",
      status: "Building Fund",
      title: "Headquarters Sanctuary Expansion",
      location: "Sasolburg, Free State",
      startDate: "March 2026",
      expectedCompletion: "November 2027",
      image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80"
      ],
      summary: "Expanding seating, children's classrooms, and fellowship spaces to welcome growing families.",
      purpose: "To establish a durable, reverent sanctuary and discipleship center where families, visitors, and annual convocation delegates can gather without overcrowding.",
      kingdomImpact: "Serves the Kingdom of God by providing a permanent altar for sound doctrine, prayer, leadership training, and regional revival across the Free State and beyond.",
      milestones: ["Phase 1: Site survey & structural engineering", "Phase 2: Main hall & Kids Church wing", "Phase 3: Acoustic, media & hospitality finishing"]
    },
    {
      id: "literature-distribution",
      status: "Outreach & Print",
      title: "Gospel Literature & Prison Bibles",
      location: "All Regional Branches",
      startDate: "January 2026",
      expectedCompletion: "Ongoing — 2027 Cycle",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=80"
      ],
      summary: "Supplying Bibles, study guides, and teaching booklets to correctional centres, hospitals, and street outreach teams.",
      purpose: "To place reliable, Scripture-anchored reading material directly into the hands of inmates, patients, seekers, and new believers.",
      kingdomImpact: "Serves the Kingdom of God by multiplying discipleship long after an outreach ends—equipping households and cells with the Word of God.",
      milestones: ["Print run of 5,000 Scripture booklets", "Chaplaincy-approved prison Bible packs", "Branch evangelism dispatch kits"]
    },
    {
      id: "youth-media-studio",
      status: "Equipping Fund",
      title: "Teaching & Broadcast Studio",
      location: "Sasolburg Headquarters",
      startDate: "July 2026",
      expectedCompletion: "August 2027",
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      summary: "Equipping sermon recording, archival publishing, and multilingual teaching distribution for remote branches.",
      purpose: "To preserve expository sermons, books, and convocation teachings clearly for assemblies across South Africa and the diaspora.",
      kingdomImpact: "Serves the Kingdom of God by extending sound doctrine beyond physical walls to isolated believers and emerging house fellowships.",
      milestones: ["Audio & camera capture rig", "Archival sermon indexing", "Remote branch stream readiness"]
    }
  ],
  // --- BLOG ARTICLES: Searchable by q, category, author, and tag ---
  blog: [
    {
      id: "building-a-home-of-prayer",
      category: "Family & Faith",
      subtitle: "Simple, unhurried habits that help parents and young adults pray together",
      date: "December 18, 2026",
      author: "Editorial Team",
      tags: ["Family", "Prayer", "Home"],
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
      gallery: ["https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80"],
      excerpt: "Practical ways parents and young adults can make daily Scripture and quiet prayer a natural family rhythm.",
      body: [
        "A prayerful home rarely starts with a rigid, hour-long schedule. More often, it begins with a single honest moment at the dinner table, a verse read aloud before bed, or a brief pause before a child walks out the door for school.",
        "In a busy world, families need rhythms that feel welcoming rather than heavy. When children hear their parents thank God for ordinary mercies—and ask for wisdom with humility—prayer becomes a living language instead of a formality."
      ]
    },
    {
      id: "living-with-quiet-courage",
      category: "Discipleship",
      subtitle: "Why faithful witness is built in kindness, integrity, and steady hope",
      date: "November 29, 2026",
      author: "Prophet Elias Lechesa",
      tags: ["Discipleship", "Witness", "Courage"],
      image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      excerpt: "Faithful witness begins in kindness, integrity, and steady hope right where God has planted you.",
      body: [
        "Courage in the Christian life is not loud posturing; it is quiet fidelity when no spotlight is on you. It is speaking truth without cruelty, keeping your word when it costs you, and refusing to trade conviction for applause."
      ]
    },
    {
      id: "mentoring-youth-in-truth",
      category: "Youth & Culture",
      subtitle: "Helping teenagers navigate pressure with clarity, friendship, and Scripture",
      date: "November 10, 2026",
      author: "Youth Oversight Team",
      tags: ["Youth", "Discipleship", "Mentorship"],
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      excerpt: "Young people thrive when they have real mentors, safe questions, and a community that believes in their calling.",
      body: [
        "Today's youth are surrounded by noise, comparison, and shifting narratives. Lectures alone rarely reach them—they need authentic relationships with believers who listen well and open the Bible with clarity."
      ]
    },
    {
      id: "the-joy-of-shared-tables",
      category: "Family & Faith",
      subtitle: "How hospitality turns a church congregation into a true spiritual family",
      date: "October 22, 2026",
      author: "Editorial Team",
      tags: ["Hospitality", "Family", "Fellowship"],
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      excerpt: "A welcoming seat, a shared meal, and remembering a newcomer's name can anchor someone in faith for years.",
      body: [
        "Early Christian fellowship was marked by glad and sincere hearts. Welcoming visitors after service—and inviting students, singles, or families into our homes—reflects the grace of the gospel in tangible form."
      ]
    },
    {
      id: "reading-scripture-with-expectation",
      category: "Scripture & Study",
      subtitle: "Moving from hurried reading to deep, life-shaping meditation",
      date: "October 04, 2026",
      author: "Prophet Elias Lechesa",
      tags: ["Scripture", "Prayer", "Study"],
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      excerpt: "A simple three-step guide to reading the Bible attentively so it shapes your mind, affections, and obedience.",
      body: [
        "Many believers read Scripture to check a box rather than to meet the Lord. Slowing down to ask what a passage reveals about Christ, what it corrects in us, and what obedience it calls for transforms study into communion."
      ]
    },
    {
      id: "serving-beyond-the-walls",
      category: "Outreach & Mercy",
      subtitle: "Carrying compassion into streets, hospitals, and correctional centres",
      date: "September 15, 2026",
      author: "Outreach & Witness Team",
      tags: ["Outreach", "Witness", "Mercy"],
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      excerpt: "Mercy ministry reminds our cities that the gospel is good news for the overlooked, the hurting, and the forgotten.",
      body: [
        "Whether handing out a Bible on a street corner, praying beside a hospital bed, or encouraging inmates through prison ministry, compassion gives weight to our words."
      ]
    }
  ],
  // --- OUTREACHES: Featured spotlight + secondary outreach cards ---
  outreaches: [
    {
      id: "street-evangelism",
      featured: true,
      category: "Public Witness",
      status: "Active & Upcoming",
      title: "Community & Streets Outreaches",
      whenHeld: "Held monthly across town hubs; next drive Q1 2027",
      location: "Sasolburg CBD, Taxi Ranks & Partner Townships",
      impact: "Over 1,400 Scripture packs & personal prayer encounters",
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
      ],
      summary: "Bold, compassionate gospel proclamation, prayer altars, and Scripture distribution in public squares and transport hubs.",
      overview: "Our Streets Ministry mobilizes trained believers from local assemblies to preach Christ with clarity, listen to residents, pray for families, and connect seekers with nearby branches.",
      highlights: ["Public gospel proclamation & repentance calls", "One-on-one prayer & Bible distribution", "Local branch follow-up & discipleship integration"]
    },
    {
      id: "prison-hospital-visits",
      featured: false,
      category: "Mercy Missions",
      status: "Scheduled Drives",
      title: "Prison & Hospital Visitation Drives",
      whenHeld: "Held quarterly & monthly by chaplaincy approval",
      location: "Correctional Centres & Regional Hospitals (Free State & Gauteng)",
      impact: "Chaplaincy worship services, bedside prayer & family care",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80"
      ],
      summary: "Bringing grace, Scripture teaching, and anointed prayer to inmates, patients, families, and healthcare workers.",
      overview: "Working alongside approved chaplains and pastoral care elders, our teams bring dignity, restoration, and the hope of Christ to places of confinement and recovery.",
      highlights: ["Structured Bible studies inside facilities", "Bedside intercession & bereavement comfort", "Literature & reintegration encouragement"]
    },
    {
      id: "family-relief-missions",
      featured: false,
      category: "Compassionate Aid",
      status: "Seasonal Campaigns",
      title: "Warmth & Household Relief Missions",
      whenHeld: "Held winter & year-end cycles; next drive May 2027",
      location: "Sasolburg, Bloemfontein, Kimberley & East London",
      impact: "Food parcels, blankets & school-readiness support",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
      gallery: [],
      summary: "Practical food, warmth, and encouragement packs delivered to vulnerable households alongside gospel witness.",
      overview: "Combines tangible mercy with faithful prayer so struggling families experience the love of Christ both in word and in deed.",
      highlights: ["Household food & warmth hampers", "Elderly & single-parent visitation", "Partnered sponsorship for full crates"]
    }
  ]
};
