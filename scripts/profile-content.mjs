/* Copy and configuration for the generated profile. English is the primary locale,
   Indonesian the secondary one; the wording follows the site at f-wafa.vercel.app. */

const GITHUB = "https://github.com/f-wafa";
const SITE = "https://f-wafa.vercel.app";
const MAIL = "mailto:faizsyaifulwafa@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/faiz-syaiful-wafa";

const SOCIALS = [
  { key: "site", label: "Portfolio", href: SITE, icon: "site", accent: "#bc3d18", accentDark: "#ff7a52" },
  { key: "linkedin", label: "LinkedIn", href: LINKEDIN, icon: "linkedin", accent: "#0a66c2", accentDark: "#4aa3ff" },
  { key: "gmail", label: "Gmail", href: MAIL, icon: "mail", accent: "#ea4335", accentDark: "#ff7b6e" },
  { key: "instagram", label: "Instagram", href: "https://instagram.com/izzpaiizzz", icon: "instagram", accent: "#e4405f", accentDark: "#ff7a9a" },
];

const TECH_STACK = [
  { key: "typescript", label: "TypeScript", href: "https://www.typescriptlang.org/", color: "#3178c6" },
  { key: "react", label: "React", href: "https://react.dev/", color: "#61dafb" },
  { key: "nextjs", label: "Next.js", href: "https://nextjs.org/", color: "#000000" },
  { key: "tailwind", label: "Tailwind CSS", href: "https://tailwindcss.com/", color: "#38b2ac" },
  { key: "node", label: "Node.js", href: "https://nodejs.org/", color: "#339933" },
  { key: "mongodb", label: "MongoDB", href: "https://www.mongodb.com/", color: "#4ea94b" },
  { key: "git", label: "Git", href: "https://git-scm.com/", color: "#f05032" },
  { key: "figma", label: "Figma", href: "https://www.figma.com/", color: "#f24e1e" },
];

const OWN = [
  { name: "portfolio", href: `${GITHUB}/portfolio` },
  { name: "code-to-snippet", href: `${GITHUB}/code-to-snippet` },
  { name: "taskvas", href: `${GITHUB}/taskvas` },
  { name: "recall", href: `${GITHUB}/recall` },
];

