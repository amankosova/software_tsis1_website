import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Database,
  ShieldCheck,
  Languages,
  Mountain,
  Music,
  Clapperboard,
  Building2,
  BookOpen,
  Layers,
  Server,
  GraduationCap,
  Route,
  Sparkles,
} from 'lucide-react';

export type Lang = 'kk' | 'ru' | 'en';

export const LANGS: { code: Lang; label: string; htmlLang: string }[] = [
  { code: 'kk', label: 'KZ', htmlLang: 'kk' },
  { code: 'ru', label: 'RU', htmlLang: 'ru' },
  { code: 'en', label: 'EN', htmlLang: 'en' },
];

export type StackCategory = { icon: LucideIcon; title: string; items: string[] };
export type Project = {
  title: string;
  desc: string;
  role: string;
  tech: string[];
};
export type EduItem = {
  period: string;
  school: string;
  detail: string;
  images: { src: string; alt: string }[];
  note?: string;
};
export type Hobby = { icon: LucideIcon; title: string; desc: string };

export type Content = {
  nav: {
    home: string;
    stack: string;
    projects: string;
    volunteering: string;
    education: string;
    subjects: string;
    hobbies: string;
    plans: string;
    contact: string;
  };
  langLabel: string;
  hero: {
    name: string;
    role: string;
    bio: string;
    bio2: string;
    status: string;
    badges: string[];
    initials: string;
    cta: string;
    photoAlt: string;
  };
  stack: { title: string; subtitle: string; categories: StackCategory[] };
  projects: { title: string; subtitle: string; items: Project[] };
  volunteering: {
    title: string;
    subtitle: string;
    heading: string;
    body: string;
    bullets: string[];
    photoAlt: string;
  };
  education: {
    title: string;
    subtitle: string;
    items: EduItem[];
  };
  subjects: { title: string; subtitle: string; items: { icon: LucideIcon; title: string; desc: string }[] };
  hobbies: {
    title: string;
    subtitle: string;
    photoAlt: string;
    items: Hobby[];
  };
  plans: {
    title: string;
    subtitle: string;
    workTitle: string;
    workDesc: string;
    teachTitle: string;
    teachDesc: string;
  };
  footer: {
    contact: string;
    linkedinLabel: string;
    privacyTitle: string;
    privacy: string;
    rights: string;
  };
};

export const LINKEDIN_URL =
  'https://www.linkedin.com/in/dilyara-amankosova-6b13aa35a?utm_source=share_via&utm_content=profile&utm_medium=member_ios';

