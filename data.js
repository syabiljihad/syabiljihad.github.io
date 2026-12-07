/* =========================================================
   MAKLUMAT PERIBADI — edit fail ini untuk tukar teks website.
   Senarai projek/kerja ada dalam works.js
   ========================================================= */
const PROFILE = {
  firstName: "Syabil",
  lastName: "Jihad",
  fullName: "Muhammad Syabil Jihad",
  initials: "S.J",
  title: "Motion Designer",
  currently: "Freelancing with founders & startups",
  location: "Kajang, Selangor",

  heroPhoto: "assets/hero.webp",
  profilePhoto: "assets/profile.webp",
  // Kosongkan ("") untuk sembunyikan butang Download CV.
  resume: "assets/Muhammad_Syabil_Jihad_Resume.pdf",

  about:
    "Motion designer with 3 years of experience in digital design, video and animation, now working freelance with founders and startups. I produce SaaS launch videos, motion ads and product explainers with Adobe After Effects and an AI-assisted workflow that keeps turnaround fast and pricing startup-friendly.",

  // Klien freelance (ditunjuk dalam About). Kosong = tak ditunjuk.
  clients: [],

  // Ikon outline (biasa) dan berwarna (bila hover)
  tools: [
    { name: "After Effects", icon: "assets/tools/ae.webp", hover: "assets/tools/ae-c.webp", bg: "#00005b" },
    { name: "Premiere Pro", icon: "assets/tools/pr.webp", hover: "assets/tools/pr-c.webp", bg: "#00005b" },
    { name: "Photoshop", icon: "assets/tools/ps.webp", hover: "assets/tools/ps-c.webp", bg: "#001e36" },
    { name: "Illustrator", icon: "assets/tools/ai.webp", hover: "assets/tools/ai-c.webp", bg: "#330000" },
    { name: "Blender", icon: "assets/tools/blender.webp", hover: "assets/tools/blender-c.webp" },
    { name: "DaVinci Resolve", icon: "assets/tools/davinci.webp", hover: "assets/tools/davinci-c.webp" },
  ],
  otherSkills: ["AI tools: ChatGPT, Claude", "TikTok / Instagram / Threads / YouTube", "Microsoft Word / PowerPoint"],
  languages: ["Malay", "English"],

  experience: [
    {
      company: "Freelance Motion Designer",
      role: "Self-employed",
      place: "Remote",
      start: ["January", "2026"],
      end: ["Present", ""],
      logo: "", // tiada logo: papar "S.J"
      points: [
        "Produce SaaS launch videos, motion ads and product explainers for founders and startups in Malaysia and abroad.",
        "Delivered videos for OpenKom, Revois, DecoyPhrase, StudyLah, Simplifi and Subs Compiler.",
        "Built an AI-assisted production workflow that shortens turnaround and keeps pricing suited to early-stage companies.",
        "Run the full client process: brief, script, storyboard, animation, revisions and delivery.",
        "Grow the brand through daily portfolio posts on Threads, Instagram and TikTok.",
      ],
    },
    {
      company: "Fresco Cocoa Supply PLT",
      role: "Graphic Designer / Content Creator",
      place: "Pudu, Kuala Lumpur",
      start: ["September", "2025"],
      end: ["December", "2025"],
      logo: "assets/logos/fresco.webp",
      points: [
        "Produced daily graphics and short-form videos for TikTok, Facebook, Instagram and YouTube to strengthen brand visibility.",
        "Filmed and edited product training videos for street-food machines (waffle, kayaball, sostel, popcorn and ice cream).",
        "Managed social media: content planning, posting, community engagement and first-line customer inquiries before handing leads to sales.",
        "Designed posters, flyers, booth visuals and the company's product catalogue for campaigns and events.",
      ],
    },
    {
      company: "Menara Media Dot My PLT",
      role: "Graphic Designer",
      place: "Semenyih, Selangor",
      start: ["November", "2023"],
      end: ["August", "2025"],
      logo: "assets/logos/menara.webp",
      points: [
        "Designed informative videos, event posters and social media posts.",
        "Created and edited daily video content for social platforms with on-brand storytelling that improved engagement.",
        "Kept up with design trends and tools, and proposed new creative concepts and techniques.",
      ],
    },
    {
      company: "Yayasan Dakwah Islamiah Malaysia (YADIM)",
      role: "Media Department Intern",
      place: "Putrajaya",
      start: ["January", "2023"],
      end: ["March", "2023"],
      logo: "assets/logos/yadim.webp",
      points: [
        "Updated news on the YADIM website and social media daily.",
        "Produced infographic e-posters for social media.",
        "Assisted with weekly broadcasts of YADIM programmes.",
      ],
    },
  ],

  education: [
    {
      title: "Bachelor of Usuluddin with Multimedia (Hons)",
      school: "Selangor Islamic University",
      years: "2019 – 2023",
      note: "CGPA 3.73",
    },
    {
      title: "Foundation in Islamic Studies",
      school: "Selangor Islamic University",
      years: "2018 – 2019",
      note: "CGPA 3.92",
    },
  ],

  contact: {
    email: "muhdsyabil391@gmail.com",
    phone: "+60 18-353 8078",
    socials: "https://beacons.ai/syabilmotion",
  },
};
