/* =========================================================
   MAKLUMAT PERIBADI — edit fail ini untuk tukar teks website.
   Senarai projek/kerja ada dalam works.js
   ========================================================= */
const PROFILE = {
  firstName: "Syabil",
  lastName: "Jihad",
  fullName: "Muhammad Syabil Jihad",
  initials: "S.J",
  roles: ["Graphic Designer", "Video Editor", "Motion Designer", "3D Artist"],
  location: "Malaysia",
  timezone: "Asia/Kuala_Lumpur",
  available: true, // tunjuk "Available for work"

  heroPhoto: "assets/hero.webp",
  profilePhoto: "assets/profile.webp",
  // Letak CV dalam assets/ (cth: "assets/resume.pdf") untuk tunjuk butang Download CV.
  resume: "",

  intro:
    "Graphic designer & content creator crafting scroll-stopping videos, motion graphics and brand visuals.",
  about: [
    "I am currently working as a Graphic Designer/Content Creator at Fresco Cocoa Supply PLT, where I design and develop high-quality visual content, including informative videos, event posters, and social media posts.",
    "I create and edit daily video content for social media platforms, enhancing engagement with visually appealing and on-brand storytelling.",
  ],

  tools: [
    { short: "Ps", name: "Photoshop", color: "#31a8ff" },
    { short: "Ai", name: "Illustrator", color: "#ff9a00" },
    { short: "Pr", name: "Premiere Pro", color: "#9999ff" },
    { short: "Ae", name: "After Effects", color: "#9999ff" },
    { short: "Bl", name: "Blender", color: "#f5792a" },
    { short: "Dv", name: "DaVinci Resolve", color: "#e0c341" },
  ],

  services: ["Video Editing", "Motion Graphics", "VFX / Compositing", "3D", "Brand Identity", "Social Media Design"],

  experience: [
    {
      company: "Fresco Cocoa Supply PLT",
      role: "Graphic Designer (Sales & Marketing Department)",
      start: "Sep 2025",
      end: "Present",
      logo: "assets/logos/fresco.webp",
      points: [
        "Produced daily multimedia content (graphics & short-form videos) for TikTok, Facebook, Instagram and YouTube to strengthen brand visibility and audience engagement.",
        "Filmed and edited product training videos for street-food machines (e.g., waffle, kayaball, sostel, popcorn & ice cream machines) for promotional and educational use.",
        "Managed the company’s social media platforms, including content planning, posting, community engagement and initial customer inquiries before directing leads to the sales team.",
        "Designed marketing materials such as posters, flyers, booth visuals and the company’s product catalogue for campaigns, events and brand promotions.",
      ],
    },
    {
      company: "Menara Media Dot My PLT",
      role: "Young Executive Content Creative",
      start: "Nov 2023",
      end: "Aug 2025",
      logo: "assets/logos/menara.webp",
      points: [
        "Design and develop high-quality visual content such as informative videos, event posters, social media posts.",
        "Create and edit daily video content for social media platforms, enhancing engagement through visually appealing, on-brand storytelling.",
        "Stay up-to-date with the latest trends and technologies in graphic design, and suggest new creative concepts and techniques.",
      ],
    },
    {
      company: "YADIM (Yayasan Dakwah Islamiah Malaysia)",
      role: "Internship in Media Department",
      start: "Jan 2023",
      end: "Mar 2023",
      logo: "assets/logos/yadim.webp",
      points: [
        "Update news on YADIM website and social media daily.",
        "Produce infographic e-posters for social media.",
        "Help with broadcasting YADIM programs weekly.",
      ],
    },
  ],

  contact: {
    email: "muhdsyabil391@gmail.com",
    phone: "+60183538078",
    whatsapp: "60183538078", // nombor tanpa + untuk link WhatsApp
    socials: [{ label: "Linktree", url: "https://linktr.ee/muhdsyabil391" }],
  },
};