export const content: Record<Lang, Content> = {
  kk: {
    nav: {
      home: 'Басты',
      stack: 'Стек',
      projects: 'Жобалар',
      volunteering: 'Волонтерлік',
      education: 'Білім',
      subjects: 'Пәндер',
      hobbies: 'Қызығушылықтар',
      plans: 'Жоспарлар',
      contact: 'Байланыс',
    },
    langLabel: 'Тіл',
    hero: {
      name: 'Диляра Аманқосова',
      role: 'Ақпараттық жүйелер студенті, 3-курс, ҚБТУ',
      bio: 'Мен Алматы қаласында Қазақ-Британ техникалық университетінде (ҚБТУ) Ақпараттық жүйелер мамандығында оқимын. Программалау — менің шынайы құмарлығым: мәселені шешу мен таза код жазу маған ләззат сыйлайды.',
      bio2: 'Қазіргі уақытта мен Backend және QA бағыттарында тәжірибе жинақтап, әзірлеуші маман болуға дайындаламын. Болашақта ҚБТУ-де "Алгоритмдер және деректер құрылымдары" пәнінен оқытушы болуды армандаймын.',
      status: 'Ақпараттық жүйелер • ҚБТУ 2028 • Backend және QA тәжірибесіне ашық',
      badges: ['Backend', 'QA', 'ҚБТУ студенті', 'Болашақ оқытушы'],
      initials: 'ДА',
      cta: 'Байланысқа шығу',
      photoAlt: 'Диляра Аманқосова портреті',
    },
    stack: {
      title: 'Технологиялар стегі және құралдар',
      subtitle: 'Оқу барысында және жеке жобаларда күнделікті қолданатын құралдарым.',
      categories: [
        {
          icon: Code2,
          title: 'Тілдер',
          items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
        },
        {
          icon: Database,
          title: 'Веб және деректер қорлары',
          items: ['Django', 'React', 'Angular', 'Tailwind CSS', 'PostgreSQL', 'SQLite'],
        },
        {
          icon: ShieldCheck,
          title: 'Құралдар және қауіпсіздік',
          items: ['Git', 'GitHub', 'Linux', 'Wireshark', 'Cisco Packet Tracer'],
        },
      ],
    },
    projects: {
      title: 'Таңдаулы жобалар',
      subtitle: 'Оқу және топтық жұмыс барысында жасаған жобаларым.',
      items: [
        {
          title: 'CinemaGo — билеттерді брондау жүйесі',
          desc: 'Кино билеттерін онлайн брондауға арналған топтық веб-қосымша: сеанстар, орындар және брондау ағыны.',
          role: 'Рөлім: тестілеу, аналитика және интеграция',
          tech: ['Python', 'Django', 'PostgreSQL', 'HTML/CSS/JS'],
        },
        {
          title: 'Smart Campus — бөлме бос екенін тексеру',
          desc: 'Университет аудиторияларының бос уақытын тексеру қосымшасы: брондау қақтығыстарын тексеру және интерфейсті жақсарту.',
          role: 'Рөлім: брондау қақтығыстарын валидациялау және UI',
          tech: ['TypeScript', 'React', 'Python unittest'],
        },
        {
          title: 'Көптілді жеке портфолио',
          desc: 'Үш тілде жұмыс істейтін жеке портфолио қосымшасы (SPA): Vite, TypeScript, Tailwind CSS және Mermaid жүйелік құжаттамасы.',
          role: 'Рөлім: толық әзірлеу және дизайн',
          tech: ['Vite', 'TypeScript', 'Tailwind CSS', 'Mermaid'],
        },
      ],
    },
    volunteering: {
      title: 'Волонтерлік және қоғамдық жұмыс',
      subtitle: 'Университет өміріне белсенді қатысамын.',
      heading: 'ҚБТУ волонтері және спикері',
      body: 'Болашақ бітірушілер үшін кампустық тур жүргіздім: Студенттік өмір мен университетке түсу ережелері туралы айттым, Game Lab, SITE зертханалары және Indep Hall кеңістіктерін көрсеттім, сондай-ақ университеттегі студенттік клубтар туралы әңгімеледім.',
      bullets: [
        '35 болашақ жоғары сынып оқушысына кампустық тур',
        'Game Lab, SITE зертханалары және Indep Hall таныстырылымы',
        'Студенттік клубтар және университетке түсу туралы баяндама',
      ],
      photoAlt: 'ҚБТУ кампусындағы тур',
    },
    education: {
      title: 'Білім жолым',
      subtitle: 'Мектептен университетке дейінгі жол.',
      items: [
        {
          period: '2024 — қазіргі уақыт',
          school: 'Қазақ-Британ техникалық университеті (ҚБТУ), Ақпараттық технологиялар және инженерия мектебі (SITE)',
          detail: 'Ақпараттық жүйелер мамандығы, 3-курс.',
          images: [{ src: '/kbtu-building.jpg', alt: 'ҚБТУ ғимараты' }],
        },
        {
          period: '2012 — 2024',
          school: 'Б. Момышұлы атындағы № 25 мектеп, Атырау',
          detail: '0–11 сыныптар.',
          note: 'Мұнда мен математикаға терең қызығушылық дамыттым және ҰБТ-ға информатиканы таңдадым — дәл осы шешім мені ақпараттық технологиялар саласына алып келді.',
          images: [
            { src: '/school-building.png', alt: '№ 25 мектеп ғимараты' },
            { src: '/school-11.jpg', alt: '11-сынып естелігі' },
          ],
        },
      ],
    },
    subjects: {
      title: 'Негізгі программалау пәндері',
      subtitle: 'Мамандығымның өзегін құрайтын пәндер.',
      items: [
        {
          icon: Code2,
          title: 'Объектіге бағдарланған программалау (OOP)',
          desc: 'Кластар, мұрагерлік, полиморфизм және инкапсуляция — кәсіби объектіге бағдарланған ойлау негіздері.',
        },
        {
          icon: Layers,
          title: 'Алгоритмдер және деректер құрылымдары (ADS)',
          desc: 'Күрделілікті талдау, сұрыптау, іздеу, ағаштар мен графиктер — тиімді шешімдер құрастыру.',
        },
        {
          icon: BookOpen,
          title: 'Программалау принциптері',
          desc: 'Таза архитектура, SOLID принциптері және сапалы кодтың негізгі заңдары.',
        },
      ],
    },
    hobbies: {
      title: 'Программалаудан тыс өмір',
      subtitle: 'Кодтан тыс уақытымды өткізетін істерім.',
      photoAlt: 'Күнделікті өмірден сурет',
      items: [
        {
          icon: Music,
          title: 'Билеу',
          desc: 'Би — маған энергия мен шабыт сыйлайтын сүйікті ісім.',
        },
        {
          icon: Languages,
          title: 'Ағылшын тілін үйрену',
          desc: 'Тілді үйрену арқылы әлемді ашамын және кәсіби деңгейде өсемін.',
        },
        {
          icon: Mountain,
          title: 'Тауларда серуендеу',
          desc: 'Іле Алатауының бойында серуендеу — ой санасып, демалудың ең жақсы тәсілі.',
        },
      ],
    },
    plans: {
      title: 'Болашақ жоспарларым',
      subtitle: 'Университет бітіргеннен кейінгі мақсаттарым.',
      workTitle: 'Backend әзірлеуші',
      workDesc: 'Серверлік жағында сенімді және масштабталатын жүйелер құратын Backend әзірлеуші болып жұмыс істеу.',
      teachTitle: 'ҚБТУ-де ADS оқытушысы',
      teachDesc: 'ҚБТУ-де "Алгоритмдер және деректер құрылымдары" пәнінен сабақ беріп, студенттерге білім және шабыт сыйлау.',
    },
    footer: {
      contact: 'Байланыс',
      linkedinLabel: 'Менімен LinkedIn арқылы байланысыңыз',
      privacyTitle: 'Құпиялық',
      privacy:
        'Бұл сайтта құпия жеке деректер, телефон нөмірлері, үй мекенжайы немесе оқу бағалары жарияланбайды.',
      rights: 'Барлық құқықтар қорғалған.',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      stack: 'Стек',
      projects: 'Проекты',
      volunteering: 'Волонтёрство',
      education: 'Образование',
      subjects: 'Предметы',
      hobbies: 'Хобби',
      plans: 'Планы',
      contact: 'Контакты',
    },
    langLabel: 'Язык',
    hero: {
      name: 'Диляра Аманкоссова',
      role: 'Студентка 3-го курса по специальности «Информационные системы», КБТУ',
      bio: 'Я учусь в Казахско-Британском техническом университете (КБТУ) в Алматы по специальности «Информационные системы». Программирование — моя настоящая страсть: решение задач и написание чистого кода приносят мне настоящее удовольствие.',
      bio2: 'Сейчас я набираю практический опыт в направлениях Backend и QA, готовясь к работе в отрасли. В будущем мечтаю преподавать дисциплину «Алгоритмы и структуры данных» в КБТУ.',
      status: 'Информационные системы • КБТУ 2028 • Открыта к стажировкам Backend и QA',
      badges: ['Backend', 'QA', 'Студентка КБТУ', 'Будущий преподаватель'],
      initials: 'ДА',
      cta: 'Связаться со мной',
      photoAlt: 'Портрет Диляры Аманкоссовой',
    },
    stack: {
      title: 'Технологический стек и инструменты',
      subtitle: 'Инструменты, которые я использую ежедневно в учёбе и личных проектах.',
      categories: [
        {
          icon: Code2,
          title: 'Языки',
          items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
        },
        {
          icon: Database,
          title: 'Веб и базы данных',
          items: ['Django', 'React', 'Angular', 'Tailwind CSS', 'PostgreSQL', 'SQLite'],
        },
        {
          icon: ShieldCheck,
          title: 'Инструменты и безопасность',
          items: ['Git', 'GitHub', 'Linux', 'Wireshark', 'Cisco Packet Tracer'],
        },
      ],
    },
    projects: {
      title: 'Избранные проекты',
      subtitle: 'Проекты, над которыми я работала в учёбе и командной работе.',
      items: [
        {
          title: 'CinemaGo — система бронирования билетов',
          desc: 'Командное веб-приложение для онлайн-бронирования билетов в кино: сеансы, места и поток бронирования.',
          role: 'Моя роль: тестирование, аналитика и интеграция',
          tech: ['Python', 'Django', 'PostgreSQL', 'HTML/CSS/JS'],
        },
        {
          title: 'Smart Campus — проверка занятости аудиторий',
          desc: 'Приложение для проверки свободных аудиторий кампуса: валидация конфликтов бронирования и улучшение интерфейса.',
          role: 'Моя роль: валидация конфликтов бронирования и UI',
          tech: ['TypeScript', 'React', 'Python unittest'],
        },
        {
          title: 'Многоязычное личное портфолио',
          desc: 'Личное портфолио (SPA), работающее на трёх языках: Vite, TypeScript, Tailwind CSS и системная документация Mermaid.',
          role: 'Моя роль: полная разработка и дизайн',
          tech: ['Vite', 'TypeScript', 'Tailwind CSS', 'Mermaid'],
        },
      ],
    },
    volunteering: {
      title: 'Волонтёрство и общественная работа',
      subtitle: 'Я активно участвую в жизни университета.',
      heading: 'Волонтёр и спикер КБТУ',
      body: 'Я провела кампусный тур для будущих первокурсников: рассказывала о студенческой жизни и поступлении, показывала Game Lab, лаборатории SITE и Indep Hall, а также говорила о студенческих клубах университета.',
      bullets: [
        'Кампусный тур для 35 будущих старшеклассников',
        'Презентация Game Lab, лабораторий SITE и Indep Hall',
        'Рассказ о студенческих клубах и поступлении',
      ],
      photoAlt: 'Тур по кампусу КБТУ',
    },
    education: {
      title: 'Мой путь в образовании',
      subtitle: 'От школы до университета.',
      items: [
        {
          period: '2024 — настоящее время',
          school: 'Казахско-Британский технический университет (КБТУ), Школа информационных технологий и инженерии (SITE)',
          detail: 'Специальность «Информационные системы», 3-й курс.',
          images: [{ src: '/kbtu-building.jpg', alt: 'Здание КБТУ' }],
        },
        {
          period: '2012 — 2024',
          school: 'Школа № 25 имени Б. Момышулы, Атырау',
          detail: '0–11 классы.',
          note: 'Именно здесь я развила глубокую страсть к математике и выбрала информатику для вступительных экзаменов — это решение напрямую привело меня в сферу IT.',
          images: [
            { src: '/school-building.png', alt: 'Здание школы № 25' },
            { src: '/school-11.jpg', alt: 'Памятный кадр из 11-го класса' },
          ],
        },
      ],
    },
    subjects: {
      title: 'Ключевые предметы по программированию',
      subtitle: 'Дисциплины, составляющие ядро моей специальности.',
      items: [
        {
          icon: Code2,
          title: 'Объектно-ориентированное программирование (ООП)',
          desc: 'Классы, наследование, полиморфизм и инкапсуляция — основы профессионального объектно-ориентированного мышления.',
        },
        {
          icon: Layers,
          title: 'Алгоритмы и структуры данных (АиСД)',
          desc: 'Анализ сложности, сортировки, поиск, деревья и графы — построение эффективных решений.',
        },
        {
          icon: BookOpen,
          title: 'Принципы программирования',
          desc: 'Чистая архитектура, принципы SOLID и ключевые законы качественного кода.',
        },
      ],
    },
    hobbies: {
      title: 'Жизнь помимо кода',
      subtitle: 'Чем я наполняю свободное время вне учёбы.',
      photoAlt: 'Кадр из повседневной жизни',
      items: [
        {
          icon: Music,
          title: 'Танцы',
          desc: 'Танцы — мой источник вдохновения и энергии.',
        },
        {
          icon: Languages,
          title: 'Изучение английского',
          desc: 'Изучение языка открывает мне мир и помогает расти профессионально.',
        },
        {
          icon: Mountain,
          title: 'Походы в горы',
          desc: 'Прогулки по Заилийскому Алатау — лучший способ обдумать мысли и отдохнуть.',
        },
      ],
    },
    plans: {
      title: 'Мои планы на будущее',
      subtitle: 'Цели после выпуска из университета.',
      workTitle: 'Backend-разработчик',
      workDesc: 'Работать Backend-разработчиком, создавая надёжные и масштабируемые серверные системы.',
      teachTitle: 'Преподаватель АиСД в КБТУ',
      teachDesc: 'Преподавать дисциплину «Алгоритмы и структуры данных» в КБТУ, передавая студентам знания и вдохновение.',
    },
    footer: {
      contact: 'Контакты',
      linkedinLabel: 'Свяжитесь со мной через LinkedIn',
      privacyTitle: 'Приватность',
      privacy:
        'На этом сайте не публикуются конфиденциальные личные данные, номера телефонов, домашний адрес или академические оценки.',
      rights: 'Все права защищены.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      stack: 'Stack',
      projects: 'Projects',
      volunteering: 'Volunteering',
      education: 'Education',
      subjects: 'Subjects',
      hobbies: 'Hobbies',
      plans: 'Plans',
      contact: 'Contact',
    },
    langLabel: 'Language',
    hero: {
      name: 'Dilyara Amankossova',
      role: 'Information Systems Student (3rd Year) at KBTU',
      bio: "I'm studying Information Systems at the Kazakh-British Technical University (KBTU) in Almaty. Coding is my true passion — solving problems and writing clean code genuinely excite me.",
      bio2: "I'm currently building hands-on experience in Backend and QA, preparing for a career in the industry. In the future, I dream of teaching Algorithms and Data Structures (ADS) at KBTU.",
      status: "Information Systems • KBTU '28 • Open to Backend & QA Internships",
      badges: ['Backend', 'QA', 'KBTU Student', 'Future Instructor'],
      initials: 'DA',
      cta: 'Get in touch',
      photoAlt: 'Portrait of Dilyara Amankossova',
    },
    stack: {
      title: 'Tech Stack & Engineering Tools',
      subtitle: 'The tools I use daily across coursework and personal projects.',
      categories: [
        {
          icon: Code2,
          title: 'Languages',
          items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
        },
        {
          icon: Database,
          title: 'Web & Databases',
          items: ['Django', 'React', 'Angular', 'Tailwind CSS', 'PostgreSQL', 'SQLite'],
        },
        {
          icon: ShieldCheck,
          title: 'Tools & Security',
          items: ['Git', 'GitHub', 'Linux', 'Wireshark', 'Cisco Packet Tracer'],
        },
      ],
    },
    projects: {
      title: 'Featured Projects',
      subtitle: 'Projects I built through coursework and team collaboration.',
      items: [
        {
          title: 'CinemaGo Ticket Booking System',
          desc: 'Team web app for online cinema ticket booking: showtimes, seat selection, and the booking flow.',
          role: 'Role: Testing, Analytics & Integration',
          tech: ['Python', 'Django', 'PostgreSQL', 'HTML/CSS/JS'],
        },
        {
          title: 'Smart Campus Room Availability Checker',
          desc: 'App for checking free classrooms on campus: booking conflict validation and improved UI.',
          role: 'Role: Booking conflict validation & UI',
          tech: ['TypeScript', 'React', 'Python unittest'],
        },
        {
          title: 'Multilingual Personal Portfolio',
          desc: 'Trilingual personal portfolio SPA: Vite, TypeScript, Tailwind CSS, and Mermaid system documentation.',
          role: 'Role: Full development & design',
          tech: ['Vite', 'TypeScript', 'Tailwind CSS', 'Mermaid'],
        },
      ],
    },
    volunteering: {
      title: 'Campus Tour & Volunteering',
      subtitle: 'I take an active part in university life.',
      heading: 'KBTU Volunteer & Speaker',
      body: 'I guided a campus tour for prospective first-year students: talking about student life and admissions, showcasing the Game Lab, SITE laboratories, and Indep Hall, and speaking about university student clubs.',
      bullets: [
        'Campus tour for 35 prospective high school students',
        'Showcased the Game Lab, SITE laboratories, and Indep Hall',
        'Spoke about student clubs and university admissions',
      ],
      photoAlt: 'KBTU campus tour',
    },
    education: {
      title: 'My Education Timeline',
      subtitle: 'From school to university.',
      items: [
        {
          period: '2024 — Present',
          school: 'Kazakh-British Technical University (KBTU), School of Information Technology and Engineering (SITE)',
          detail: 'Major in Information Systems, 3rd year.',
          images: [{ src: '/kbtu-building.jpg', alt: 'KBTU building' }],
        },
        {
          period: '2012 — 2024',
          school: 'School No. 25 named after B. Momyshuly, Atyrau',
          detail: 'Grades 0–11.',
          note: "This is where I developed a strong passion for mathematics and chose computer science (infomat) for my university entrance exams — a decision that led me directly into IT.",
          images: [
            { src: '/school-building.png', alt: 'School No. 25 building' },
            { src: '/school-11.jpg', alt: 'Memorable moment from 11th grade' },
          ],
        },
      ],
    },
    subjects: {
      title: 'Key Coding Subjects',
      subtitle: 'The disciplines at the core of my degree.',
      items: [
        {
          icon: Code2,
          title: 'Object-Oriented Programming (OOP)',
          desc: 'Classes, inheritance, polymorphism and encapsulation — the foundations of professional object-oriented thinking.',
        },
        {
          icon: Layers,
          title: 'Algorithms and Data Structures (ADS)',
          desc: 'Complexity analysis, sorting, searching, trees and graphs — building efficient solutions.',
        },
        {
          icon: BookOpen,
          title: 'Programming Principles',
          desc: 'Clean architecture, SOLID principles, and the core laws of quality code.',
        },
      ],
    },
    hobbies: {
      title: 'Beyond Coding',
      subtitle: 'How I spend time outside of my studies.',
      photoAlt: 'A moment from everyday life',
      items: [
        {
          icon: Music,
          title: 'Dancing',
          desc: 'Dancing is my source of inspiration and energy.',
        },
        {
          icon: Languages,
          title: 'Learning English',
          desc: 'Learning the language opens up the world for me and helps me grow professionally.',
        },
        {
          icon: Mountain,
          title: 'Hiking in the mountains',
          desc: 'Hiking around the Trans-Ili Alatau is the best way to clear my mind and recharge.',
        },
      ],
    },
    plans: {
      title: 'Future Plans',
      subtitle: 'Goals after graduating from university.',
      workTitle: 'Backend Developer',
      workDesc: 'Working as a Backend Developer, building reliable and scalable server-side systems.',
      teachTitle: 'ADS Instructor at KBTU',
      teachDesc: 'Teaching Algorithms and Data Structures (ADS) at KBTU, sharing knowledge and inspiring students.',
    },
    footer: {
      contact: 'Contact',
      linkedinLabel: 'Reach out to me on LinkedIn',
      privacyTitle: 'Privacy',
      privacy:
        'This website does not publish any sensitive personal identifiers, phone numbers, home addresses, or academic grades.',
      rights: 'All rights reserved.',
    },
  },
};
