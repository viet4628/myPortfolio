export type Lang = 'vi' | 'en';

export interface Project {
  id: string;
  name: string;
  tag: Record<Lang, string>;
  role: Record<Lang, string>;
  period: string;
  status: Record<Lang, string>;
  summary: Record<Lang, string>;
  details: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  impact: string;
  impactLabel: Record<Lang, string>;
  stack: string[];
  url: string;
  urlLabel: string;
  repoUrl?: string;
  accentColor: string;
}

export interface TimelineStage {
  stage: string;
  period: string;
  title: string;
  subtitle?: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  iconKey: 'server' | 'database' | 'layers' | 'cpu' | 'code' | 'briefcase';
  title: Record<Lang, string>;
  items: string[];
}

export interface ServiceItem {
  number: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export interface AboutFeature {
  iconKey: 'server' | 'database' | 'cpu' | 'layers';
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
}

export const profileConfig = {
  monogram: 'X.V',
  fullName: {
    vi: 'Nguyễn Xuân Việt',
    en: 'Viet Xuan Nguyen',
  },
  email: 'vietnguyen4628@gmail.com',
  githubUrl: 'https://github.com/viet4628',
  githubDisplay: 'github.com/viet4628',
  linkedinUrl: 'https://www.linkedin.com/in/xuanviet',
  linkedinDisplay: 'linkedin.com/in/xuanviet',
  avatarPath: 'images/profile-avatar.png',
  aboutAvatarPath: 'images/profile-avatar.png',
  watermarkText: 'PORTFOLIO',
};

export const contactFormConfig = {
  // Optional: set VITE_WEB3FORMS_KEY to switch from FormSubmit to Web3Forms without code changes
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() ?? '',
  formSubmitEndpoint: `https://formsubmit.co/ajax/${profileConfig.email}`,
};

export const heroTechPills: { label: string; iconKey: 'server' | 'database' | 'code' | 'cpu' | 'layers' | 'box' }[] = [
  { label: 'NestJS', iconKey: 'server' },
  { label: 'Spring Boot', iconKey: 'server' },
  { label: 'TypeScript', iconKey: 'code' },
  { label: 'PostgreSQL', iconKey: 'database' },
  { label: 'Redis', iconKey: 'database' },
  { label: 'React', iconKey: 'layers' },
  { label: 'Docker', iconKey: 'box' },
  { label: 'MQTT / IoT', iconKey: 'cpu' },
];

export const aboutFeatures: AboutFeature[] = [
  {
    iconKey: 'server',
    title: { vi: 'BACKEND & API', en: 'BACKEND & API' },
    subtitle: {
      vi: 'NestJS, Spring Boot, RBAC & luồng nghiệp vụ sạch.',
      en: 'NestJS, Spring Boot, RBAC & clean workflows.',
    },
  },
  {
    iconKey: 'database',
    title: { vi: 'DỮ LIỆU & CACHE', en: 'DATA & CACHING' },
    subtitle: {
      vi: 'PostgreSQL, MySQL, Redis tối ưu truy vấn.',
      en: 'PostgreSQL, MySQL & Redis query tuning.',
    },
  },
  {
    iconKey: 'layers',
    title: { vi: 'WEB & MOBILE', en: 'WEB & MOBILE' },
    subtitle: {
      vi: 'React, Next.js & React Native đồng bộ realtime.',
      en: 'React, Next.js & React Native realtime UI.',
    },
  },
  {
    iconKey: 'cpu',
    title: { vi: 'IOT & TRIỂN KHAI', en: 'IOT & DEVOPS' },
    subtitle: {
      vi: 'MQTT, ESP32, Docker & Nginx vận hành ổn định.',
      en: 'MQTT, ESP32, Docker & Nginx production ops.',
    },
  },
];

export const projects: Project[] = [
  {
    id: 'notaryms',
    name: 'NotaryMS',
    tag: { vi: 'Nền tảng doanh nghiệp', en: 'Enterprise Platform' },
    role: {
      vi: 'Backend & Fullstack Developer',
      en: 'Backend & Fullstack Developer',
    },
    period: '05/2026 — PRESENT',
    status: { vi: 'Đang vận hành', en: 'Live product' },
    summary: {
      vi: 'Số hóa toàn bộ quy trình hồ sơ, sổ công chứng và tác vụ hành chính cho văn phòng công chứng, giúp giảm ≈75% thời gian chuẩn bị hồ sơ.',
      en: 'Digitizes case files, notarial registers, and administrative workflows for a notary office, cutting document prep time by ≈75%.',
    },
    details: {
      vi: 'Thay quy trình soạn thảo, theo dõi hồ sơ thủ công bằng luồng nghiệp vụ có cấu trúc và dữ liệu sổ công chứng được chuẩn hóa.',
      en: 'Replaces manual drafting and case tracking with structured workflows and standardized legal-register data.',
    },
    highlights: {
      vi: [
        'Giảm khoảng 75% thời gian chuẩn bị hồ sơ công chứng.',
        'Backend NestJS, TypeORM và PostgreSQL với phân quyền RBAC rõ ràng.',
        'Đóng gói bằng Docker để triển khai ổn định trong môi trường vận hành.',
      ],
      en: [
        'Reduced document preparation time by approximately 75%.',
        'NestJS, TypeORM, and PostgreSQL backend with clear RBAC access control.',
        'Dockerized for reliable production deployment.',
      ],
    },
    impact: '≈75%',
    impactLabel: {
      vi: 'ít thời gian chuẩn bị hồ sơ hơn',
      en: 'less document preparation time',
    },
    stack: ['NestJS', 'TypeORM', 'PostgreSQL', 'React', 'Docker'],
    url: 'https://vpccsodaklak.vn',
    urlLabel: 'vpccsodaklak.vn',
    accentColor: '#10D4B0',
  },
  {
    id: 'nongthinh',
    name: 'Đất Lành Nông Thịnh',
    tag: { vi: 'Thương mại đa kho', en: 'Multi-Warehouse Commerce' },
    role: {
      vi: 'Fullstack Developer',
      en: 'Fullstack Developer',
    },
    period: '11/2025 — 05/2026',
    status: { vi: 'Đang vận hành', en: 'Live product' },
    summary: {
      vi: 'Nền tảng bán phân bón và điều phối đa kho kết nối website khách hàng, cổng quản trị React, kinh doanh và ứng dụng tài xế React Native.',
      en: 'A fertilizer commerce and multi-warehouse fulfillment platform linking customer web, React admin, sales ops, and React Native driver apps.',
    },
    details: {
      vi: 'Nền tảng thương mại và điều phối đa kho đồng bộ tồn kho, đơn hàng và giao nhận giữa kinh doanh, kho vận và tài xế.',
      en: 'A multi-warehouse commerce and fulfillment platform coordinating inventory, orders, and delivery across sales, warehouse, and field teams.',
    },
    highlights: {
      vi: [
        'Quản lý tồn kho và luồng đơn hàng đa kho theo thời gian thực.',
        'Kết nối web quản trị React với ứng dụng tài xế React Native.',
        'NestJS, MySQL và Redis cho phản hồi nhanh và dữ liệu nhất quán.',
      ],
      en: [
        'Real-time multi-warehouse inventory and order workflows.',
        'Connected a React admin portal with a React Native driver app.',
        'NestJS, MySQL, and Redis for responsive, consistent operations.',
      ],
    },
    impact: 'Multi-warehouse',
    impactLabel: {
      vi: 'đồng bộ kho & đơn hàng',
      en: 'inventory & order workflows',
    },
    stack: ['NestJS', 'MySQL', 'Redis', 'React', 'React Native'],
    url: 'https://nongthinh.vn',
    urlLabel: 'nongthinh.vn',
    accentColor: '#F59E0B',
  },
  {
    id: 'smart-home-iot',
    name: 'Smart Home IoT Platform',
    tag: { vi: 'Hệ thống & IoT', en: 'Systems & IoT' },
    role: {
      vi: 'System Architect & Backend Developer',
      en: 'System Architect & Backend Developer',
    },
    period: 'PERSONAL PROJECT',
    status: { vi: 'Dự án cá nhân', en: 'Personal project' },
    summary: {
      vi: 'Nền tảng quản lý và tự động hóa thiết bị thông minh, kết nối phần cứng ESP32 với backend Java 21 / Spring Boot qua giao thức MQTT độ trễ thấp.',
      en: 'An IoT device management and automation platform connecting ESP32 hardware to a Java 21 / Spring Boot backend over low-latency MQTT.',
    },
    details: {
      vi: 'Dự án cá nhân nghiên cứu giao tiếp hai chiều độ trễ thấp giữa ESP32 và backend Java 21 / Spring Boot qua MQTT.',
      en: 'A personal project exploring low-latency, two-way communication between ESP32 devices and a Java 21 / Spring Boot backend over MQTT.',
    },
    highlights: {
      vi: [
        'Telemetry và điều khiển thiết bị thời gian thực qua MQTT, PostgreSQL và Redis.',
        'Tự động hóa theo quy tắc và đồng bộ trạng thái thiết bị từ xa.',
        'Mã nguồn đầy đủ công khai trên GitHub.',
      ],
      en: [
        'Real-time device telemetry and control over MQTT, PostgreSQL, and Redis.',
        'Rule-based automation and remote device-state synchronization.',
        'Full source code is available on GitHub.',
      ],
    },
    impact: 'IoT · MQTT',
    impactLabel: {
      vi: 'giao tiếp thiết bị & tự động hóa',
      en: 'device communication & automation',
    },
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'MQTT', 'ESP32'],
    url: 'https://github.com/viet4628/Smart-Home-IoT-Platform',
    urlLabel: 'github.com/viet4628',
    repoUrl: 'https://github.com/viet4628/Smart-Home-IoT-Platform',
    accentColor: '#38BDF8',
  },
  {
    id: 'hackathon-aiot',
    name: 'HDBank Hackathon · AIoT Lab',
    tag: { vi: 'Học thuật & Giảng dạy', en: 'Hackathon & Mentoring' },
    role: {
      vi: 'Developer & Mentor',
      en: 'Developer & Mentor',
    },
    period: '2022 — PRESENT',
    status: { vi: 'Top 100 · TA', en: 'Top 100 · TA' },
    summary: {
      vi: 'Tổng hợp các giải pháp thuật toán, tài liệu chuyên môn CLB AIoT (HUTECH) và chương trình trợ giảng C++, Python, DSA tại TOIDM Education.',
      en: 'Algorithmic problem-solving from Top 100 HDBank Hackathon 2025, HUTECH AIoT Club materials, and C++/Python/DSA mentoring at TOIDM Education.',
    },
    details: {
      vi: 'Kết hợp giữa tư duy giải thuật nền tảng, chia sẻ kiến thức tại CLB AIoT và hướng dẫn lập trình thực hành cho học viên.',
      en: 'Combines computer science fundamentals, AIoT Club technical workshops, and hands-on programming mentoring.',
    },
    highlights: {
      vi: [
        'Top 100 HDBank Hackathon 2025 (09/2025) giải quyết bài toán thực tế theo nhóm.',
        'Sinh viên Xuất sắc hai năm liên tiếp 2023–2024 và 2024–2025 (GPA 3.57/4.0).',
        'Trợ giảng Python, C++, cấu trúc dữ liệu và giải thuật tại TOIDM Education.',
      ],
      en: [
        'Top 100 at HDBank Hackathon 2025 (09/2025) building under tight deadlines.',
        'Outstanding Student for two consecutive years (2023–2025, GPA 3.57/4.0).',
        'Teaching Assistant for Python, C++, and Data Structures & Algorithms at TOIDM.',
      ],
    },
    impact: 'Top 100',
    impactLabel: {
      vi: 'HDBank Hackathon 2025',
      en: 'HDBank Hackathon 2025',
    },
    stack: ['Python', 'C++', 'Java', 'DSA', 'System Design'],
    url: 'https://github.com/viet4628',
    urlLabel: 'github.com/viet4628',
    accentColor: '#A78BFA',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    iconKey: 'server',
    title: { vi: 'Backend Engineering', en: 'Backend Engineering' },
    items: ['NestJS', 'Spring Boot', 'FastAPI', 'REST APIs', 'JWT / RBAC', 'SSE', 'Socket.IO'],
  },
  {
    id: 'data',
    iconKey: 'database',
    title: { vi: 'Cơ sở dữ liệu & Lưu trữ', en: 'Data & Storage' },
    items: ['PostgreSQL', 'MySQL', 'Redis', 'TypeORM', 'Spring Data JPA', 'Hibernate'],
  },
  {
    id: 'frontend',
    iconKey: 'layers',
    title: { vi: 'Frontend & Mobile', en: 'Frontend & Mobile' },
    items: ['React', 'Next.js', 'React Native', 'Flutter', 'HTML', 'CSS'],
  },
  {
    id: 'iot',
    iconKey: 'cpu',
    title: { vi: 'Hệ thống & IoT', en: 'Systems & IoT' },
    items: ['MQTT', 'EMQX', 'ESP32', 'STM32', 'UART', 'I²C'],
  },
  {
    id: 'languages',
    iconKey: 'code',
    title: { vi: 'Ngôn ngữ lập trình', en: 'Languages' },
    items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'],
  },
  {
    id: 'infra',
    iconKey: 'briefcase',
    title: { vi: 'Hạ tầng & Triển khai', en: 'Server & Delivery' },
    items: ['Docker', 'Docker Compose', 'Nginx', 'Linux', 'AWS EC2', 'Git'],
  },
];

