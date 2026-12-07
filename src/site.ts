import { getCollection } from 'astro:content';

export const languages = ['en', 'de'] as const;
export type Language = (typeof languages)[number];
export type Collection = 'projects' | 'blog';
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (path: string) => base + '/' + path;
export const url = (lang: Language, path = '') => asset(lang + '/' + (path ? path + '/' : ''));
export const entries = async (type: Collection, lang: Language) =>
  (await getCollection(type))
    .filter(({ id, data }) => id.startsWith(lang + '/') && !('draft' in data && data.draft))
    .sort((a, b) => a.data.order - b.data.order);
export const slug = (id: string) => id.split('/').at(-1)!;
export const minutes = (body?: string) =>
  Math.max(1, Math.ceil((body?.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length ?? 0) / 220));

export const tags = {
  en: { security: 'Security', support: 'IT support', programming: 'Programming', career: 'Career', learning: 'Learning' },
  de: { security: 'IT-Sicherheit', support: 'IT-Support', programming: 'Programmierung', career: 'Beruflicher Weg', learning: 'Lernen' },
};

export const copy = {
  en: {
    nav: [['', 'Overview'], ['about', 'About'], ['projects', 'Projects'], ['blog', 'Blog'], ['skills', 'Skills']],
    contact: 'Contact', privacy: 'Privacy policy', imprint: 'Legal notice', skip: 'Skip to content',
    theme: 'Color theme', system: 'System', light: 'Light', dark: 'Dark',
    title: 'Cybersecurity & IT support', name: 'Ahmad Abdullah',
    kicker: 'CYBERSECURITY & IT OPERATIONS',
    position: 'I’m a cybersecurity student with hands-on experience in Tier 2 and Tier 3 IT support, vulnerability management, and security awareness.',
    projects: 'View projects', cv: 'Download CV', region: 'Germany',
    profileTitle: 'At a glance', profile: [
      ['Current role', 'Cybersecurity trainee at Rhenus Logistics'],
      ['Education', 'Dual-study cybersecurity program at FOM'],
      ['Languages', 'Arabic, English, German'],
      ['Based in', 'Germany · Open to relocation'],
    ],
    selected: 'Selected projects', allProjects: 'All projects', details: 'Read case study', articles: 'Latest writing',
    allPosts: 'All posts', read: 'Read article', mins: 'min read',
    skillsTitle: 'What I work with', allSkills: 'All skills', cta: 'Let’s talk about your team',
    ctaText: 'I’m interested in IT support escalation and security roles, including international opportunities.',
    contactAction: 'Get in touch', linkedin: 'LinkedIn',
    projectsIntro: 'Case studies from my work, internship, and coursework. I describe my role, decisions, and lessons while keeping workplace details private.',
    blogIntro: 'Practical notes on security operations, escalated support, and what I’m learning along the way.',
    filter: 'Filter by topic', all: 'All topics', search: 'Search articles', searchHint: 'Search titles, summaries, and articles', empty: 'No entries match your search.',
    resultCount: 'Results', back: 'Back to', checklist: 'Troubleshooting checklist', pdf: 'Download checklist (PDF)',
  },
  de: {
    nav: [['', 'Übersicht'], ['about', 'Über mich'], ['projects', 'Projekte'], ['blog', 'Blog'], ['skills', 'Kenntnisse']],
    contact: 'Kontakt', privacy: 'Datenschutzerklärung', imprint: 'Impressum', skip: 'Zum Inhalt springen',
    theme: 'Farbschema', system: 'System', light: 'Hell', dark: 'Dunkel',
    title: 'IT-Sicherheit & IT-Support', name: 'Ahmad Abdullah',
    kicker: 'IT-SICHERHEIT & IT-BETRIEB',
    position: 'Ich studiere Cyber Security und bringe Praxis im 2nd- und 3rd-Level-Support, im Schwachstellenmanagement und in der Sensibilisierung für IT-Sicherheit mit.',
    projects: 'Projekte ansehen', cv: 'Lebenslauf herunterladen', region: 'Deutschland',
    profileTitle: 'Auf einen Blick', profile: [
      ['Aktuelle Tätigkeit', 'Dualer Student im Bereich IT-Sicherheit bei Rhenus Logistics'],
      ['Studium', 'Duales Studium Cyber Security an der FOM'],
      ['Sprachen', 'Arabisch, Englisch, Deutsch'],
      ['Standort', 'Deutschland · Offen für einen Umzug'],
    ],
    selected: 'Ausgewählte Projekte', allProjects: 'Alle Projekte', details: 'Fallstudie lesen', articles: 'Neueste Beiträge',
    allPosts: 'Alle Beiträge', read: 'Beitrag lesen', mins: 'Min. Lesezeit',
    skillsTitle: 'Womit ich arbeite', allSkills: 'Alle Kenntnisse', cta: 'Lernen wir uns kennen',
    ctaText: 'Ich interessiere mich für Eskalationssupport und IT-Sicherheitsaufgaben, auch im internationalen Umfeld.',
    contactAction: 'Kontakt aufnehmen', linkedin: 'LinkedIn',
    projectsIntro: 'Fallstudien aus meiner Berufspraxis, meinem Praktikum und meiner Ausbildung. Ich beschreibe meine Aufgaben, Entscheidungen und Erkenntnisse. Betriebliche Details bleiben vertraulich.',
    blogIntro: 'Praxisnotizen über IT-Sicherheit, eskalierte Supportfälle und meinen beruflichen Lernweg.',
    filter: 'Nach Thema filtern', all: 'Alle Themen', search: 'Beiträge durchsuchen', searchHint: 'Titel, Zusammenfassungen und Beiträge durchsuchen', empty: 'Keine passenden Einträge gefunden.',
    resultCount: 'Ergebnisse', back: 'Zurück zu', checklist: 'Checkliste zur Fehleranalyse', pdf: 'Checkliste herunterladen (PDF)',
  },
} as const;
