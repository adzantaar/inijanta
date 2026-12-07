/* ─────────────────────────────────────────────────────────────────────────────
   SITE CONTENT — the single place to edit everything on the portfolio.
   • Images live in /public/assets/…  → reference them as "assets/…" (no leading slash)
   • Any value that is `null` / "" falls back to an elegant placeholder.
   • To ADD a certificate: drop the image in public/assets/certificates/ and add
     one object to `certificates` below (or use the in-browser "Edit content" dock,
     then press Export and paste the result here).
   ───────────────────────────────────────────────────────────────────────────── */

export const site = {
  /* Set to false before publishing to hide the "Edit content" dock for visitors. */
  features: { contentManager: false },

  meta: {
    title: 'Adzanta Anandapa Rusata — Student & Beginner Web Developer',
    description:
      'Personal portfolio of Adzanta Anandapa Rusata, a student at IDN Boarding School exploring technology, building digital experiences, and continuously learning web development.',
  },

  person: {
    fullName: 'Adzanta Anandapa Rusata',
    /* The hero shows the name in three stacked lines. */
    nameLines: ['Adzanta', 'Anandapa', 'Rusata'],
    monogram: 'AAR',
    greeting: "Hello, I'm",
    roles: ['Student', 'Technology Enthusiast', 'Beginner Web Developer'],
    intro:
      'Exploring technology, building digital experiences, and continuously learning to create something meaningful.',
    facts: [
      { icon: 'school', text: 'Student at IDN Boarding School' },
      { icon: 'pin', text: 'Based in Indonesia' },
      { icon: 'code', text: 'Interested in Technology & Web Development' },
    ],
    floatingCard: { title: 'IDN Boarding School', subtitle: 'Pamijahan, Bogor' },
    /* `cutout: true` = transparent-background PNG/WebP (shown popping out of the frame).
       Set to false when you swap in a normal rectangular photo. */
    heroPhoto: { src: 'assets/profile/hero.webp', width: 960, height: 1200, cutout: true, alt: 'Portrait of Adzanta Anandapa Rusata' },
    aboutPhoto: { src: 'assets/profile/about.webp', width: 900, height: 1008, cutout: true, alt: 'Adzanta Anandapa Rusata, second portrait' },
  },

  about: {
    kicker: 'About Me',
    titleTop: 'Beyond',
    titleBottom: 'The Screen.',
    paragraphs: [
      "Hi! I'm a student at IDN Boarding School who is interested in technology and web development.",
      'I enjoy exploring technology, trying new things, and learning how to turn ideas into something useful.',
      "I'm still learning and developing my abilities, but I believe every project and experience is an opportunity to grow.",
    ],
    traits: [
      'Curious about technology.',
      'Enjoy trying new things.',
      'Interested in building websites and digital projects.',
      'Always willing to learn and explore.',
      'Believe in continuous improvement.',
    ],
  },

  /* ── Certificates ───────────────────────────────────────────────────────────
     Fields: id · title · issuer · date · field (optional) · result (optional)
             category (used for filter chips) · image · thumb (optional) · width/height (optional)
  */
  certificatesIntro: {
    kicker: 'Certificates',
    title: 'Certificates & Achievements',
    text: 'Olympiads, competitions and courses I have taken part in — each one a small step in learning something new.',
  },
  certificates: [
    {
      id: 'python-dasar', title: 'Python Dasar', issuer: 'Skilvul', date: '17 November 2026',
      field: 'Certificate of Completion', result: 'Course completed', category: 'Course',
      image: 'assets/certificates/python-dasar.webp', thumb: 'assets/certificates/python-dasar-thumb.webp',
    },
    {
      id: 'osi-sp-2026', title: 'Olimpiade Siswa Indonesia Sumpah Pemuda (OSI-SP) 2026', issuer: 'Lembaga Prestige · OlimpiadeKu', date: '22 November 2026',
      field: 'Bahasa Inggris · SMP/MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/osi-sp-2026.webp', thumb: 'assets/certificates/osi-sp-2026-thumb.webp',
    },
    {
      id: 'iysmo-2026', title: 'Indonesia Youth Science Medical Olympiad (IYSMO) 2026', issuer: 'Penyelenggara Olimpiade Nasional (PON)', date: '6 September 2026',
      field: 'Pendidikan Agama Islam · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/iysmo-2026.webp', thumb: 'assets/certificates/iysmo-2026-thumb.webp',
    },
    {
      id: 'cpp-dasar', title: 'C++ Dasar', issuer: 'Skilvul', date: '20 May 2026',
      field: 'Certificate of Completion', result: 'Course completed', category: 'Course',
      image: 'assets/certificates/cpp-dasar.webp', thumb: 'assets/certificates/cpp-dasar-thumb.webp',
    },
    {
      id: 'ospenas-2026', title: 'Olimpiade Sains Hari Pendidikan Nasional (OSPENAS) 2026', issuer: 'Puskantara', date: '10 May 2026',
      field: 'Pendidikan Agama Islam · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/ospenas-2026.webp', thumb: 'assets/certificates/ospenas-2026-thumb.webp',
    },
    {
      id: 'rnso-2026', title: 'Ramadhan National Science Olympiad (RNSO) 2026', issuer: 'Yayasan Prestasi Nasional (YASPRESNAS)', date: '1 March 2026',
      field: 'Informatika · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/rnso-2026.webp', thumb: 'assets/certificates/rnso-2026-thumb.webp',
    },
    {
      id: 'osn-o-2026', title: 'Olimpiade Sains Nasional-Online (OSN-O) 2026', issuer: 'Lembaga Olimpiade Nasional', date: '8 February 2026',
      field: 'Informatika · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/osn-o-2026.webp', thumb: 'assets/certificates/osn-o-2026-thumb.webp',
    },
    {
      id: 'osm-2025', title: 'Olimpiade Sains dan Matematika (OSM) 2025', issuer: 'Yayasan Prestasi Nasional (YASPRESNAS)', date: '30 November 2025',
      field: 'Informatika · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/osm-2025.webp', thumb: 'assets/certificates/osm-2025-thumb.webp',
    },
    {
      id: 'inscom-2025', title: 'Indonesian Science Competition (INSCOM) 2025', issuer: 'Sentral Olimpiade', date: '21 September 2025',
      field: 'Informatika · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/inscom-2025.webp', thumb: 'assets/certificates/inscom-2025-thumb.webp',
    },
    {
      id: 'eduolympiad-2025', title: 'Educations Olympiad (EDUOLYMPIAD) 2025', issuer: 'Lembaga Olimpiade Nasional', date: '14 September 2025',
      field: 'Informatika · SMP dan MTs', result: 'Peserta Aktif', category: 'Olympiad',
      image: 'assets/certificates/eduolympiad-2025.webp', thumb: 'assets/certificates/eduolympiad-2025-thumb.webp',
    },
    {
      id: 'osnb-2025', title: 'Olimpiade Sains Nasional dan Bahasa (OSNB) 2025', issuer: 'Muda Sains Nasional', date: '31 August 2025',
      field: 'Informatika · SMP dan MTs', result: 'Peraih Medali Perunggu · Predikat B+', category: 'Olympiad',
      image: 'assets/certificates/osnb-2025.webp', thumb: 'assets/certificates/osnb-2025-thumb.webp',
    },
  ],

  /* ── Things I've Explored ───────────────────────────────────────────────────
     `icon` keys available: html, css, javascript, react, supabase, vercel, figma.
     Any other key shows a neutral sparkle icon. Just add/remove/reorder lines. */
  explored: {
    kicker: 'Toolbox',
    titleTop: "Things I've",
    titleBottom: 'Explored.',
    text: 'Technologies and tools I have explored or am currently learning — not a skill meter, just a map of my curiosity.',
    closing: "Still learning, still exploring, and always curious about what's possible.",
    items: [
      { name: 'HTML', icon: 'html', caption: 'Structure of the web' },
      { name: 'CSS', icon: 'css', caption: 'Styling & layout' },
      { name: 'JavaScript', icon: 'javascript', caption: 'Interactivity' },
      { name: 'React', icon: 'react', caption: 'Component-based UI' },
      { name: 'Supabase', icon: 'supabase', caption: 'Database & auth' },
      { name: 'Vercel', icon: 'vercel', caption: 'Deploying websites' },
      { name: 'Figma', icon: 'figma', caption: 'Interface design' },
    ],
  },

  /* ── Projects ─────────────────────────────────────────────────────────────── */
  projectsIntro: { kicker: 'Projects', title: 'Selected Projects' },
  projects: [
    {
      id: 'navero', name: 'NAVERO', category: 'Web Project',
      url: 'https://navero-v2.vercel.app/',
      description: 'A digital project built as part of my journey in exploring web development and creating digital experiences.',
      thumbnail: { src: 'assets/projects/navero.webp', width: 1400, height: 712, alt: 'Screenshot of the NAVERO website' },
    },
    {
      id: 'islamique', name: 'ISLAMIQUE', category: 'Islamic Web Project',
      url: 'https://islamique.vercel.app/',
      description: 'An Islamic digital platform designed to bring useful Islamic tools and resources into one experience.',
      thumbnail: { src: 'assets/projects/islamique.webp', width: 1400, height: 712, alt: 'Screenshot of the ISLAMIQUE website' },
    },
  ],
  projectsClosing: 'Every project is part of my journey to learn, experiment, and create something better.',

  /* ── Contact ──────────────────────────────────────────────────────────────── */
  contact: {
    kicker: 'Contact',
    headline: ["LET'S BUILD", 'SOMETHING GREAT', 'TOGETHER.'],
    text: 'Always open to learning, exploring new ideas, and creating meaningful digital experiences.',
    /* icon keys: mail, github, linkedin, whatsapp */
    links: [
      { id: 'email', label: 'Email', icon: 'mail', value: 'adzanta.ar13@gmail.com', href: 'mailto:adzanta.ar13@gmail.com', copy: true },
      { id: 'github', label: 'GitHub', icon: 'github', value: 'github.com/adzantaar', href: 'https://github.com/adzantaar' },
      { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', value: 'in/adzanta-anandapa-rusata', href: 'https://www.linkedin.com/in/adzanta-anandapa-rusata-99196b392/' },
      { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp', value: '+62 877 9199 2360', href: 'https://wa.me/6287791992360' },
    ],
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],

  footer: { tagline: 'Designed with curiosity. Built with passion.' },
}
