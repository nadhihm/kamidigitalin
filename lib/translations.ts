export type Language = 'id' | 'en' | 'zh';

export const translations = {
  id: {
    // Navigation
    nav_portal: "KamiGroup",
    nav_home: "Beranda",
    nav_products: "Katalog Tools",
    nav_web: "Jasa Website",
    nav_academic: "Asistensi Tugas & Riset",
    nav_photobooth: "Sewa Photobooth",
    nav_kamindustri: "Kamindustri",
    nav_testimonials: "Testimoni Klien",
    nav_faq: "FAQ",
    nav_contact: "Hubungi Kami",
    btn_consult: "Konsultasi WA",
    btn_switch_brand: "Menu Utama",

    // Portal Gateway (/)
    portal_badge: "PORTAL RESMI KAMIGROUP",
    portal_title_1: "Pilih Layanan ",
    portal_title_2: "KamiGroup",
    portal_subtitle: "Silakan masuk ke unit layanan yang Anda butuhkan: sewa photobooth event, tools digital & akademik, atau sistem kebutuhan industri.",
    portal_hint: "Klik salah satu layanan di atas untuk langsung masuk",

    portal_photo_tag: "@kamiphotoin",
    portal_photo_title: "KAMIPHOTOIN",
    portal_photo_desc: "Sewa photobooth untuk wisuda, nikahan, acara kantor, & event kampus. Kamera Sony ZVE-10, lighting studio, iPad, dan cetak foto langsung jadi.",
    portal_photo_cta: "Buka KamiPhotoin",

    portal_digi_tag: "@kamidigitalin",
    portal_digi_title: "KAMIDIGITALIN",
    portal_digi_desc: "Langganan aplikasi premium bergaransi (12 Bulan & Lifetime), jasa pembuatan website bisnis, serta bantuan tugas, olah data statistik & cek Turnitin.",
    portal_digi_cta: "Buka KamiDigitalin",

    portal_ind_tag: "Layanan Industri",
    portal_ind_title: "KAMINDUSTRI",
    portal_ind_desc: "Pembuatan dashboard monitoring produksi, sistem stok gudang & maintenance alat, integrasi sensor lapangan, serta pengolahan data teknik industri.",
    portal_ind_cta: "Buka Kamindustri",

    // Banner & Hero (KamiDigitalin)
    announcement_msg: "KamiDigitalin — Layanan Produk Digital, Website, & Asistensi Tugas Terpercaya",
    badge_official: "LAYANAN RESMI • RESPON CEPAT • BERGARANSI AKTIF",
    hero_title_1: "Akselerasi Performa Digital & ",
    hero_title_2: "Asistensi Akademik",
    hero_title_3: " Anda",
    hero_subtitle: "Satu platform serba ada: lisensi tools AI & aplikasi premium bergaransi, asistensi pengerjaan tugas & olah data ilmiah, pembuatan website profesional, serta sewa Photobooth event.",
    btn_catalog: "Jelajahi Katalog Tools",
    btn_consult_wa: "Konsultasi via WhatsApp",
    stat_clients: "Transaksi Sukses",
    stat_guarantee: "Garansi Resmi",
    stat_speed: "Proses Kilat",

    // Hero Right Card Stack
    card_header_genz: "PALING DIBURU GEN-Z & MAHASISWA",
    row1_title: "Aplikasi AI & Premium Tools",
    row1_desc: "Katalog 16+ aplikasi legal bergaransi",
    row2_title: "Asistensi Tugas & Riset Akademik",
    row2_desc: "Bantuan Tugas Kuliah, Essay, Olah Data & Turnitin",
    row3_title: "Jasa Website & Branding",
    row3_desc: "Landing Page Toko Online, Portofolio & .COM",
    row4_title: "Sewa Photobooth Event",
    row4_desc: "Kamera Sony ZVE10, iPad, Lighting & Cetak Instant",
    rating_label: "Kepuasan Sempurna 100% Klien",

    // Pillars Section
    pillars_badge: "LAYANAN KAMI",
    pillars_title: "Layanan Utama KamiDigitalin",
    pillars_desc: "Disiapkan khusus untuk membantu kerja profesional, asistensi akademik, website bisnis, dan dokumentasi event Anda.",
    pillar1_title: "Aktivasi Tools & Software Premium",
    pillar1_desc: "Nikmati akses lisensi akun resmi berbagai aplikasi kecerdasan buatan, tools desain, cloud storage, dan media hiburan tanpa hambatan teknis.",
    pillar2_title: "Asistensi Tugas & Riset Akademik",
    pillar2_desc: "Bantuan edukatif pengerjaan tugas kuliah, essay, makalah, skripsi/tesis, pelatihan olah data (SPSS, SmartPLS, SEM, Python), & Turnitin fast track.",
    pillar3_title: "Pengembangan Website & Branding",
    pillar3_desc: "Wujudkan website bisnis profesional, landing page tinggi konversi, dan profil usaha dengan desain modern, cepat dimuat, & SEO friendly.",
    pillar4_title: "Sewa Photobooth Event & Wisuda",
    pillar4_desc: "Layanan photobooth instan lengkap dengan kamera Sony ZVE-10, iPad, studio lighting, properti lucu, & printer foto L8050 6-warna.",

    // Popular Section
    popular_badge: "TOOLS PILIHAN PENGGUNA",
    popular_title: "Aplikasi Digital Paling Banyak Dicari Gen-Z",
    popular_link: "Lihat Semua Tools",
    order_wa: "Pesan Paket & Order",

    // Testimonials & FAQ & CTA
    testimonials_badge: "PENGALAMAN PENGGUNA REAL",
    testimonials_title: "Tanggapan Klien KamiDigitalin",
    faq_badge: "TANYA JAWAB",
    faq_title: "Pertanyaan Umum Seputar Layanan",
    cta_title: "Siap Memulai Transformasi Digital Bersama KamiDigitalin?",
    cta_desc: "Hubungi customer care kami via WhatsApp untuk diskusi kebutuhan lisensi tools, asistensi tugas & riset, pembuatan website, maupun sewa photobooth.",
    cta_btn: "Hubungi Customer Care WhatsApp",

    // Products Page (/produk)
    prod_badge: "KATALOG DENGAN PILIHAN 1 TAHUN & LIFETIME",
    prod_title: "Langganan Aplikasi Premium",
    prod_subtitle: "Tersedia 2 pilihan durasi langganan: Paket 12 Bulan (1 Tahun) & Lifetime dengan proses cepat dan garansi aktif.",
    prod_search: "Cari aplikasi (Google Drive, ChatGPT, Canva, Netflix...)",
    prod_cat_all: "Semua Aplikasi",
    prod_cat_ai: "AI & Analisis",
    prod_cat_prod: "Produktivitas & Cloud",
    prod_cat_design: "Desain & Media",
    prod_cat_ent: "Hiburan & Streaming",
    prod_dur_label: "Tampilan Durasi:",
    prod_dur_all: "Semua Card",
    prod_dur_12m: "12 Bulan",
    prod_dur_life: "Lifetime",
    prod_select_dur: "PILIH DURASI LANGGANAN",
    prod_order_btn: "Pesan",

    // Website Page (/website)
    web_hero_title: "Jasa Pembuatan Website & Landing Page",
    web_hero_subtitle: "Tingkatkan kredibilitas & penjualan bisnis Anda dengan website modern, cepat dimuat, SEO friendly & gratis domain .COM.",
    web_pkg_title: "Paket Pembuatan Website",

    // Academic Page (/akademik)
    aka_hero_title: "Asistensi Tugas & Riset Akademik Edukatif",
    aka_hero_subtitle: "Pendampingan edukatif pengerjaan tugas kuliah, essay, makalah, skripsi/tesis, analisis data SPSS/SmartPLS, & Turnitin No Repository.",
    aka_service_title: "Layanan Riset & Asistensi Akademik",

    // Photobooth Page (/photobooth)
    photo_hero_title: "Jasa Sewa Photobooth Event & Wisuda",
    photo_hero_subtitle: "Abadikan momen spesial wisuda, pernikahan, event kampus & ulang tahun bersama @kamiphotoin. Perlengkapan pro kamera Sony ZVE-10, lighting studio, iPad, & cetak cepat.",

    // Kamindustri Page (/kamindustri)
    ind_badge: "KAMINDUSTRI • KEBUTUHAN & SISTEM INDUSTRI",
    ind_hero_title: "Sistem Kerja & Digitalisasi Kebutuhan Industri",
    ind_hero_subtitle: "Membantu operasional pabrik, bengkel manufaktur, gudang, hingga proyek teknik lewat dashboard monitoring, pencatatan maintenance, kontrol stok, dan integrasi sensor.",
    ind_cta_primary: "Diskusi via WhatsApp",
    ind_cta_secondary: "Lihat Pilihan Paket",
    ind_services_badge: "BIDANG LAYANAN",
    ind_services_title: "Yang Bisa Kami Kerjakan",
    ind_services_desc: "Disesuaikan langsung dengan kebutuhan lapangan di pabrik, workshop, gudang, maupun proyek teknik industri Anda.",
    ind_pkg_badge: "PILIHAN PAKET",
    ind_pkg_title: "Skema Pengerjaan Sesuai Kebutuhan",
    ind_pkg_desc: "Dari tools Excel/Python sederhana sampai sistem web operasional dan integrasi sensor.",

    // Footer
    footer_rights: "Hak Cipta Dilindungi Undang-Undang.",
    footer_tagline: "KamiGroup — KamiPhotoin • KamiDigitalin • Kamindustri"
  },
  en: {
    // Navigation
    nav_portal: "KamiGroup",
    nav_home: "Home",
    nav_products: "Tools Catalog",
    nav_web: "Web Development",
    nav_academic: "Academic Support",
    nav_photobooth: "Photobooth Rental",
    nav_kamindustri: "Kamindustri",
    nav_testimonials: "Client Reviews",
    nav_faq: "FAQ",
    nav_contact: "Contact Us",
    btn_consult: "Consult WA",
    btn_switch_brand: "Main Menu",

    // Portal Gateway (/)
    portal_badge: "OFFICIAL KAMIGROUP PORTAL",
    portal_title_1: "Choose a ",
    portal_title_2: "KamiGroup Service",
    portal_subtitle: "Select the service unit you need: event photobooth rental, digital tools & academic help, or industrial operation systems.",
    portal_hint: "Click any card above to open its service page",

    portal_photo_tag: "@kamiphotoin",
    portal_photo_title: "KAMIPHOTOIN",
    portal_photo_desc: "Photobooth rental for graduations, weddings, corporate events & campus parties. Sony ZVE-10 camera, studio lighting, iPad & instant print.",
    portal_photo_cta: "Open KamiPhotoin",

    portal_digi_tag: "@kamidigitalin",
    portal_digi_title: "KAMIDIGITALIN",
    portal_digi_desc: "Guaranteed premium app subscriptions (12 Months & Lifetime), business website development, plus academic support, data analytics & Turnitin.",
    portal_digi_cta: "Open KamiDigitalin",

    portal_ind_tag: "Industrial Unit",
    portal_ind_title: "KAMINDUSTRI",
    portal_ind_desc: "Production monitoring dashboards, warehouse inventory & maintenance logs, field sensor integration, and industrial engineering data tools.",
    portal_ind_cta: "Open Kamindustri",

    // Banner & Hero
    announcement_msg: "KamiDigitalin — Digital Tools, Website & Academic Support Partner",
    badge_official: "OFFICIAL SERVICES • FAST RESPONSE • ACTIVE WARRANTY",
    hero_title_1: "Accelerate Your Digital Performance & ",
    hero_title_2: "Academic Success",
    hero_title_3: " Today",
    hero_subtitle: "All-in-one platform: guaranteed premium AI tools licenses, fast-track academic assignment support & data analysis, modern web development, and event Photobooth rentals.",
    btn_catalog: "Explore Tools Catalog",
    btn_consult_wa: "Consult via WhatsApp",
    stat_clients: "Successful Orders",
    stat_guarantee: "Official Warranty",
    stat_speed: "Fast-Track Processing",

    // Hero Right Card Stack
    card_header_genz: "TOP GEN-Z & STUDENT FAVORITES",
    row1_title: "AI Apps & Premium Tools",
    row1_desc: "Catalog of 16+ guaranteed legal apps",
    row2_title: "Academic Assignment & Research Help",
    row2_desc: "Assignment Support, Essays, Data Analysis & Turnitin",
    row3_title: "Web Development & Branding",
    row3_desc: "Online Store Landing Page, Portfolio & .COM Domain",
    row4_title: "Event Photobooth Rental",
    row4_desc: "Sony ZVE10 Camera, iPad, Studio Lighting & Instant Print",
    rating_label: "100% Client Satisfaction Rating",

    // Pillars Section
    pillars_badge: "OUR SERVICES",
    pillars_title: "KamiDigitalin Core Services",
    pillars_desc: "Built to support professional work, academic tasks, business websites, and event documentation.",
    pillar1_title: "Premium Software & Tools Activation",
    pillar1_desc: "Enjoy official licensed access to AI tools, design software, cloud storage, and entertainment apps without technical issues.",
    pillar2_title: "Academic Assignment & Research Help",
    pillar2_desc: "Educational assistance for assignments, essays, research papers, thesis, data analytics (SPSS, SmartPLS, SEM, Python), & Turnitin fast track.",
    pillar3_title: "Web Development & Branding",
    pillar3_desc: "Build professional business websites, high-converting landing pages, and corporate profiles with modern, SEO-friendly designs.",
    pillar4_title: "Event & Graduation Photobooth Rental",
    pillar4_desc: "Instant photobooth service equipped with Sony ZVE-10 camera, iPad, studio lighting, fun props, & L8050 6-color photo printer.",

    // Popular Section
    popular_badge: "MOST POPULAR TOOLS",
    popular_title: "Top Digital Apps Loved by Gen-Z",
    popular_link: "View All Tools",
    order_wa: "Select Package & Order",

    // Testimonials & FAQ & CTA
    testimonials_badge: "REAL USER EXPERIENCES",
    testimonials_title: "What Our Clients Say",
    faq_badge: "FREQUENTLY ASKED QUESTIONS",
    faq_title: "Common Questions About Services",
    cta_title: "Ready to Accelerate Your Digital Growth with KamiDigitalin?",
    cta_desc: "Contact our customer care via WhatsApp to discuss digital tool licenses, academic support, custom website development, or photobooth rental.",
    cta_btn: "Contact WhatsApp Support",

    // Products Page (/produk)
    prod_badge: "CATALOG WITH 1 YEAR & LIFETIME OPTIONS",
    prod_title: "Premium Applications Subscription",
    prod_subtitle: "2 subscription durations available: 12 Months (1 Year) & Lifetime packages with fast activation and active warranty.",
    prod_search: "Search apps (Google Drive, ChatGPT, Canva, Netflix...)",
    prod_cat_all: "All Apps",
    prod_cat_ai: "AI & Analytics",
    prod_cat_prod: "Productivity & Cloud",
    prod_cat_design: "Design & Media",
    prod_cat_ent: "Entertainment & Streaming",
    prod_dur_label: "Duration View:",
    prod_dur_all: "All Cards",
    prod_dur_12m: "12 Months",
    prod_dur_life: "Lifetime",
    prod_select_dur: "SELECT SUBSCRIPTION DURATION",
    prod_order_btn: "Order",

    // Website Page (/website)
    web_hero_title: "Website & Landing Page Development",
    web_hero_subtitle: "Boost your business credibility & sales with modern, fast-loading, SEO-friendly websites & free .COM domain.",
    web_pkg_title: "Website Development Packages",

    // Academic Page (/akademik)
    aka_hero_title: "Educational Assignment & Academic Research Support",
    aka_hero_subtitle: "Educational guidance for assignments, essays, papers, thesis, SPSS/SmartPLS data analysis, & Turnitin No Repository.",
    aka_service_title: "Academic Research & Support Services",

    // Photobooth Page (/photobooth)
    photo_hero_title: "Event & Graduation Photobooth Rental",
    photo_hero_subtitle: "Capture graduation, wedding, campus & birthday moments with @kamiphotoin. Sony ZVE-10 camera, studio lighting, iPad & fast print.",

    // Kamindustri Page (/kamindustri)
    ind_badge: "KAMINDUSTRI • INDUSTRIAL SYSTEMS & TOOLS",
    ind_hero_title: "Practical Systems for Industrial Operations",
    ind_hero_subtitle: "Supporting factories, workshops, warehouses, and engineering teams with production dashboards, maintenance tracking, stock control, and sensor integration.",
    ind_cta_primary: "Chat on WhatsApp",
    ind_cta_secondary: "View Packages",
    ind_services_badge: "CAPABILITIES",
    ind_services_title: "What We Build",
    ind_services_desc: "Tailored to real workflows on your factory floor, warehouse, or engineering project.",
    ind_pkg_badge: "PACKAGES",
    ind_pkg_title: "Choose a Setup That Fits",
    ind_pkg_desc: "From practical Excel/Python tools to full operational web dashboards and sensor monitoring.",

    // Footer
    footer_rights: "All Rights Reserved.",
    footer_tagline: "KamiGroup — KamiPhotoin • KamiDigitalin • Kamindustri"
  },
  zh: {
    // Navigation
    nav_portal: "KamiGroup",
    nav_home: "首页",
    nav_products: "工具目录",
    nav_web: "网站定制",
    nav_academic: "学术与作业辅导",
    nav_photobooth: "Photobooth 照相馆租赁",
    nav_kamindustri: "Kamindustri 工业",
    nav_testimonials: "客户评价",
    nav_faq: "常见问题",
    nav_contact: "联系我们",
    btn_consult: "WhatsApp 咨询",
    btn_switch_brand: "主菜单",

    // Portal Gateway (/)
    portal_badge: "KAMIGROUP 官方门户",
    portal_title_1: "选择 ",
    portal_title_2: "KamiGroup 服务",
    portal_subtitle: "请选择您需要的业务板块：活动 Photobooth 照相馆、数字工具与学术辅导、或现代工业系统方案。",
    portal_hint: "点击上方任意卡片进入对应服务主页",

    portal_photo_tag: "@kamiphotoin",
    portal_photo_title: "KAMIPHOTOIN",
    portal_photo_desc: "毕业典礼、婚礼、公司活动与校园派对的 Photobooth 租赁。配备索尼 ZVE-10 相机、影棚灯光、iPad 与照片即时打印。",
    portal_photo_cta: "进入 KamiPhotoin",

    portal_digi_tag: "@kamidigitalin",
    portal_digi_title: "KAMIDIGITALIN",
    portal_digi_desc: "正版高级软件订阅（12 个月及终身）、企业网站开发，以及课程作业辅导、数据分析与 Turnitin 查重服务。",
    portal_digi_cta: "进入 KamiDigitalin",

    portal_ind_tag: "工业服务部",
    portal_ind_title: "KAMINDUSTRI",
    portal_ind_desc: "生产监控看板、仓库库存与设备维保系统、现场传感器集成以及工业工程数据分析工具。",
    portal_ind_cta: "进入 Kamindustri",

    // Banner & Hero
    announcement_msg: "KamiDigitalin — 值得信赖的数字工具、网站建设与学术辅导平台",
    badge_official: "官方正品 • 极速响应 • 售后保障",
    hero_title_1: "与 KamiDigitalin 一起加速您的数字效率与",
    hero_title_2: "学术突破",
    hero_title_3: " ",
    hero_subtitle: "提供正版高级 AI 软件授权、高效学术作业与数据分析辅导、现代企业网站建设及活动 Photobooth 照相馆租赁的一站式服务平台。",
    btn_catalog: "浏览工具目录",
    btn_consult_wa: "WhatsApp 快速咨询",
    stat_clients: "成功交易",
    stat_guarantee: "正版质保",
    stat_speed: "极速服务",

    // Hero Right Card Stack
    card_header_genz: "Z世代与大学生最受青睐",
    row1_title: "AI 应用与高级工具",
    row1_desc: "16+ 正版包保修应用目录",
    row2_title: "学术作业与研究辅导",
    row2_desc: "课程作业、论文辅导、数据分析与 Turnitin",
    row3_title: "网站定制与品牌建设",
    row3_desc: "在线商城落地页、作品集与 .COM 域名",
    row4_title: "Photobooth 照相馆租赁",
    row4_desc: "索尼 ZVE10 摄像头、iPad、专业灯光与即时打印",
    rating_label: "100% 客户满分好评",

    // Pillars Section
    pillars_badge: "核心服务领域",
    pillars_title: "KamiDigitalin 核心服务",
    pillars_desc: "专为提升专业工作效率、学术成果突破、企业品牌赋能与活动精彩记录而打造。",
    pillar1_title: "高级软件与工具授权",
    pillar1_desc: "畅享官方正版 AI 工具、设计软件、云存储与流媒体的高效无忧体验。",
    pillar2_title: "学术作业与研究辅导",
    pillar2_desc: "课程作业、论文、学位论文辅导、统计数据分析培训（SPSS、SmartPLS、SEM、Python）及 Turnitin 极速查重。",
    pillar3_title: "网站开发与品牌建设",
    pillar3_desc: "打造专业企业网站、高转化率落地页及现代、加载迅速且 SEO 友好的品牌形象。",
    pillar4_title: "活动与毕业典礼 Photobooth 租赁",
    pillar4_desc: "包含索尼 ZVE-10 摄像头、iPad、演播室灯光、趣味道具及 L8050 6色照片打印机的极速 photobooth 照相馆服务。",

    // Popular Section
    popular_badge: "热门软件推荐",
    popular_title: "最受 Z世代 欢迎的数字应用",
    popular_link: "查看所有工具",
    order_wa: "选择套餐并订购",

    // Testimonials & FAQ & CTA
    testimonials_badge: "真实用户评价",
    testimonials_title: "KamiDigitalin 客户真实反馈",
    faq_badge: "常见问题解答",
    faq_title: "关于服务与流程的常见疑问",
    cta_title: "准备好与 KamiDigitalin 开启数字转型了吗？",
    cta_desc: "欢迎随时通过 WhatsApp 联系我们的客服团队，讨论软件授权、学术辅导、网站开发或 Photobooth 照相馆租赁需求。",
    cta_btn: "联系 WhatsApp 客服团队",

    // Products Page (/produk)
    prod_badge: "包含 1 年与终身订阅选项",
    prod_title: "高级软件与应用订阅",
    prod_subtitle: "提供 2 种订阅时长：12 个月（1 年）与终身套餐，极速激活，售后保障。",
    prod_search: "搜索应用 (Google Drive, ChatGPT, Canva, Netflix...)",
    prod_cat_all: "全部应用",
    prod_cat_ai: "AI 与分析",
    prod_cat_prod: "生产力与云端",
    prod_cat_design: "设计与媒体",
    prod_cat_ent: "娱乐与流媒体",
    prod_dur_label: "时长显示:",
    prod_dur_all: "卡片自由选",
    prod_dur_12m: "12 个月",
    prod_dur_life: "终身",
    prod_select_dur: "选择订阅时长",
    prod_order_btn: "订购",

    // Website Page (/website)
    web_hero_title: "网站开发与落地页定制",
    web_hero_subtitle: "利用现代、快速、SEO 友好的网站与免费 .COM 域名提升企业信誉与销售额。",
    web_pkg_title: "网站开发套餐",

    // Academic Page (/akademik)
    aka_hero_title: "教育性学术作业与研究辅导",
    aka_hero_subtitle: "为课程作业、论文、学位论文、SPSS/SmartPLS 数据分析及 Turnitin 无数据库查重提供高效教育辅导。",
    aka_service_title: "学术研究与辅导服务",

    // Photobooth Page (/photobooth)
    photo_hero_title: "活动与毕业典礼 Photobooth 照相馆租赁",
    photo_hero_subtitle: "与 @kamiphotoin 一起记录毕业、婚礼、校园与生日精彩瞬间。配备索尼 ZVE-10 专业相机、灯光、iPad 与即时照片打印。",

    // Kamindustri Page (/kamindustri)
    ind_badge: "KAMINDUSTRI • 工业系统与行业工具",
    ind_hero_title: "实用的工业运营与数字化系统",
    ind_hero_subtitle: "协助工厂、车间、仓库与工程团队搭建生产监控看板、设备维保台账、库存控制及传感器集成。",
    ind_cta_primary: "WhatsApp 沟通",
    ind_cta_secondary: "查看方案套餐",
    ind_services_badge: "服务内容",
    ind_services_title: "我们能为您打造什么",
    ind_services_desc: "贴合工厂车间、仓库及工程项目的实际运作流程。",
    ind_pkg_badge: "合作套餐",
    ind_pkg_title: "按需选择实施规模",
    ind_pkg_desc: "涵盖轻量化 Excel/Python 工具到定制 Web 运营系统与传感器集成。",

    // Footer
    footer_rights: "版权所有。",
    footer_tagline: "KamiGroup — KamiPhotoin • KamiDigitalin • Kamindustri"
  }
};
