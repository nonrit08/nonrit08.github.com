export type Lang = 'en' | 'th'

export interface TechCategory {
  category: string
  /** core = ใช้งานจริงเป็นหลัก, familiar = เคยใช้งานเบื้องต้น */
  items: { name: string; level: 'core' | 'familiar' }[]
}

export interface Job {
  role: string
  company: string
  period: string
  points: string[]
}

export interface Content {
  nav: { experience: string; skills: string; education: string }
  hero: { role: string; tagline: string; stats: string[]; ctaPrimary: string; ctaSecondary: string }
  highlights: { title: string; items: { metric: string; text: string }[] }
  skills: { title: string; core: string; familiar: string; also: string; groups: TechCategory[] }
  experience: { title: string; jobs: Job[] }
  education: { title: string; degree: string; faculty: string; school: string; period: string }
  languages: { title: string; items: { name: string; level: string }[]; client: string }
}

const skillGroups = (t: {
  backend: string; database: string; api: string; testing: string; jobs: string
  monitoring: string; devops: string; frontend: string; ai: string; basic: string
}): TechCategory[] => [
  { category: t.backend, items: [
    { name: 'Ruby', level: 'core' }, { name: 'Ruby on Rails', level: 'core' } ] },
  { category: t.database, items: [
    { name: 'PostgreSQL', level: 'core' }, { name: 'Indexing', level: 'core' },
    { name: 'N+1 optimization', level: 'core' } ] },
  { category: t.api, items: [
    { name: 'REST', level: 'core' }, { name: 'GraphQL', level: 'familiar' },
    { name: 'Stripe', level: 'familiar' }, { name: 'KYC', level: 'familiar' } ] },
  { category: t.testing, items: [
    { name: 'Unit testing', level: 'core' }, { name: 'RSpec', level: 'familiar' },
    { name: 'Minitest', level: 'familiar' }, { name: 'Capybara', level: 'familiar' } ] },
  { category: t.jobs, items: [
    { name: 'Sidekiq', level: 'familiar' }, { name: 'Redis', level: 'familiar' } ] },
  { category: t.monitoring, items: [
    { name: 'Rollbar', level: 'core' }, { name: 'AWS', level: 'core' },
    { name: 'Sentry', level: 'familiar' } ] },
  { category: t.devops, items: [
    { name: 'Docker', level: 'core' }, { name: 'GitHub CI/CD', level: 'core' } ] },
  { category: t.frontend, items: [
    { name: 'JavaScript', level: 'core' }, { name: 'Turbo', level: 'core' },
    { name: 'Stimulus', level: 'core' } ] },
  { category: t.ai, items: [
    { name: 'AI agent features', level: 'core' }, { name: 'Claude Skills', level: 'core' },
    { name: 'MCP', level: 'core' } ] },
  { category: t.basic, items: [
    { name: 'TypeScript', level: 'familiar' }, { name: 'Next.js', level: 'familiar' },
    { name: 'Shopify Liquid', level: 'familiar' }, { name: 'LINE LIFF', level: 'familiar' },
    { name: 'LINE Messaging API', level: 'familiar' }, { name: 'Google Apps Script', level: 'familiar' },
    { name: 'Rust', level: 'familiar' }, { name: 'Godot', level: 'familiar' } ] },
]

