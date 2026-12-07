/* =========================================================
   MAKLUMAT PERIBADI — edit fail ini untuk tukar teks website.
   Senarai projek/kerja ada dalam works.js
   ========================================================= */
const PROFILE = {
  firstName: "Syabil",
  lastName: "Jihad",
  fullName: "Muhammad Syabil Jihad",
  initials: "S.J",
  title: "Graphic Designer / Content Creator",

  heroPhoto: "assets/hero.webp",
  profilePhoto: "assets/profile.webp",
  // Letak CV dalam assets/ (cth: "assets/resume.pdf") untuk tunjuk butang Download CV.
  resume: "",

  about:
    "I am currently working as a Graphic Designer/Content Creator at Fresco Cocoa Supply PLT, where I design and develop high-quality visual content, including informative videos, event posters, and social media posts. I create and edit daily video content for social media platforms, enhancing engagement with visually appealing and on-brand storytelling.",

  // Ikon outline (biasa) dan berwarna (bila hover)
  tools: [
    { name: "Photoshop", icon: "assets/tools/ps.webp", hover: "assets/tools/ps-c.webp" },
    { name: "Illustrator", icon: "assets/tools/ai.webp", hover: "assets/tools/ai-c.webp" },
    { name: "Premiere Pro", icon: "assets/tools/pr.webp", hover: "assets/tools/pr-c.webp" },
    { name: "After Effects", icon: "assets/tools/ae.webp", hover: "assets/tools/ae-c.webp" },
    { name: "Blender", icon: "assets/tools/blender.webp", hover: "assets/tools/blender-c.webp" },
    { name: "DaVinci Resolve", icon: "assets/tools/davinci.webp", hover: "assets/tools/davinci-c.webp" },
  ],

  experience: [
    {
      company: "Fresco Cocoa Supply PLT",
      role: "Graphic Designer (Sales & Marketing Department)",
      start: ["September", "2025"],
      end: ["Present", ""],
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
      start: ["November", "2023"],
      end: ["August", "2025"],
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
      start: ["January", "2023"],
      end: ["March", "2023"],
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
    socials: "https://linktr.ee/muhdsyabil391",
  },
};
