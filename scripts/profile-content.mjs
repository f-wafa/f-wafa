/* Hand-written copy and configuration for the generated GitHub profile.
   scripts/build-profile.mjs draws both READMEs and the SVG badges from this file plus profile-data.json.
   English is the primary locale (README.md); Indonesian is the secondary locale (README.id.md).
   Keep the voice short, first person, and a little playful. The website is the source of the wording. */

const GITHUB = "https://github.com/f-wafa";
const MAIL = "mailto:faizsyaifulwafa@gmail.com";
const COFFEE = "https://buymeacoffee.com/izzpaiizzz";
const LINKEDIN = "https://www.linkedin.com/in/faiz-syaiful-wafa";

const SOCIALS = [
  { key: "coffee", label: "Buy Me A Coffee", href: COFFEE, icon: "coffee", accent: "#ffdd00", accentDark: "#ffdd00" },
  { key: "linkedin", label: "LinkedIn", href: LINKEDIN, icon: "linkedin", accent: "#0a66c2", accentDark: "#4aa3ff" },
  { key: "gmail", label: "Gmail", href: MAIL, icon: "mail", accent: "#ea4335", accentDark: "#ff7b6e" },
  { key: "instagram", label: "Instagram", href: "https://instagram.com/izzpaiizzz", icon: "instagram", accent: "#e4405f", accentDark: "#ff7a9a" },
  { key: "tiktok", label: "TikTok", href: "https://tiktok.com/@izzpaiizzz", icon: "tiktok", accent: "#111111", accentDark: "#f2efe8" },
  { key: "youtube", label: "YouTube", href: "https://youtube.com/@izzpaiiiizzzz", icon: "youtube", accent: "#ff0000", accentDark: "#ff5a5a" },
];

