/* =========================================================
   EDIT FAIL INI SAHAJA untuk tukar semua kandungan website.
   (Edit only this file to change the website content.)
   ========================================================= */
const PORTFOLIO = {
  name: "Syabil", // tukar kepada nama penuh anda
  role: "Motion Designer & Video Editor",
  location: "Kuala Lumpur, Malaysia",
  tagline:
    "I create motion graphics and videos that help brands tell clear, memorable stories.",
  // Letak gambar anda dalam folder assets/ dan tukar nama fail di sini.
  // Kosongkan ("") untuk guna huruf awal nama.
  photo: "",
  // Letak resume PDF dalam folder assets/ (cth: assets/resume.pdf).
  resume: "assets/resume.pdf",
  available: true, // tunjuk lencana "Open to work"

  about: [
    "Hi! I'm a motion designer with a passion for turning ideas into engaging visual content. I enjoy working across animation, video editing and graphic design.",
    "I'm currently looking for a full-time role where I can contribute to a creative team, keep learning and deliver work that makes an impact.",
  ],

  stats: [
    { value: "3+", label: "Years experience" },
    { value: "40+", label: "Projects completed" },
    { value: "15+", label: "Happy clients" },
  ],

  skills: [
    { group: "Motion & Video", items: ["After Effects", "Premiere Pro", "DaVinci Resolve", "Cinema 4D"] },
    { group: "Design", items: ["Illustrator", "Photoshop", "Figma", "Typography"] },
    { group: "Soft Skills", items: ["Communication", "Teamwork", "Time Management", "Problem Solving"] },
  ],

  experience: [
    {
      title: "Motion Designer",
      company: "Company Name Sdn Bhd",
      period: "2024 — Present",
      points: [
        "Produced 30+ animated social media videos per month for brand campaigns.",
        "Collaborated with the marketing team to plan storyboards and visual concepts.",
      ],
    },
    {
      title: "Freelance Video Editor",
      company: "Self-employed",
      period: "2022 — 2024",
      points: [
        "Edited promotional videos, event highlights and YouTube content for clients.",
        "Managed projects end-to-end from brief to final delivery.",
      ],
    },
  ],

  projects: [
    {
      title: "Brand Launch Animation",
      category: "Motion Graphics",
      description: "A 30-second animated explainer for a product launch campaign.",
      image: "", // cth: "assets/project1.jpg"
      link: "#", // link ke YouTube / Behance / Google Drive
      tags: ["After Effects", "Illustrator"],
    },
    {
      title: "Event Highlight Video",
      category: "Video Editing",
      description: "Cinematic highlight reel for a corporate annual dinner.",
      image: "",
      link: "#",
      tags: ["Premiere Pro", "Color Grading"],
    },
    {
      title: "Social Media Series",
      category: "Content",
      description: "A series of short-form reels that grew engagement by 120%.",
      image: "",
      link: "#",
      tags: ["Reels", "Motion"],
    },
  ],

  education: [
    {
      title: "Diploma in Multimedia Design",
      place: "University / College Name",
      period: "2019 — 2022",
    },
  ],

  contact: {
    email: "youremail@example.com",
    phone: "+60 12-345 6789",
    linkedin: "https://www.linkedin.com/in/your-profile",
    github: "https://github.com/syabilmotion",
    behance: "", // kosongkan jika tiada
    instagram: "",
  },
};
