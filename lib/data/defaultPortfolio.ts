import type { CredentialItem, PortfolioProject, ProfileConfig, ToolkitGroup } from '@/types/portfolio';

export const DEFAULT_PROFILE: ProfileConfig = {
  firstNameEn: "EMAD'ADIN",
  lastNameEn: 'AL-YNAEY',
  firstNameAr: 'عماد الدين',
  lastNameAr: 'اليانعي',
  roleEn: 'FOUNDER & ARCHITECT OF ASAAS (أساس) • SENIOR SYSTEMS ARCHITECT & AI ENGINEER',
  roleAr: 'مؤسس ومعماري منصة أساس • مهندس أنظمة أول وذكاء اصطناعي',
  manifestoEn: 'TRANSFORMING COMPLEX IDEAS INTO INTELLIGENT, DECISIVE ARCHITECTURES.',
  manifestoAr: 'نحوّل الأفكار المعقدة والبيانات المؤسسية إلى معماريات ذكية وقرارات حاسمة.',
  ctaHeadlineEn: "LET'S ENGINEER THE EXTRAORDINARY",
  ctaHeadlineAr: 'لنصنع معاً معمارية استثنائية',
  portraitSrc: 'https://raw.githubusercontent.com/emadadin20/emadadin20/main/assets/emadadin-hero-portrait.svg',
  websiteUrl: 'https://ai-asaas.com',
  githubUrl: 'https://github.com/emadadin20',
  linkedinUrl: 'https://linkedin.com',
  whatsappUrl: 'https://wa.me/967773774428',
  email: 'emadadin17@gmail.com'
};

export const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    slug: 'asaas-platform-ecosystem',
    index: '01',
    category: 'erp',
    title: { en: 'ASAAS PLATFORM ECOSYSTEM', ar: 'منظومة منصة أساس (ASAAS ERP)' },
    tagline: {
      en: 'Next-generation business ERP suite with AI copilot and automated multi-tenant workflows (asaas-platform, asaas-estates, asaas-cars, agentic-ai-core).',
      ar: 'منظومة ERP مؤسسية من الجيل الجديد مدعومة بمساعد ذكاء اصطناعي وأتمتة متعددة المستأجرين (العقارات، السيارات، ونواة الوكلاء الأذكياء).'
    },
    stack: ['Next.js', 'React', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Multi-Tenant ERP'],
    githubUrl: 'https://github.com/emadadin20/emadadin20',
    liveUrl: 'https://ai-asaas.com',
    imageUrl: 'https://raw.githubusercontent.com/emadadin20/emadadin20/main/assets/tech-constellation-v2.svg',
    metrics: [
      { label: 'ERP Modules', value: '12+' },
      { label: 'ACID', value: '100%' },
      { label: 'Tenancy', value: 'Multi' }
    ],
    problem: {
      en: 'Enterprises struggled with disconnected legacy ERPs and manual operational workflows across estates, automotive, and core operations.',
      ar: 'عانت المؤسسات من أنظمة ERP تقليدية متفرقة وإجراءات تشغيلية يدوية بين قطاعات العقارات والسيارات والإدارة.'
    },
    solution: {
      en: 'Architected ASAAS — an intelligent multi-tenant ERP ecosystem integrating AI copilot workflows and strict ACID transactional compliance.',
      ar: 'هندسة منصة أساس كمنظومة ERP ذكية متعددة المستأجرين تدمج مساعد الذكاء الاصطناعي والتزام ACID بنسبة 100%.'
    }
  },
  {
    slug: 'autonomous-multi-agent-systems',
    index: '02',
    category: 'ai',
    title: { en: 'AUTONOMOUS MULTI-AGENT SYSTEMS', ar: 'أنظمة الوكلاء المستقلين (Agentic AI)' },
    tagline: {
      en: 'Intelligent task delegation, vector knowledge retrieval (RAG), real-time memory persistence, and tool-calling APIs.',
      ar: 'توزيع ذكي للمهام، استرجاع معرفي عبر المتجهات RAG، ذاكرة فورية مستمرة، وواجهات استدعاء الأدوات للوكلاء.'
    },
    stack: ['Python', 'LangGraph', 'LLM APIs', 'Vector DB', 'Redis', 'NLP', 'Task Agents'],
    githubUrl: 'https://github.com/emadadin20/emadadin20',
    imageUrl: 'https://raw.githubusercontent.com/emadadin20/emadadin20/main/assets/project-agents-v2.svg',
    metrics: [
      { label: 'Workflows', value: '35+' },
      { label: 'RAG Accuracy', value: '94%' },
      { label: 'Throughput', value: '4x' }
    ],
    problem: {
      en: 'Complex enterprise documents and multi-step reasoning tasks overwhelmed single-prompt LLM pipelines.',
      ar: 'واجهت خطوط النماذج اللغوية التقليدية صعوبة في معالجة المستندات المؤسسية المعقدة والمهام متعددة الخطوات.'
    },
    solution: {
      en: 'Built multi-agent graph orchestration with LangGraph, vector search, Redis memory, and deterministic tool-calling.',
      ar: 'بناء تنسيق شبكي متعدد الوكلاء عبر LangGraph وقواعد المتجهات وذاكرة Redis مع دقة استرجاع 94%.'
    }
  },
  {
    slug: 'high-concurrency-cloud-architecture',
    index: '03',
    category: 'cloud',
    title: { en: 'HIGH-CONCURRENCY CLOUD ARCHITECTURE', ar: 'معمارية السحابة عالية التزامن' },
    tagline: {
      en: 'Scalable event-driven microservices engineered for high throughput, connection pooling, horizontal worker scaling, and zero data loss.',
      ar: 'خدمات مصغّرة قابلة للتوسع موجهة بالأحداث لتحقيق أعلى معدل معالجة واستجابة فورية دون فقدان أي بيانات.'
    },
    stack: ['FastAPI', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Redis', 'Microservices'],
    githubUrl: 'https://github.com/emadadin20/emadadin20',
    imageUrl: 'https://raw.githubusercontent.com/emadadin20/emadadin20/main/assets/project-backends-v2.svg',
    metrics: [
      { label: 'ACID', value: '100%' },
      { label: 'Concurrent', value: '10k+' },
      { label: 'p99 Latency', value: '<15ms' }
    ],
    problem: {
      en: 'High-volume enterprise backends suffered from lock contention, tail latency spikes, and fragile synchronous calls.',
      ar: 'عانت الخوادم المؤسسية ذات الضغط العالي من بطء الاستجابة وتعارض العمليات تحت الأحمال المتزامنة.'
    },
    solution: {
      en: 'Engineered asynchronous event-driven microservices with connection pooling and horizontal worker scaling under 15ms p99.',
      ar: 'تصميم خدمات مصغرة غير متزامنة مع توزيع أفقي للعمال واستجابة أقل من 15 مللي ثانية لـ 10 آلاف طلب متزامن.'
    }
  }
];