export const services: ServiceItem[] = [
  {
    number: '01',
    title: { vi: 'Kiến trúc Backend & API', en: 'Backend & API Architecture' },
    description: {
      vi: 'Thiết kế và phát triển REST API rõ ràng với NestJS, Spring Boot, FastAPI cùng cơ chế xác thực JWT và phân quyền RBAC.',
      en: 'Design and build clean REST APIs with NestJS, Spring Boot, and FastAPI backed by JWT authentication and RBAC.',
    },
  },
  {
    number: '02',
    title: { vi: 'Thiết kế Database & Caching', en: 'Database Design & Caching' },
    description: {
      vi: 'Chuẩn hóa lược đồ PostgreSQL/MySQL, tối ưu truy vấn TypeORM/JPA và tích hợp Redis tăng tốc độ phản hồi.',
      en: 'Normalize PostgreSQL/MySQL schemas, tune TypeORM/JPA queries, and integrate Redis for responsive operations.',
    },
  },
  {
    number: '03',
    title: { vi: 'Ứng dụng Web & Mobile', en: 'Web & Mobile Applications' },
    description: {
      vi: 'Xây dựng giao diện quản trị React/Next.js và ứng dụng di động React Native kết nối đồng bộ với hệ thống lõi.',
      en: 'Build responsive React/Next.js portals and React Native mobile apps tightly integrated with core services.',
    },
  },
  {
    number: '04',
    title: { vi: 'Hệ thống Realtime & IoT', en: 'Realtime & IoT Systems' },
    description: {
      vi: 'Xây dựng luồng dữ liệu hai chiều độ trễ thấp qua MQTT, EMQX, Socket.IO, SSE và kết nối thiết bị ESP32/STM32.',
      en: 'Engineer low-latency two-way telemetry via MQTT, EMQX, Socket.IO, and SSE connected to ESP32/STM32 devices.',
    },
  },
  {
    number: '05',
    title: { vi: 'Đóng gói Docker & Triển khai', en: 'Docker & Server Deployment' },
    description: {
      vi: 'Container hóa dịch vụ với Docker Compose, cấu hình Nginx reverse proxy và vận hành ổn định trên Linux / AWS EC2.',
      en: 'Containerize services with Docker Compose, configure Nginx reverse proxies, and deploy reliably on Linux / AWS EC2.',
    },
  },
  {
    number: '06',
    title: { vi: 'Số hóa Quy trình & Mentoring', en: 'Workflow Digitization & Mentoring' },
    description: {
      vi: 'Phân tích bài toán nghiệp vụ thực tế thành phần mềm gọn nhẹ, đồng thời hướng dẫn C++, Python và giải thuật.',
      en: 'Translate manual business workflows into dependable software while mentoring C++, Python, and algorithms.',
    },
  },
];

