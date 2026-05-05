export const projectFilters = [
  { id: "all", label: "All" },
  { id: "personal", label: "Personal" },
  { id: "bootcamp", label: "Bootcamp Lumoshive Academy FE Batch 3" },
  { id: "gaotek", label: "Web Developer at Gaotek.inc - Internship" },
  { id: "qa", label: "Software QA at Vodjo Teknologi Indonesia - Internship" }
];

export const projects = [
  {
    title: "Rulif Taskify Movie",
    category: "personal",
    description:
      "Aplikasi pencarian film berbasis Next.js dengan TMDB API, SSG, streaming via Vidsrc, dan animasi Framer Motion.",
    tags: ["Next.js", "Node.js", "Firebase", "Tailwind", "Framer Motion"],
    links: [
      { label: "GitHub", href: "https://github.com/rulifcode/ruliftaskify-movie" },
      { label: "Live Demo", href: "https://ruliftaskify-movie.vercel.app/" }
    ]
  },
  {
    title: "Perpustakaan Online",
    category: "personal",
    description:
      "Sistem manajemen perpustakaan digital berbasis Native PHP & MySQLi dengan fitur peminjaman, manajemen anggota, dan laporan.",
    tags: ["PHP", "MySQLi", "HTML", "CSS"],
    links: [{ label: "GitHub", href: "https://github.com/rulifcode/Perpustakaan_Online-Native_PHP_Mysqli" }]
  },
  {
    title: "React E-Commerce Firebase",
    category: "personal",
    description: "Platform e-commerce modern dengan autentikasi Firebase, manajemen produk real-time, dan UI yang responsif.",
    tags: ["React", "Firebase", "CSS"],
    links: [{ label: "GitHub", href: "https://github.com/rulifcode/react-ecommerce-firebase" }]
  },
  {
    title: "E-Commerce App (Tim Ubuntu)",
    category: "bootcamp",
    description:
      "Final project bootcamp Lumoshive batch III berupa fullstack e-commerce dengan autentikasi, keranjang belanja, dan checkout.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/lumoshive-final-project-batch-III/Frontend-project-app-ecommerce-frontend-tim-Ubuntu"
      },
      { label: "Live Demo", href: "https://frontend-project-app-ecommerce-fron.vercel.app/" }
    ]
  },
  {
    title: "Furniture Landing Page",
    category: "bootcamp",
    description: "Landing page modern untuk brand furniture dengan animasi smooth dan layout fully responsive.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    links: [
      { label: "GitHub", href: "https://github.com/rulifcode/furniture-react-landing-page" },
      { label: "Live Demo", href: "https://furniture-react-landing-page-rulif.vercel.app/" }
    ]
  },
  {
    title: "Food Recipe App",
    category: "bootcamp",
    description: "Aplikasi resep makanan terintegrasi API eksternal dengan fitur pencarian dan filter kategori.",
    tags: ["React", "CSS", "REST API"],
    links: [
      { label: "GitHub", href: "https://github.com/rulifcode/mp-food-recipe-api" },
      { label: "Live Demo", href: "https://mp-food-recipe-api.vercel.app/" }
    ]
  },
  {
    title: "Gaotek Inc - Web WordPress",
    category: "gaotek",
    description:
      "Pengembangan dan pemeliharaan website Gaotek Indonesia: update tema, SEO, WooCommerce, dan slicing UI dari Figma.",
    tags: ["WordPress", "WooCommerce", "PHP", "SEO", "Figma"],
    links: [{ label: "Live Demo", href: "https://id.gaotek.com/" }]
  },
  {
    title: "Ngafal Ngefeel",
    category: "qa",
    description:
      "QA untuk aplikasi belajar mobile iOS & Android melalui pengujian fungsional, API, dan otomasi dengan Cypress, Playwright & Postman.",
    tags: ["Cypress", "Playwright", "Postman", "Agile"],
    links: [{ label: "Live Demo", href: "https://play.google.com/store/apps/details?id=com.nn.ngafalngefeel" }]
  },
  {
    title: "Gana Konsultan Indonesia",
    category: "qa",
    description: "QA untuk website korporat WordPress melalui pengujian fungsional, test case, bug report, dan sprint Agile.",
    tags: ["WordPress", "Postman", "Agile", "Manual Testing"],
    links: [{ label: "Live Demo", href: "https://ganakonsultan.com/" }]
  },
  {
    title: "PT. Polytama Propindo",
    category: "qa",
    description: "QA untuk enterprise CMS petrokimia melalui test case, pengujian fungsional, dan pelaporan temuan.",
    tags: ["CMS", "Postman", "Manual Testing", "Agile"],
    links: [{ label: "Live Demo", href: "https://crm.masplene.com/dashboard" }]
  },
  {
    title: "TMS Daihatsu",
    category: "qa",
    description: "QA untuk website WordPress melalui pengujian fungsional, laporan bug detail, dan kolaborasi dengan tim dev.",
    tags: ["WordPress", "Manual Testing", "Bug Report", "Agile"],
    links: [{ label: "Live Demo", href: "https://www.tmsdaihatsu.co.id/" }]
  }
];

export const categoryLabels = {
  personal: "Personal",
  bootcamp: "Bootcamp",
  gaotek: "Gaotek",
  qa: "Vodjo Teknologi Indonesia"
};