export const DEFAULT_TOOLKIT: ToolkitGroup[] = [
  { index: '01', title: { en: 'Languages', ar: 'لغات البرمجة' }, items: ['Python', 'TypeScript', 'Java', 'C++', 'SQL', '8086 Assembly', 'Shell'] },
  { index: '02', title: { en: 'AI & Agentic Systems', ar: 'الذكاء والوكلاء المستقلون' }, items: ['Autonomous Agents', 'RAG', 'LangGraph', 'LLMs', 'Prompt Eng', 'Vector Search'] },
  { index: '03', title: { en: 'Backend & APIs', ar: 'الخوادم والواجهات البرمجية' }, items: ['FastAPI', 'Node.js', 'REST APIs', 'GraphQL', 'Microservices', 'JWT / Auth'] },
  { index: '04', title: { en: 'Frontend & ERPs', ar: 'الواجهات وأنظمة ERP' }, items: ['React', 'Next.js', 'Tailwind CSS', 'JavaFX', 'Asaas Estates & Cars ERP'] },
  { index: '05', title: { en: 'Data & Infrastructure', ar: 'البيانات والبنية التحتية' }, items: ['PostgreSQL', 'Redis', 'Docker', 'Compose', 'AWS', 'MongoDB', 'Oracle DB'] },
  { index: '06', title: { en: 'Architecture & Systems', ar: 'المعمارية والأنظمة' }, items: ['System Design', 'ACID', 'Event-Driven', 'Multi-Tenant', 'Mentorship (50+ Engineers)'] }
];

export const DEFAULT_CREDENTIALS: CredentialItem[] = [
  { id: 'c1', title: { en: 'Founder & Lead Architect — ASAAS', ar: 'مؤسس ومعماري منصة أساس (ASAAS)' }, issuer: 'ai-asaas.com', year: '2026', badge: 'FOUNDER' },
  { id: 'c2', title: { en: 'Yemen AI Summit 2026 Contributor', ar: 'مساهم في قمة اليمن للذكاء الاصطناعي 2026' }, issuer: 'Yemen AI Summit', year: '2026', badge: 'AI 2026' },
  { id: 'c3', title: { en: '35+ Enterprise Solutions Delivered', ar: 'إنجاز أكثر من 35 حلاً مؤسسياً' }, issuer: 'Enterprise Delivery', year: '2026', badge: '35+ SHIPPED' },
  { id: 'c4', title: { en: '50+ Engineers Mentored & Trained', ar: 'توجيه وتدريب أكثر من 50 مهندساً' }, issuer: 'Technical Mentorship', year: '2026', badge: '50+ MINDS' }
];