export const timeline: Record<Lang, TimelineStage[]> = {
  vi: [
    {
      stage: 'Giai đoạn 01 · Học vấn',
      period: '2022 — 2026',
      title: 'Đại học Công nghệ TP.HCM (HUTECH)',
      subtitle: 'Chuyên ngành Học máy & Ứng dụng · GPA 3.57 / 4.0',
      bullets: [
        'Nền tảng khoa học máy tính vững chắc với C++, Python, Java, cơ sở dữ liệu và kỹ thuật phần mềm.',
        'Tập trung tư duy phân tích hệ thống và kiến trúc phần mềm bền vững.',
      ],
      tags: ['GPA 3.57 / 4.0', 'Machine Learning & Applications', 'Software Engineering'],
    },
    {
      stage: 'Giai đoạn 02 · Hoạt động & Thành tích',
      period: '2022 — 09/2025',
      title: 'CLB AIoT & Cuộc thi Học thuật',
      subtitle: 'HUTECH AIoT Club · HDBank Hackathon 2025',
      bullets: [
        'CLB AIoT (2022 – 2025): xây dựng nội dung và tài liệu kỹ thuật cho các buổi sinh hoạt chuyên môn.',
        'Sinh viên Xuất sắc hai năm liên tiếp (2023–2024 và 2024–2025).',
        'Top 100 HDBank Hackathon 2025 (09/2025), phối hợp nhóm giải quyết bài toán thực tế dưới áp lực thời gian.',
      ],
      tags: ['CLB AIoT', 'Sinh viên Xuất sắc 2023–2025', 'Top 100 HDBank Hackathon 2025'],
    },
    {
      stage: 'Giai đoạn 03 · Giảng dạy & Chia sẻ',
      period: '2025 — Hiện tại',
      title: 'Trợ giảng Lập trình — TOIDM Education',
      subtitle: 'Python · C++ · Cấu trúc dữ liệu & Giải thuật',
      bullets: [
        'Hướng dẫn thực hành Python, C++, cấu trúc dữ liệu và giải thuật cho học viên.',
        'Rèn phương pháp đọc hiểu lỗi, debug từng bước và trình bày tư duy logic mạch lạc.',
      ],
      tags: ['Python', 'C++', 'DSA', 'Debugging', 'Mentoring'],
    },
    {
      stage: 'Giai đoạn 04 · Thực tập Kỹ thuật',
      period: '04/2026 — 07/2026',
      title: 'Thực tập sinh Kỹ thuật — CTY Cổ phần SYSMAC',
      subtitle: 'Thực nghiệm hệ thống nhúng & điều khiển · Self-Balancing Robot',
      bullets: [
        'Thực nghiệm kiến thức vi điều khiển, giao tiếp ngoại vi và điều khiển động cơ trên phần cứng thực tế.',
        'Xây dựng dự án Self-Balancing Robot (Hoverbot STM32 FOC) sử dụng STM32F411, thuật toán cân bằng LQR/PID và ESP32 làm Web Joystick & Telemetry qua UART.',
      ],
      tags: ['STM32F411', 'ESP32', 'C', 'LQR / PID', 'UART', 'Hoverboard FOC'],
    },
    {
      stage: 'Giai đoạn 05 · Kinh nghiệm sản phẩm',
      period: '11/2025 — Hiện tại',
      title: 'Fullstack & Backend Developer — Nền tảng doanh nghiệp & IoT',
      subtitle: 'NotaryMS · Đất Lành Nông Thịnh · Smart Home IoT',
      bullets: [
        'Đất Lành Nông Thịnh (11/2025 – 05/2026): nền tảng bán hàng đa kho & app tài xế React Native sử dụng NestJS, MySQL, Redis.',
        'NotaryMS (05/2026 – nay): số hóa quy trình công chứng, giảm ~75% thời gian chuẩn bị hồ sơ với NestJS, PostgreSQL & Docker.',
        'Smart Home IoT Platform: kiến trúc điều khiển thiết bị thời gian thực Java 21 / Spring Boot qua MQTT & ESP32.',
      ],
      tags: ['NestJS', 'Spring Boot', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'MQTT'],
    },
  ],
  en: [
    {
      stage: 'Stage 01 · Education',
      period: '2022 — 2026',
      title: 'HUTECH University',
      subtitle: 'Machine Learning & Applications · GPA 3.57 / 4.0',
      bullets: [
        'Computer science foundations across C++, Python, Java, data structures, databases, and software engineering.',
        'Focused on analytical systems thinking and dependable software architecture.',
      ],
      tags: ['GPA 3.57 / 4.0', 'Machine Learning & Applications', 'Software Engineering'],
    },
    {
      stage: 'Stage 02 · Honors & Community',
      period: '2022 — 09/2025',
      title: 'AIoT Club & Academic Competitions',
      subtitle: 'HUTECH AIoT Club · HDBank Hackathon 2025',
      bullets: [
        'AIoT Club (2022–2025): created learning materials and technical sessions for club members.',
        'Outstanding Student for two consecutive academic years (2023–2024 and 2024–2025).',
        'Top 100 at HDBank Hackathon 2025 (09/2025), collaborating on real-world problems under time pressure.',
      ],
      tags: ['AIoT Club', 'Outstanding Student 2023–2025', 'Top 100 HDBank Hackathon 2025'],
    },
    {
      stage: 'Stage 03 · Teaching & Mentoring',
      period: '2025 — Present',
      title: 'Programming Teaching Assistant — TOIDM Education',
      subtitle: 'Python · C++ · Data Structures & Algorithms',
      bullets: [
        'Guided hands-on Python, C++, data structures, and algorithms practice.',
        'Helped students read errors, debug step by step, and express logic clearly.',
      ],
      tags: ['Python', 'C++', 'DSA', 'Debugging', 'Mentoring'],
    },
    {
      stage: 'Stage 04 · Engineering Internship',
      period: '04/2026 — 07/2026',
      title: 'Engineering Intern — SYSMAC Joint Stock Company',
      subtitle: 'Embedded & Control Systems Lab · Self-Balancing Robot',
      bullets: [
        'Applied microcontroller fundamentals, peripheral communication, and motor control on real hardware.',
        'Built a high-power Self-Balancing Robot (Hoverbot STM32 FOC) powered by STM32F411 with LQR/PID balancing control and an ESP32 Web Joystick & Telemetry bridge over UART.',
      ],
      tags: ['STM32F411', 'ESP32', 'C', 'LQR / PID', 'UART', 'Hoverboard FOC'],
    },
    {
      stage: 'Stage 05 · Production Engineering',
      period: '11/2025 — Present',
      title: 'Fullstack & Backend Developer — Business Platforms & IoT',
      subtitle: 'NotaryMS · Đất Lành Nông Thịnh · Smart Home IoT',
      bullets: [
        'Đất Lành Nông Thịnh (11/2025 – 05/2026): multi-warehouse commerce & React Native driver app powered by NestJS, MySQL & Redis.',
        'NotaryMS (05/2026 – Present): digitized notary workflows, reducing document prep time by ≈75% with NestJS, PostgreSQL & Docker.',
        'Smart Home IoT Platform: real-time Java 21 / Spring Boot device control architecture over MQTT & ESP32.',
      ],
      tags: ['NestJS', 'Spring Boot', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'MQTT'],
    },
  ],
};

