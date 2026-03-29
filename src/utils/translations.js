/**
 * Localization Dictionary - English and Turkish translations
 * This file centralizes all copy used across the application to support dynamic locale swapping.
 */
export const translations = {
  en: {
    // Navigation items
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navSkills: "Skills",
    navContact: "Contact",
    navDashboard: "Dashboard",
    footerText: "© 2026 DevSuite. All rights reserved.",

    // Hero Section
    welcomeBadge: "Welcome to my development space",
    heroGreeting: "Hi, I'm a",
    heroSubtitle: "I build high-performance web applications, focus on pixel-perfect details, and construct interactive developer productivity suites.",
    btnExplore: "Explore Projects",
    btnGoDashboard: "Go to Dashboard",
    roles: ["Full-Stack Developer", "UI/UX Enthusiast", "Productivity Builder"],

    // About Section
    aboutTitle: "About Me",
    aboutSubtitle: "My professional journey and background",
    bioTitle: "Who I Am",
    bioP1: "I am a software engineer dedicated to building seamless digital experiences. With over 5 years of industry experience, I thrive at the intersection of beautiful interface layout and robust architecture.",
    bioP2: "My philosophy centers on creating intuitive, fast-loading tools that enable users to get work done quickly and cleanly.",
    statYears: "Years Exp",
    statProjects: "Projects",
    timelineTitle: "Professional Timeline",
    timelineData: [
      {
        year: "2024 - Present",
        title: "Senior Frontend Engineer",
        company: "TechCorp Solutions",
        description: "Architecting modern micro-frontends and optimizing core product dashboards."
      },
      {
        year: "2022 - 2024",
        title: "Full-Stack Developer",
        company: "AppInnovate",
        description: "Built React dashboards, Node.js APIs, and managed database migrations."
      },
      {
        year: "2020 - 2022",
        title: "Software Developer",
        company: "PixelPerfect Agency",
        description: "Developed high-quality custom web interfaces and client portals."
      },
      {
        year: "2016 - 2020",
        title: "B.S. Computer Science",
        company: "Global Tech University",
        description: "Specialized in Software Engineering and Database architectures."
      }
    ],

    // Projects Section
    projectsTitle: "Projects",
    projectsSubtitle: "Some of my recent engineering projects",
    projectsData: [
      {
        title: "E-Commerce Platform API",
        description: "A robust Node.js microservice architecture for high-traffic inventory and payment dispatch.",
        category: "Backend",
        tags: ["Node.js", "Express", "Redis", "Docker"]
      },
      {
        title: "AetherFinance Dashboard",
        description: "Sleek financial tracker showing real-time budget trends, animated SVG graphs, and dark mode.",
        category: "Frontend",
        tags: ["React", "CSS Modules", "SVG Charts", "LocalStorage"]
      },
      {
        title: "AI Prompt Playground",
        description: "Prompt testing sandbox that interfaces with OpenAI & Anthropic APIs to log output analytics.",
        category: "Fullstack",
        tags: ["Next.js", "PostgreSQL", "Tailwind", "AI API"]
      },
      {
        title: "Fitness Tracker App",
        description: "Cross-platform mobile application utilizing device sensors to monitor workout progress.",
        category: "Mobile",
        tags: ["React Native", "Expo", "Redux Toolkit"]
      }
    ],

    // Skills Section
    skillsTitle: "Skills & Expertise",
    skillsSubtitle: "My core competencies and proficiency levels",
    skillsCategories: {
      frontend: "Frontend Technologies",
      backend: "Backend & Databases",
      devops: "DevOps & Tools"
    },

    // Contact Section
    contactTitle: "Get In Touch",
    contactSubtitle: "Feel free to message me or reach out on socials",
    contactDetails: "Contact Details",
    contactEmail: "Email",
    contactPhone: "Phone",
    contactLocation: "Location",
    labelName: "Full Name",
    placeholderName: "Your Name",
    labelEmail: "Email Address",
    placeholderEmail: "Your Email",
    labelMessage: "Message",
    placeholderMessage: "Write your message here...",
    btnSend: "Send Message",
    toastSuccess: "Message sent successfully! I will reply soon.",
    errName: "Name is required",
    errEmailReq: "Email is required",
    errEmailVal: "Please provide a valid email",
    errMessage: "Message is required",

    // Dashboard
    dbWelcome: "Welcome back",
    dbSubtitle: "Boost your productivity with integrated widgets",
    settingsTitle: "Dashboard Configuration",
    labelCustomizeName: "Customize Display Name",
    placeholderCustomName: "Enter your name",
    btnSave: "Save",
    todoTitle: "Task Manager",
    placeholderAddTask: "Add a new task...",
    todoEmpty: "No tasks found",
    todoAll: "All",
    todoActive: "Active",
    todoCompleted: "Completed",
    pomodoroTitle: "Pomodoro",
    pomodoroFocus: "Focus",
    pomodoroBreak: "Break",
    pomodoroLongBreak: "Long Break",
    githubTitle: "GitHub Stats",
    githubStreak: "Streak",
    githubCommits: "Commits",
    githubStars: "Stars",
    githubGridTitle: "Contribution Grid (March)",
    githubLess: "Less",
    githubMore: "More"
  },
  tr: {
    // Navigation items
    navHome: "Ana Sayfa",
    navAbout: "Hakkımda",
    navProjects: "Projeler",
    navSkills: "Yetenekler",
    navContact: "İletişim",
    navDashboard: "Panel",
    footerText: "© 2026 DevSuite. Tüm hakları saklıdır.",

    // Hero Section
    welcomeBadge: "Geliştirici dünyama hoş geldiniz",
    heroGreeting: "Merhaba, ben bir",
    heroSubtitle: "Yüksek performanslı web uygulamaları geliştiriyor, piksel hassasiyetinde detaylara odaklanıyor ve etkileşimli verimlilik panelleri tasarlıyorum.",
    btnExplore: "Projeleri İncele",
    btnGoDashboard: "Kontrol Paneline Git",
    roles: ["Full-Stack Geliştirici", "UI/UX Tasarım Meraklısı", "Verimlilik Geliştiricisi"],

    // About Section
    aboutTitle: "Hakkımda",
    aboutSubtitle: "Profesyonel yolculuğum ve geçmişim",
    bioTitle: "Ben Kimim?",
    bioP1: "Kusursuz dijital deneyimler geliştirmeye adanmış bir yazılım mühendisiyim. 5 yılı aşkın sektör tecrübemle, estetik arayüz tasarımları ve güçlü mimarilerin kesişim noktasında değer üretiyorum.",
    bioP2: "Temel felsefem; kullanıcıların işlerini hızlı, temiz ve zahmetsizce yapmalarını sağlayan, sezgisel ve hızlı yüklenen araçlar tasarlamaktır.",
    statYears: "Yıl Deneyim",
    statProjects: "Proje",
    timelineTitle: "Profesyonel Yolculuğum",
    timelineData: [
      {
        year: "2024 - Günümüz",
        title: "Kıdemli Arayüz Mühendisi",
        company: "TechCorp Solutions",
        description: "Modern mikro-arayüz mimarilerinin tasarımı ve ana ürün kontrol panellerinin optimizasyonu."
      },
      {
        year: "2022 - 2024",
        title: "Full-Stack Geliştirici",
        company: "AppInnovate",
        description: "React panelleri, Node.js API'leri geliştirildi ve veritabanı geçişleri yönetildi."
      },
      {
        year: "2020 - 2022",
        title: "Yazılım Geliştirici",
        company: "PixelPerfect Agency",
        description: "Yüksek kaliteli özel web arayüzleri ve müşteri portalları geliştirildi."
      },
      {
        year: "2016 - 2020",
        title: "Bilgisayar Mühendisliği Lisans",
        company: "Global Teknik Üniversitesi",
        description: "Yazılım Mühendisliği ve Veritabanı mimarileri üzerine uzmanlaşma."
      }
    ],

    // Projects Section
    projectsTitle: "Projeler",
    projectsSubtitle: "Son zamanlarda geliştirdiğim bazı mühendislik projeleri",
    projectsData: [
      {
        title: "E-Ticaret Platformu API'si",
        description: "Yüksek trafikli envanter ve ödeme dağıtımı için güçlü bir Node.js mikro hizmet mimarisi.",
        category: "Backend",
        tags: ["Node.js", "Express", "Redis", "Docker"]
      },
      {
        title: "AetherFinance Finans Paneli",
        description: "Gerçek zamanlı bütçe trendlerini, animasyonlu SVG grafiklerini ve koyu modu gösteren şık finans takip aracı.",
        category: "Frontend",
        tags: ["React", "CSS Modülleri", "SVG Grafikleri", "LocalStorage"]
      },
      {
        title: "AI Prompt Oyun Alanı",
        description: "Çıktı analitiğini günlüğe kaydetmek için OpenAI ve Anthropic API'leriyle arayüz oluşturan test alanı.",
        category: "Fullstack",
        tags: ["Next.js", "PostgreSQL", "Tailwind", "Yapay Zeka API"]
      },
      {
        title: "Fitness Takip Uygulaması",
        description: "Antrenman ilerlemesini izlemek için cihaz sensörlerini kullanan platformlar arası mobil uygulama.",
        category: "Mobile",
        tags: ["React Native", "Expo", "Redux Toolkit"]
      }
    ],

    // Skills Section
    skillsTitle: "Yetenekler & Uzmanlıklar",
    skillsSubtitle: "Temel yetkinliklerim ve uzmanlık seviyelerim",
    skillsCategories: {
      frontend: "Arayüz Teknolojileri",
      backend: "Sunucu & Veritabanı",
      devops: "DevOps & Araçlar"
    },

    // Contact Section
    contactTitle: "İletişime Geçin",
    contactSubtitle: "Bana mesaj göndermekten veya sosyal medyadan ulaşmaktan çekinmeyin",
    contactDetails: "İletişim Bilgileri",
    contactEmail: "E-Posta",
    contactPhone: "Telefon",
    contactLocation: "Konum",
    labelName: "Ad Soyad",
    placeholderName: "Adınız Soyadınız",
    labelEmail: "E-Posta Adresi",
    placeholderEmail: "E-Posta Adresiniz",
    labelMessage: "Mesajınız",
    placeholderMessage: "Mesajınızı buraya yazın...",
    btnSend: "Mesaj Gönder",
    toastSuccess: "Mesajınız başarıyla gönderildi! En kısa sürede dönüş yapacağım.",
    errName: "İsim alanı zorunludur",
    errEmailReq: "E-posta alanı zorunludur",
    errEmailVal: "Lütfen geçerli bir e-posta adresi girin",
    errMessage: "Mesaj alanı zorunludur",

    // Dashboard
    dbWelcome: "Tekrar hoş geldin",
    dbSubtitle: "Entegre araçlarla verimliliğini üst seviyeye çıkar",
    settingsTitle: "Kontrol Paneli Ayarları",
    labelCustomizeName: "Görünen Adı Özelleştir",
    placeholderCustomName: "Adınızı girin",
    btnSave: "Kaydet",
    todoTitle: "Görev Yöneticisi",
    placeholderAddTask: "Yeni bir görev ekle...",
    todoEmpty: "Görev bulunamadı",
    todoAll: "Hepsi",
    todoActive: "Aktif",
    todoCompleted: "Tamamlananlar",
    pomodoroTitle: "Pomodoro",
    pomodoroFocus: "Odaklanma",
    pomodoroBreak: "Mola",
    pomodoroLongBreak: "Uzun Mola",
    githubTitle: "GitHub İstatistikleri",
    githubStreak: "Seri",
    githubCommits: "Commit",
    githubStars: "Yıldız",
    githubGridTitle: "Katkı Grafiği (Mart)",
    githubLess: "Az",
    githubMore: "Çok"
  }
};
