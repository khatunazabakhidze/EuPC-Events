/* =====================================================================
   EuPC Annual Conference 2027 — SITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.
   - Text goes between quotes: "like this"
   - Leave a link empty ("") to hide its button.
   - Set  enabled: false  on a section to hide it from the site and menu.
   - Images: put files in public/assets/ and refer to them as "assets/file.jpg"
   Items marked  TODO  are placeholders to replace before going live.
   ===================================================================== */

window.CONFERENCE = {
  /* ---------- General ---------- */
  name: "EuPC Annual Conference 2027",
  shortName: "EuPC 2027",
  organiser: "European Plastics Converters (EuPC)",
  organiserUrl: "https://www.plasticsconverters.eu",
  theme: "Converting Europe’s Future", // TODO: final conference theme
  tagline: "Competitiveness, circularity and innovation for the European plastics converting industry", // TODO
  startDate: "2027-06-10T09:00:00+02:00", // TODO: used for the countdown (ISO format)
  dateLabel: "10–11 June 2027",           // TODO: date as shown on the site
  city: "Brussels, Belgium",              // TODO
  venueName: "Venue to be announced",     // TODO: shown in the key facts bar
  contactEmail: "events@eupc.org",        // TODO: confirm the real address

  /* Hero picture on the main page. Replace with a photo, e.g. "assets/hero.jpg" (approx. 1920×1080). */
  heroImage: "assets/hero.svg",

  /* ---------- Registration ---------- */
  registration: {
    enabled: true,
    url: "",  // TODO: paste the registration link here, e.g. "https://www.eventbrite.com/..."
    openLabel: "Register now",
    closedLabel: "Registration opens soon",
    intro: "Join converters, brand owners, recyclers, policymakers and suppliers from across Europe for two days of debate, insight and networking.",
    fees: [ // TODO: confirm fees
      { label: "EuPC members", price: "€ TBA", note: "Members of EuPC national associations" },
      { label: "Non-members", price: "€ TBA", note: "Industry, suppliers and partners" },
      { label: "Students & academia", price: "€ TBA", note: "Limited places available" }
    ]
  },

  /* ---------- About / theme ---------- */
  about: {
    enabled: true,
    title: "About the conference",
    paragraphs: [ // TODO: replace with the official theme description
      "The EuPC Annual Conference is the meeting point of the European plastics converting industry — a sector of around 50,000 companies, most of them SMEs, employing more than 1.5 million people across Europe.",
      "The 2027 edition focuses on how converters can stay competitive while leading the transition to a circular, low-carbon economy: from the implementation of the Packaging and Packaging Waste Regulation and recycled-content targets, to energy costs, innovation and the skills the industry needs.",
      "Over two days, industry leaders, EU policymakers and value-chain partners will share their perspectives and explore practical solutions for a strong and sustainable European plastics industry."
    ],
    highlights: [
      { number: "300+", label: "Participants" },   // TODO
      { number: "30+", label: "Speakers" },
      { number: "2", label: "Days" },
      { number: "25+", label: "Countries" }
    ],
    topics: [
      "EU policy & regulation",
      "Circular economy & recycling",
      "Competitiveness & energy",
      "Innovation & digitalisation",
      "Skills & workforce",
      "Global markets & trade"
    ]
  },

  /* ---------- Speakers ----------
     photo: "assets/speakers/name.jpg" (square, at least 400×400). Leave "" to show initials. */
  speakers: {
    enabled: true,
    title: "Speakers",
    intro: "More speakers will be announced soon.",
    list: [ // TODO: replace with confirmed speakers
      { name: "Speaker Name", role: "President", organisation: "EuPC", photo: "", bio: "" },
      { name: "Speaker Name", role: "Director General", organisation: "EuPC", photo: "", bio: "" },
      { name: "Speaker Name", role: "Head of Unit", organisation: "European Commission", photo: "", bio: "" },
      { name: "Speaker Name", role: "Member", organisation: "European Parliament", photo: "", bio: "" },
      { name: "Speaker Name", role: "CEO", organisation: "Company", photo: "", bio: "" },
      { name: "Speaker Name", role: "Sustainability Director", organisation: "Company", photo: "", bio: "" }
    ]
  },

  /* ---------- Agenda ---------- */
  agenda: {
    enabled: true,
    title: "Agenda",
    intro: "Draft programme — subject to change.",
    days: [ // TODO: replace with the final programme
      {
        label: "Day 1",
        date: "Thursday, 10 June 2027",
        sessions: [
          { time: "08:30", title: "Registration & welcome coffee", type: "break" },
          { time: "09:30", title: "Opening & welcome address", speakers: "EuPC President" },
          { time: "10:00", title: "Keynote: The state of the European plastics converting industry", speakers: "TBA" },
          { time: "10:45", title: "Panel: EU policy outlook — competitiveness and the circular economy", speakers: "TBA" },
          { time: "12:15", title: "Networking lunch", type: "break" },
          { time: "13:30", title: "Session: Packaging and the PPWR — from regulation to implementation", speakers: "TBA" },
          { time: "15:00", title: "Coffee break", type: "break" },
          { time: "15:30", title: "Session: Recycled content, quality and markets", speakers: "TBA" },
          { time: "17:00", title: "End of Day 1" },
          { time: "19:30", title: "Conference dinner", type: "social" }
        ]
      },
      {
        label: "Day 2",
        date: "Friday, 11 June 2027",
        sessions: [
          { time: "09:00", title: "Keynote: Innovation and digitalisation in converting", speakers: "TBA" },
          { time: "09:45", title: "Panel: Energy, costs and global competitiveness", speakers: "TBA" },
          { time: "11:00", title: "Coffee break", type: "break" },
          { time: "11:30", title: "Session: Skills and the next generation of converters", speakers: "TBA" },
          { time: "12:30", title: "Closing remarks", speakers: "EuPC" },
          { time: "13:00", title: "Farewell lunch", type: "break" }
        ]
      }
    ]
  },

  /* ---------- Sponsorship ---------- */
  sponsorship: {
    enabled: true,
    title: "Sponsorship opportunities",
    intro: "Position your company in front of the decision-makers of the European plastics converting industry. Packages can be tailored to your objectives.",
    brochureUrl: "", // TODO: link to the sponsorship brochure (PDF), e.g. "assets/sponsorship-brochure.pdf"
    packages: [ // TODO: confirm packages and prices
      {
        name: "Platinum", price: "€ TBA", featured: true,
        benefits: ["Speaking slot in a plenary session", "Logo on all conference materials and stage", "Exhibition space in the main foyer", "5 complimentary registrations", "Branded conference dinner"]
      },
      {
        name: "Gold", price: "€ TBA",
        benefits: ["Logo on conference materials and website", "Exhibition table", "3 complimentary registrations", "Branded coffee breaks"]
      },
      {
        name: "Silver", price: "€ TBA",
        benefits: ["Logo on the website and screens", "2 complimentary registrations", "Promotional material in delegate bags"]
      },
      {
        name: "Supporter", price: "€ TBA",
        benefits: ["Logo on the website", "1 complimentary registration"]
      }
    ],
    /* Confirmed sponsors — logo: "assets/sponsors/name.png", url: their website */
    sponsors: [
      // { name: "Company", tier: "Platinum", logo: "assets/sponsors/company.png", url: "https://..." }
    ]
  },

  /* ---------- Venue & travel ---------- */
  venue: {
    enabled: true,
    title: "Venue & travel",
    name: "Venue to be announced", // TODO
    address: "",                   // TODO
    mapUrl: "",                    // TODO: Google Maps link
    description: "Details on the venue, hotel partners and travel options will be published here.",
    hotels: [
      // { name: "Hotel name", note: "Discounted rate with code EUPC27", url: "https://..." }
    ]
  },

  /* ---------- FAQ ---------- */
  faq: {
    enabled: true,
    title: "Frequently asked questions",
    list: [
      { q: "Who should attend?", a: "Plastics converters, raw material and machinery suppliers, recyclers, brand owners, policymakers, national associations and anyone interested in the future of the European plastics industry." },
      { q: "What language will the conference be held in?", a: "The conference will be held in English." },
      { q: "Can I cancel or transfer my registration?", a: "Registrations can be transferred to a colleague. Cancellation terms will be published with the registration form." },
      { q: "How can I become a sponsor?", a: "See the sponsorship section above or contact us by email — we will be happy to discuss a package that fits your goals." }
    ]
  },

  /* ---------- Footer / social ---------- */
  social: {
    linkedin: "https://www.linkedin.com/company/eupc/", // TODO: confirm
    x: "",
    youtube: ""
  }
};