export const dictionary = {
  vi: {
    metaTitle: 'Nguyễn Xuân Việt · Portfolio',
    metaDescription:
      'Portfolio cá nhân của Nguyễn Xuân Việt — lập trình viên Fullstack thiên về Backend xây dựng API đáng tin cậy và phần mềm thực tế với NestJS, Spring Boot, PostgreSQL và React.',
    nav: [
      { label: 'Trang chủ', href: '#home', id: 'home' },
      { label: 'Giới thiệu', href: '#about', id: 'about' },
      { label: 'Dự án', href: '#projects', id: 'projects' },
      { label: 'Chuyên môn', href: '#expertise', id: 'expertise' },
      { label: 'Liên hệ', href: '#contact', id: 'contact' },
    ],
    heroBadges: ['03+ Hệ thống vận hành thật', 'GPA 3.57 · Top 100 Hackathon'],
    heroGreeting: 'Xin chào, tôi là',
    heroName: 'Nguyễn Xuân Việt',
    heroLead:
      'Lập trình viên Fullstack thiên về Backend. Mình thiết kế API rõ ràng với NestJS & Spring Boot, chuẩn hóa dữ liệu PostgreSQL/Redis và hoàn thiện giao diện React giúp đội ngũ vận hành nhanh và chính xác hơn.',
    heroCtaPrimary: 'Liên hệ',
    heroCtaSecondary: 'Xem dự án',
    heroRoleEyebrow: 'BACKEND-FOCUSED',
    heroRoleLine1: 'FULLSTACK',
    heroRoleLine2: 'DEVELOPER',
    scrollDown: 'CUỘN XUỐNG',
    aboutEyebrow: '// GIỚI THIỆU',
    aboutTitlePrefix: 'VỀ',
    aboutTitleAccent: 'TÔI.',
    aboutRoleTag: 'Backend Developer,\nProblem Solver.',
    aboutLead:
      'Sinh viên năm cuối ngành Học máy và Ứng dụng tại Đại học Công nghệ TP.HCM (HUTECH), đam mê xây dựng hệ thống phần mềm vận hành ổn định từ cơ sở dữ liệu, API cho đến giao diện người dùng.',
    aboutSubLead:
      'Mình đã trực tiếp triển khai nền tảng số hóa công chứng và thương mại đa kho thực tế, đồng thời là trợ giảng C++, Python và giải thuật tại TOIDM Education.',
    aboutStats: [
      { value: '03+', label: 'HỆ THỐNG THỰC TẾ' },
      { value: '≈75%', label: 'GIẢM THỜI GIAN HỒ SƠ' },
      { value: '3.57', label: 'GPA TẠI HUTECH' },
    ],
    languagesLabel: 'NGÔN NGỮ',
    languages: [
      { name: 'Tiếng Việt', level: 'Bản ngữ · 100%', percent: 100 },
      { name: 'English', level: 'Đọc tài liệu & Giao tiếp kỹ thuật', percent: 78 },
    ],
    skillsEyebrow: '// KỸ NĂNG',
    skillsTitle: 'Kỹ năng & Công nghệ',
    projectsEyebrow: '// DỰ ÁN',
    projectsTitle: 'Dự án tiêu biểu',
    projectDetailBtn: 'Chi tiết',
    timelineEyebrow: '// HÀNH TRÌNH',
    timelineTitle: 'Kinh nghiệm & Học vấn',
    servicesEyebrow: '// DỊCH VỤ',
    servicesTitle: 'Cách tôi có thể hỗ trợ',
    contactEyebrow: '// HÃY CÙNG HỢP TÁC',
    contactTitle: 'Liên hệ',
    contactPanelTitle: 'Trao đổi về dự án hoặc cơ hội hợp tác',
    contactPanelDesc:
      'Mình đang tìm kiếm cơ hội Fresher / Junior Backend hoặc Fullstack Developer. Hãy nhắn tin trực tiếp hoặc kết nối qua các kênh bên dưới.',
    emailLabel: 'EMAIL',
    githubLabel: 'GITHUB',
    linkedinLabel: 'LINKEDIN',
    locationLabel: 'ĐỊA ĐIỂM',
    locationValue: 'TP. Hồ Chí Minh, Việt Nam',
    followMe: 'KẾT NỐI',
    form: {
      namePlaceholder: 'Họ và tên của bạn',
      emailPlaceholder: 'Email của bạn',
      topicPlaceholder: 'Chủ đề trao đổi (ví dụ: Tuyển dụng / Dự án)',
      messagePlaceholder: 'Nội dung lời nhắn...',
      submit: 'Gửi lời nhắn',
      submitting: 'Đang gửi lời nhắn...',
      openMailClient: 'Mở ứng dụng Email',
      successTitle: 'Đã gửi lời nhắn thành công!',
      successDesc:
        'Cảm ơn bạn đã liên hệ. Tin nhắn của bạn đã được chuyển thẳng tới hộp thư của mình — mình sẽ phản hồi trong thời gian sớm nhất.',
      sendAnother: 'Gửi tin nhắn khác',
      submitError:
        'Không thể gửi trực tiếp lúc này. Bạn có thể thử lại hoặc mở ứng dụng Email đã điền sẵn nội dung bên dưới.',
      activationRequired:
        'Form chưa được kích hoạt: hãy mở hộp thư của chủ trang và bấm nút "Activate Form" trong email từ FormSubmit, sau đó gửi lại.',
      errors: {
        nameRequired: 'Vui lòng nhập họ tên (ít nhất 2 ký tự).',
        emailInvalid: 'Vui lòng nhập email hợp lệ.',
        topicRequired: 'Vui lòng nhập chủ đề (ít nhất 3 ký tự).',
        messageRequired: 'Vui lòng nhập nội dung ít nhất 10 ký tự.',
      },
    },
    footer: 'Thiết kế & phát triển bởi Nguyễn Xuân Việt.',
    backToTop: 'Lên đầu trang',
    modal: {
      close: 'Đóng',
      highlights: 'Điểm nổi bật & Kiến trúc',
      visit: 'Mở liên kết dự án',
      source: 'Xem mã nguồn',
    },
  },
  en: {
    metaTitle: 'Viet Xuan Nguyen · Portfolio',
    metaDescription:
      'Portfolio of Viet Xuan Nguyen — a backend-focused full-stack developer building dependable APIs and practical software products with NestJS, Spring Boot, PostgreSQL, and React.',
    nav: [
      { label: 'Home', href: '#home', id: 'home' },
      { label: 'About', href: '#about', id: 'about' },
      { label: 'Projects', href: '#projects', id: 'projects' },
      { label: 'Expertise', href: '#expertise', id: 'expertise' },
      { label: 'Contact', href: '#contact', id: 'contact' },
    ],
    heroBadges: ['03+ Production Systems', 'GPA 3.57 · Top 100 Hackathon'],
    heroGreeting: "Hello, I'm",
    heroName: 'Viet Xuan Nguyen',
    heroLead:
      'A backend-focused fullstack developer building clean NestJS & Spring Boot APIs, reliable PostgreSQL/Redis data models, and responsive React interfaces that help teams operate faster and with fewer errors.',
    heroCtaPrimary: 'Get in touch',
    heroCtaSecondary: 'View projects',
    heroRoleEyebrow: 'BACKEND-FOCUSED',
    heroRoleLine1: 'FULLSTACK',
    heroRoleLine2: 'DEVELOPER',
    scrollDown: 'SCROLL DOWN',
    aboutEyebrow: '// ABOUT',
    aboutTitlePrefix: 'ABOUT',
    aboutTitleAccent: 'ME.',
    aboutRoleTag: 'Backend Developer,\nProblem Solver.',
    aboutLead:
      'Machine Learning & Applications student at HUTECH University in Ho Chi Minh City, focused on building dependable software end to end — from data schemas and APIs to clean user interfaces.',
    aboutSubLead:
      'I have shipped production platforms for notary offices and multi-warehouse commerce, while mentoring C++, Python, and Data Structures & Algorithms at TOIDM Education.',
    aboutStats: [
      { value: '03+', label: 'PRODUCTION SYSTEMS' },
      { value: '≈75%', label: 'FASTER CASE PREP' },
      { value: '3.57', label: 'HUTECH GPA / 4.0' },
    ],
    languagesLabel: 'LANGUAGES',
    languages: [
      { name: 'Vietnamese', level: 'Native · 100%', percent: 100 },
      { name: 'English', level: 'Technical Reading & Communication', percent: 78 },
    ],
    skillsEyebrow: '// SKILLS',
    skillsTitle: 'Skills & Technologies',
    projectsEyebrow: '// PROJECTS',
    projectsTitle: 'Featured Projects',
    projectDetailBtn: 'Details',
    timelineEyebrow: '// JOURNEY',
    timelineTitle: 'Experience & Education',
    servicesEyebrow: '// SERVICES',
    servicesTitle: 'How I Can Help',
    contactEyebrow: "// LET'S WORK TOGETHER",
    contactTitle: 'Contact',
    contactPanelTitle: "Let's talk about your project",
    contactPanelDesc:
      'Currently open to Fresher / Junior Backend or Fullstack Developer roles. Send a message below or connect through my direct channels.',
    emailLabel: 'EMAIL',
    githubLabel: 'GITHUB',
    linkedinLabel: 'LINKEDIN',
    locationLabel: 'LOCATION',
    locationValue: 'Ho Chi Minh City, Vietnam',
    followMe: 'FOLLOW ME',
    form: {
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email',
      topicPlaceholder: 'Subject (e.g. Role / Collaboration)',
      messagePlaceholder: 'Your message...',
      submit: 'Send message',
      submitting: 'Sending message...',
      openMailClient: 'Open in Email App',
      successTitle: 'Message sent!',
      successDesc:
        'Thank you for reaching out. Your message has been delivered directly to my inbox — I will get back to you as soon as possible.',
      sendAnother: 'Send another message',
      submitError:
        'Unable to send directly right now. Please try again or open your pre-filled email client below.',
      activationRequired:
        'This contact endpoint needs one-time activation: open the owner inbox, click "Activate Form" in the FormSubmit email, and try again.',
      errors: {
        nameRequired: 'Please enter your name (at least 2 characters).',
        emailInvalid: 'Please enter a valid email address.',
        topicRequired: 'Please enter a subject (at least 3 characters).',
        messageRequired: 'Please enter a message of at least 10 characters.',
      },
    },
    footer: 'Designed & built by Viet Xuan Nguyen.',
    backToTop: 'Back to top',
    modal: {
      close: 'Close',
      highlights: 'Key highlights & Architecture',
      visit: 'Open project link',
      source: 'View source',
    },
  },
} as const;