const TECH_GROUPS = [
  {
    key: "frontend",
    title: "🌐 Languages & Frontend",
    items: [
      { key: "javascript", label: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", color: "#f7df1e" },
      { key: "typescript", label: "TypeScript", href: "https://www.typescriptlang.org/", color: "#3178c6" },
      { key: "react", label: "React", href: "https://react.dev/", color: "#61dafb" },
      { key: "nextjs", label: "Next.js", href: "https://nextjs.org/", color: "#000000" },
      { key: "tailwind", label: "Tailwind CSS", href: "https://tailwindcss.com/", color: "#38b2ac" },
      { key: "html", label: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML", color: "#e34f26" },
      { key: "css", label: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS", color: "#1572b6" },
      { key: "markdown", label: "Markdown", href: "https://www.markdownguide.org/", color: "#000000" },
    ],
  },
  {
    key: "backend",
    title: "⚙️ Backend, Database & Tools",
    items: [
      { key: "node", label: "Node.js", href: "https://nodejs.org/", color: "#339933" },
      { key: "mongodb", label: "MongoDB", href: "https://www.mongodb.com/", color: "#4ea94b" },
      { key: "git", label: "Git", href: "https://git-scm.com/", color: "#f05032" },
      { key: "github", label: "GitHub", href: "https://github.com/", color: "#181717" },
      { key: "npm", label: "npm", href: "https://www.npmjs.com/", color: "#cb3837" },
    ],
  },
  {
    key: "design",
    title: "🎨 Design & Hosting",
    items: [
      { key: "figma", label: "Figma", href: "https://www.figma.com/", color: "#f24e1e" },
      { key: "canva", label: "Canva", href: "https://www.canva.com/", color: "#00c4cc" },
      { key: "vercel", label: "Vercel", href: "https://vercel.com/", color: "#000000" },
      { key: "pages", label: "GitHub Pages", href: "https://pages.github.com/", color: "#222222" },
    ],
  },
];

const OWN = [
  { name: "portfolio", href: `${GITHUB}/portfolio` },
  { name: "impress-my-teacher", href: `${GITHUB}/impress-my-teacher` },
  { name: "code-to-snippet", href: `${GITHUB}/code-to-snippet` },
];

export const content = {
  login: "f-wafa",
  github: GITHUB,
  site: "https://f-wafa.vercel.app",

  hero: {
    title: "Hi there! 👋 I'm Faiz",
    tagline: "Fullstack Developer in training & Tech Enthusiast",
  },

  socials: SOCIALS,
  techGroups: TECH_GROUPS,
  own: OWN,

  /* Other people's repositories that took a pull request from @f-wafa.
     Empty today, but the generator already knows how to render the table. */
  upstream: [],

  /* Light and dark URLs for the same card. build-profile.mjs wraps each pair in <picture>,
     so GitHub picks the palette that matches the reader's theme. Colours mirror PALETTE. */
  stats: {
    card: {
      light: "https://github-readme-stats.shion.dev/api?username=f-wafa&hide_border=true&include_all_commits=true&count_private=true&show_icons=true&rank_icon=github&bg_color=fdfbf6&title_color=bc3d18&text_color=171512&icon_color=bc3d18",
      dark: "https://github-readme-stats.shion.dev/api?username=f-wafa&hide_border=true&include_all_commits=true&count_private=true&show_icons=true&rank_icon=github&bg_color=141412&title_color=ff7a52&text_color=f2efe8&icon_color=ff7a52",
    },
    languages: {
      light: "https://github-readme-stats.vercel.app/api/top-langs/?username=f-wafa&layout=compact&hide_border=true&langs_count=6&bg_color=fdfbf6&title_color=bc3d18&text_color=171512",
      dark: "https://github-readme-stats.vercel.app/api/top-langs/?username=f-wafa&layout=compact&hide_border=true&langs_count=6&bg_color=141412&title_color=ff7a52&text_color=f2efe8",
    },
    streak: {
      light: "https://github-readme-streak-stats.herokuapp.com/?user=f-wafa&hide_border=true&background=fdfbf6&border=d4cec0&stroke=d4cec0&ring=bc3d18&fire=bc3d18&currStreakNum=171512&sideNums=171512&currStreakLabel=bc3d18&sideLabels=6b675e&dates=6b675e",
      dark: "https://github-readme-streak-stats.herokuapp.com/?user=f-wafa&hide_border=true&background=141412&border=35322c&stroke=35322c&ring=ff7a52&fire=ff7a52&currStreakNum=f2efe8&sideNums=f2efe8&currStreakLabel=ff7a52&sideLabels=a9a49a&dates=a9a49a",
    },
  },

  locales: {
    en: {
      dir: "en",
      readme: "README.md",
      switchTo: "README.id.md",
      lang: "English",
      switcher: '<p><b>English</b> · <a href="README.id.md">Bahasa Indonesia</a></p>',
      aboutLead: "Learning *out loud*.",
      nowLabel: "Now",
      nowText: "Building small web tools after class.",
      aboutBody: [
        "I build web things by *feel*. A 15-year-old fullstack developer in training. Instinct starts the draft; DevTools and a clean console finish it.",
        "Most of what I know came from repetition: build, break, fix, understand. School covers networking, so web development happens after class. I keep the repositories public so the progress is easy to check.",
      ],
      techIntro: "The *kit* behind the work.",
      reposHeading: "## 🛠️ Small tools, *real* repositories.",
      reposIntro: "School takes most of my week, so I keep projects small enough to finish.",
      table: { repo: "Repository", what: "What it is", stars: "Stars", forks: "Forks", merged: "Merged PRs" },
      repoDesc: {
        portfolio: "The site you are reading: design, content, and the WebGL hero in one repository.",
        "impress-my-teacher": "Nothing, just HTML that Cisco Packet Tracer support.",
        "code-to-snippet": "A browser tool that turns plain code into ready-to-use VS Code snippets.",
      },
      upstreamHeading: "Merged into other people's projects",
      upstreamDesc: {},
      statsLead: "The *trail* so far.",
      streakLead: "Consistency over intensity.",
    },

    id: {
      dir: "id",
      readme: "README.id.md",
      switchTo: "README.md",
      lang: "Bahasa Indonesia",
      switcher: '<p><a href="README.md">English</a> · <b>Bahasa Indonesia</b></p>',
      aboutLead: "Belajar *dengan terbuka*.",
      nowLabel: "Sekarang",
      nowText: "Membangun small web tools setelah kelas.",
      aboutBody: [
        "Saya membangun hal-hal web dengan *rasa*. Fullstack developer 15 tahun yang masih belajar. Insting memulai draft; DevTools dan console yang bersih merapikannya.",
        "Sebagian besar yang saya tahu datang dari repetisi: bangun, rusak, perbaiki, pahami. Sekolah membahas jaringan, jadi web development terjadi setelah kelas. Repositori saya biarkan publik supaya progresnya mudah dicek.",
      ],
      techIntro: "*Alat* di balik karya ini.",
      reposHeading: "## 🛠️ Tool kecil, repositori yang *nyata*.",
      reposIntro: "Sekolah menyita sebagian besar waktu saya, jadi proyeknya saya jaga tetap kecil supaya selesai.",
      table: { repo: "Repositori", what: "Isinya", stars: "Bintang", forks: "Fork", merged: "PR di-merge" },
      repoDesc: {
        portfolio: "Situs yang sedang Anda baca: desain, konten, dan hero WebGL dalam satu repositori.",
        "impress-my-teacher": "Tidak ada apa-apa, cuma HTML yang mendukung Cisco Packet Tracer.",
        "code-to-snippet": "Tool browser yang mengubah kode biasa menjadi snippet VS Code siap pakai.",
      },
      upstreamHeading: "Di-merge ke proyek orang lain",
      upstreamDesc: {},
      statsLead: "*Jejak* sejauh ini.",
      streakLead: "Konsistensi di atas intensitas.",
    },
  },
};

export default content;