export const content = {
  login: "f-wafa",
  github: GITHUB,
  site: SITE,

  hero: {
    title: "Faiz Syaiful Wafa",
  },

  socials: SOCIALS,
  techStack: TECH_STACK,
  own: OWN,
  previewImage: "assets/preview/recall.webp",

  /* Other people's repositories that took a pull request from @f-wafa.
     Empty today, but the generator already knows how to render the table. */
  upstream: [],

  /* Light and dark URLs for the same card. build-profile.mjs wraps each pair in <picture>,
     so GitHub picks the palette that matches the reader's theme. Colours mirror PALETTE.
     The language and streak cards are served by the portfolio; see docs/readme-cards.md
     before changing those URLs. */
  stats: {
    card: {
      light: "https://f-wafa.vercel.app/readme/stats.svg",
      dark: "https://f-wafa.vercel.app/readme/stats.svg?theme=dark",
    },
    languages: {
      light: "https://f-wafa.vercel.app/readme/languages.svg",
      dark: "https://f-wafa.vercel.app/readme/languages.svg?theme=dark",
    },
    streak: {
      light: "https://f-wafa.vercel.app/readme/streak.svg",
      dark: "https://f-wafa.vercel.app/readme/streak.svg?theme=dark",
    },
  },

  locales: {
    en: {
      dir: "en",
      readme: "README.md",
      switchTo: "README.id.md",
      lang: "English",
      switcher: '<p><b>English</b> · <a href="README.id.md">Bahasa Indonesia</a></p>',
      tagline: "Networking at school, web after class. I build small web tools for my own everyday problems.",
      reposHeading: "## Projects",
      moreRepos: "[See {count} more repositories on GitHub →]({url})",
      table: { repo: "Project", what: "What it is", stars: "Stars", forks: "Forks", merged: "Merged PRs" },
      repoDesc: {
        portfolio: "My portfolio site: layout, writing, and a WebGL hero, all in one repository.",
        "code-to-snippet": "A browser tool that turns plain code into VS Code snippets, escaping and tab stops included.",
        taskvas: "A local task board and Figma-like canvas where AI agents write plain HTML/CSS prototypes for you to review on 127.0.0.1.",
        recall: "A static study checklist that turns exam spreadsheets, handouts, slides, and PDFs into checkable items, entirely in the browser.",
      },
      previewHeading: "## Preview",
      previewAlt: "Recall home page in Indonesian: the headline Dari tumpukan berkas ke satu checklist belajar beside a sample Biologi checklist sheet, with a Bahasa Indonesia tag in the corner.",
      previewCaption: "Recall turns exam handouts into one study checklist, entirely in the browser. It is my first Indonesian-language website.",
      aboutHeading: "## About",
      aboutBody: [
        "I'm Faiz, an SMK student in Computer Network Engineering (TKJ) in Indonesia. Most of my school week goes to networking; web development starts after class. I usually read docs, build small tools, and fix bugs until I really understand them.",
        "code-to-snippet started as a manual chore I kept repeating. Taskvas exists because I wanted a local place to review prototypes written by AI agents. The portfolio gives those tools a home. I like interfaces that feel quick and quiet, and I keep my repositories public so progress is easy to check, including the parts that are still messy. I also like cats.",
      ],
      techHeading: "## Tech Stack",
      upstreamHeading: "Merged into other people's projects",
      upstreamDesc: {},
      statsHeading: "GitHub Stats",
      statsLead: "Pulled from my public GitHub profile.",
      statsAlt: { card: "GitHub Stats", languages: "Top Languages", streak: "GitHub Streak" },
    },

    id: {
      dir: "id",
      readme: "README.id.md",
      switchTo: "README.md",
      lang: "Bahasa Indonesia",
      switcher: '<p><a href="README.md">English</a> · <b>Bahasa Indonesia</b></p>',
      tagline: "Jaringan di sekolah, web sepulang sekolah. Saya bikin alat web kecil untuk urusan saya sendiri.",
      reposHeading: "## Proyek",
      moreRepos: "[Lihat {count} repo lainnya di GitHub →]({url})",
      table: { repo: "Proyek", what: "Apa isinya", stars: "Bintang", forks: "Fork", merged: "PR digabung" },
      repoDesc: {
        portfolio: "Situs portofolio saya: tata letak, tulisan, dan pembuka WebGL, semuanya di satu repo.",
        "code-to-snippet": "Alat browser yang mengubah kode jadi snippet VS Code, lengkap dengan escaping dan tab stop.",
        taskvas: "Papan tugas dan kanvas ala Figma yang jalan di komputer sendiri. Agen AI menulis prototipe HTML/CSS polos untuk ditinjau di 127.0.0.1.",
        recall: "Checklist belajar statis yang mengubah kisi-kisi, handout, slide, dan PDF jadi butir yang bisa dicentang, sepenuhnya di peramban.",
      },
      previewHeading: "## Cuplikan",
      previewAlt: "Halaman utama Recall berbahasa Indonesia: judul Dari tumpukan berkas ke satu checklist belajar di samping contoh lembar checklist Biologi, dengan label Bahasa Indonesia di pojok.",
      previewCaption: "Recall mengubah berkas materi ujian jadi satu checklist belajar, sepenuhnya di peramban. Ini situs berbahasa Indonesia pertama saya.",
      aboutHeading: "## Tentang",
      aboutBody: [
        "Saya Faiz, siswa SMK jurusan Teknik Komputer dan Jaringan (TKJ) di Indonesia. Sebagian besar minggu sekolah habis untuk belajar jaringan; ngoding web baru mulai sepulang sekolah. Biasanya saya baca dokumentasi, bikin alat kecil, lalu membereskan bug sampai benar-benar paham.",
        "code-to-snippet berawal dari pekerjaan manual yang saya ulang terus. Taskvas ada karena saya ingin tempat lokal untuk meninjau prototipe buatan agen AI. Situs portofolio ada supaya alat-alat itu punya rumah. Saya suka antarmuka yang cepat dan tenang. Repo saya biarkan publik supaya progresnya bisa dicek siapa saja, termasuk bagian yang masih berantakan. Saya juga suka kucing.",
      ],
      techHeading: "## Teknologi",
      upstreamHeading: "Di-merge ke proyek orang lain",
      upstreamDesc: {},
      statsHeading: "Statistik GitHub",
      statsLead: "Diambil dari profil GitHub publik saya.",
      statsAlt: { card: "Statistik GitHub", languages: "Bahasa teratas", streak: "Streak GitHub" },
    },
  },
};

export default content;