export const content: Record<Lang, Content> = {
  en: {
    nav: { experience: 'Experience', skills: 'Skills', education: 'Education' },
    hero: {
      role: 'Ruby Developer (Backend)',
      tagline: 'Backend-focused Ruby Developer building web applications with Ruby on Rails and PostgreSQL.',
      stats: ['7+ years of experience', 'Ruby on Rails · PostgreSQL'],
      ctaPrimary: 'View experience', ctaSecondary: 'Contact',
    },
    highlights: {
      title: 'Highlights',
      items: [
        { metric: 'Finance · Blockchain · AI', text: 'Contributed to applications with complex financial management, blockchain transactions, and AI agent features.' },
        { metric: '10s → 2–3s', text: 'Optimized database queries; some query times dropped from about 10 seconds to 2–3 seconds.' },
        { metric: 'Project lead', text: 'Leads selected projects, covering requirements, task allocation, and estimation through to pull requests and deployment.' },
      ],
    },
    skills: {
      title: 'Technical Skills', core: 'Hands-on', familiar: 'Familiar', also: 'Familiar with',
      groups: skillGroups({
        backend: 'Backend', database: 'Database', api: 'APIs and integrations', testing: 'Testing',
        jobs: 'Background jobs', monitoring: 'Monitoring', devops: 'DevOps and tools',
        frontend: 'Frontend', ai: 'AI', basic: 'Basic experience',
      }),
    },
    experience: {
      title: 'Work Experience',
      jobs: [
        {
          role: 'Full-Stack Developer', company: 'SHARKAROO (THAILAND)', period: '2025 – Present',
          points: [
            'Lead selected projects: research and define requirements, plan tasks, and assign work to team members.',
            'Manage workload and estimate development time to deliver web applications on schedule.',
            'Oversee web application deployments and handle pull requests before features are merged into the main branch.',
            'Optimize database queries regularly, including fixing N+1 queries and adding indexes.',
            'Explore new technologies and tools to bring fresh ideas into development work.',
          ],
        },
        {
          role: 'Junior Developer', company: 'Nuxos Consulting', period: '2019 – 2025',
          points: [
            'Developed web applications and new features with the team to meet client requirements.',
            'Maintained and improved both backend and frontend of web applications.',
            'Optimized database queries regularly, including fixing N+1 queries and adding indexes.',
            'Investigated issues reported by clients and proposed system improvements.',
            'Improved application performance, stability, and protection against security vulnerabilities.',
            'Wrote unit tests and test cases covering core functions and possible scenarios.',
          ],
        },
      ],
    },
    education: {
      title: 'Education',
      degree: 'B.Sc. in Applied Computer Science',
      faculty: 'Department of Mathematics, Faculty of Science',
      school: "King Mongkut's University of Technology Thonburi (KMUTT)",
      period: '2015 – 2018',
    },
    languages: {
      title: 'Languages',
      items: [
        { name: 'Thai', level: 'Native' },
        { name: 'English', level: 'General working level' },
        { name: 'Japanese', level: 'Basic' },
      ],
      client: 'Experience working with French clients',
    },
  },
  th: {
    nav: { experience: 'ประสบการณ์', skills: 'ทักษะ', education: 'การศึกษา' },
    hero: {
      role: 'Ruby Developer (Backend)',
      tagline: 'Ruby Developer สาย Backend พัฒนา Web Application ด้วย Ruby on Rails และ PostgreSQL',
      stats: ['ประสบการณ์กว่า 7 ปี', 'Ruby on Rails · PostgreSQL'],
      ctaPrimary: 'ดูประสบการณ์', ctaSecondary: 'ติดต่อ',
    },
    highlights: {
      title: 'จุดเด่น',
      items: [
        { metric: 'การเงิน · Blockchain · AI', text: 'มีส่วนร่วมพัฒนาระบบจัดการการเงินที่ซับซ้อน ระบบที่มีธุรกรรมบน Blockchain และฟีเจอร์ AI Agent' },
        { metric: '10 วิ → 2–3 วิ', text: 'ปรับปรุง Database Query เช่น ลดเวลาของบาง Query จากประมาณ 10 วินาที เหลือ 2–3 วินาที' },
        { metric: 'หัวหน้างาน', text: 'ดูแลตั้งแต่สรุปความต้องการ แจกจ่ายงาน ประเมินเวลา ไปจนถึงจัดการ Pull Request และ Deploy ในบางโปรเจกต์' },
      ],
    },
    skills: {
      title: 'ทักษะทางเทคนิค', core: 'ใช้งานจริง', familiar: 'เคยใช้งานเบื้องต้น', also: 'เคยใช้งานเบื้องต้น',
      groups: skillGroups({
        backend: 'Backend', database: 'ฐานข้อมูล', api: 'API และการเชื่อมต่อ', testing: 'Testing',
        jobs: 'Background Jobs', monitoring: 'Monitoring', devops: 'DevOps และเครื่องมือ',
        frontend: 'Frontend', ai: 'AI', basic: 'ประสบการณ์เบื้องต้น',
      }),
    },
    experience: {
      title: 'ประสบการณ์การทำงาน',
      jobs: [
        {
          role: 'Full-Stack Developer', company: 'SHARKAROO (THAILAND)', period: '2025 – ปัจจุบัน',
          points: [
            'เป็นหัวหน้างานในบางโปรเจกต์ ค้นคว้าและสรุปความต้องการ วางแผน และแจกจ่ายงานให้ทีม',
            'ควบคุมปริมาณงานและประเมินเวลาพัฒนา เพื่อส่งมอบ Web Application ตามกำหนด',
            'ดูแลการ Deploy และจัดการ Pull Request ก่อนรวมฟีเจอร์ใหม่เข้า Branch หลัก',
            'ปรับปรุง Database Query เป็นประจำ รวมถึงแก้ปัญหา N+1 และเพิ่ม Index',
            'ศึกษาเทคโนโลยีและเครื่องมือใหม่ เพื่อนำแนวคิดมาใช้ในการพัฒนา',
          ],
        },
        {
          role: 'Junior Developer', company: 'Nuxos Consulting', period: '2019 – 2025',
          points: [
            'ร่วมกับทีมพัฒนา Web Application และฟีเจอร์ใหม่ตามความต้องการของลูกค้า',
            'ดูแลและปรับปรุงทั้ง Frontend และ Backend',
            'ปรับปรุง Database Query เป็นประจำ รวมถึงแก้ปัญหา N+1 และเพิ่ม Index',
            'ตรวจสอบปัญหาที่ลูกค้าแจ้ง และเสนอแนวทางปรับปรุงระบบ',
            'ปรับปรุงประสิทธิภาพ ความเสถียร และการป้องกันช่องโหว่ของระบบ',
            'เขียน Unit Test และ Test Case ครอบคลุมการทำงานพื้นฐานและกรณีที่เป็นไปได้',
          ],
        },
      ],
    },
    education: {
      title: 'การศึกษา',
      degree: 'ปริญญาตรี สาขาวิชาวิทยาการคอมพิวเตอร์ประยุกต์',
      faculty: 'ภาควิชาคณิตศาสตร์ คณะวิทยาศาสตร์',
      school: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)',
      period: '2015 – 2018',
    },
    languages: {
      title: 'ภาษา',
      items: [
        { name: 'ภาษาไทย', level: 'ภาษาแม่' },
        { name: 'ภาษาอังกฤษ', level: 'ระดับใช้งานทั่วไป' },
        { name: 'ภาษาญี่ปุ่น', level: 'เบื้องต้น' },
      ],
      client: 'มีประสบการณ์ทำงานกับลูกค้าชาวฝรั่งเศส',
    },
  },
}
