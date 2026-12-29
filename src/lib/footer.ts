import type { Locale } from '../../shared/site'
import { collectionHref, href, route, translations } from './site'
import { groups } from './footer-topics'

type Link = { label: string; url: string }
type Group = { title: string; links: Link[] }
type Section = {
  title: string
  groups: Group[]
}

export function footerDirectory(lang: Locale) {
  const { footer: f, navbar } = translations(lang)
  const categories = f.categories
  const sheetUrl = (slug: string) => 'https://labex.io' + collectionHref(lang, slug)
  const lab = (label: string, slug = '') => ({
    label, url: 'https://labex.io/' + route(lang, slug),
  })
  const siteSheets: Record<string, Link> = {
    'linux-commands': { label: navbar.linux, url: 'https://linux-commands.labex.io/' + route(lang) },
    python: { label: navbar.cheatsheets, url: href(lang) },
  }
  const sheetNames: Record<string, string> = {
    shell: 'Bash', database: 'SQL', rhel: 'RHEL', golang: 'Go', regex: f.regex,
    'big-o-notation': 'Big O', 'web-development': f.webBasics, datascience: f.analysis,
    cybersecurity: f.securityBasics, subnetting: f.subnet,
  }
  const sheets = groups.map(({ id, items }) => ({
    title: categories[id],
    links: items.map(({ slug, name }) => siteSheets[slug] ?? { label: sheetNames[slug] ?? name, url: sheetUrl(slug) }),
  }))

  // LabEx paths and playgrounds use several aliases that differ from the sheet slugs.
  const names = {
    'ai-engineer': f.aiEngineer, 'claude-code': 'Claude Code',
    linux: 'Linux', shell: 'Shell', rhel: 'RHEL', networking: f.networking,
    devops: 'DevOps', devsecops: 'DevSecOps', git: 'Git', docker: 'Docker', kubernetes: 'Kubernetes',
    ansible: 'Ansible', jenkins: 'Jenkins', aws: 'AWS', cloudflare: 'Cloudflare',
    cybersecurity: categories.cybersecurity, kali: 'Kali Linux', wireshark: 'Wireshark', nmap: 'Nmap', hydra: 'Hydra',
    python: 'Python', go: 'Go', rust: 'Rust', java: 'Java', c: 'C', cpp: 'C++', 'web-development': categories.web,
    database: categories.databases, mysql: 'MySQL', postgresql: 'PostgreSQL', redis: 'Redis',
    mongodb: 'MongoDB', sqlite: 'SQLite', 'data-science': categories.data, bigdata: f.bigData,
    'devops-engineer': f.devopsEngineer, 'cybersecurity-engineer': f.securityEngineer,
    comptia: 'CompTIA', rhcsa: 'RHCSA', 'rhce-enterprise-linux': 'RHCE Linux · EX342',
    'rhce-ansible': 'RHCE Ansible · EX294', lfcs: 'LFCS', cka: 'CKA', ckad: 'CKAD', cks: 'CKS',
    ubuntu: 'Ubuntu', archlinux: 'Arch Linux', bash: 'Bash',
  }
  function directory<T extends Record<string, string>>(prefix: string, titles: T) {
    return (title: string, slugs: (keyof T & string)[]): Group => ({
      title, links: slugs.map(slug => lab(titles[slug], prefix + '/' + slug)),
    })
  }
  const path = directory('learn', names)
  const course = directory('courses', f.courseTitles)
  const journey = directory('linuxjourney/courses', f.journeyTitles)
  const playground = directory('playgrounds', { ...names, linux: f.terminal })
  const sheetsSection: Section = { title: f.cheatsheets, groups: sheets }
  // Roadmaps currently publishes only English and Simplified Chinese editions.
  const roadmapRoot = lang === 'zh' ? 'https://labex.io/zh/roadmaps' : 'https://labex.io/roadmaps'
  const roadmap = (title: string, slugs: (keyof typeof names)[]): Group => ({
    title, links: slugs.map(slug => ({ label: names[slug], url: roadmapRoot + '/' + slug })),
  })
  const roadmaps: Section = {
    title: f.roadmaps,
    groups: [
      roadmap(f.linuxNetwork, ['linux', 'bash', 'networking', 'cybersecurity']),
      roadmap(f.cloud, ['devops', 'git', 'docker', 'kubernetes']),
      roadmap(f.codingAI, ['python', 'data-science', 'ai-engineer', 'claude-code']),
    ],
  }
  const paths: Section = {
    title: f.paths,
    groups: [
      path(f.linuxNetwork, ['linux', 'shell', 'rhel', 'networking']),
      path(f.cloud, ['devops', 'devsecops', 'git', 'docker', 'kubernetes', 'ansible', 'jenkins', 'aws', 'cloudflare']),
      path(f.securityAndTools, ['cybersecurity', 'kali', 'wireshark', 'nmap', 'hydra']),
      path(f.programmingWeb, ['python', 'go', 'rust', 'java', 'c', 'cpp', 'web-development']),
      path(f.dataDB, ['database', 'mysql', 'postgresql', 'redis', 'mongodb', 'sqlite', 'data-science', 'bigdata']),
      path(f.careers, ['devops-engineer', 'cybersecurity-engineer']),
    ],
  }
  const courses: Section = {
    title: f.courses,
    groups: [
      course(categories.linux, ['quick-start-with-linux', 'linux-basic-commands-practice-online', 'shell-for-beginners',
        'powershell-for-beginners', 'linux-networking-fundamentals', 'become-a-junior-system-administrator']),
      course(f.cloud, ['git-for-beginners', 'github-actions-for-beginners', 'docker-for-beginners',
        'kubernetes-for-beginners', 'ansible-for-beginners', 'aws-foundations-for-beginners']),
      course(f.exams, ['cybersecurity-labs-for-beginners', 'kali-linux-for-beginners', 'wireshark-for-beginners',
        'comptia-linux-plus-training-labs', 'rhcsa-practice-exam-01', 'cka-prep']),
      path(f.certs, ['comptia', 'rhcsa', 'rhce-enterprise-linux', 'rhce-ansible', 'lfcs', 'cka', 'ckad', 'cks']),
      course(f.coding, ['quick-start-with-python', 'python-for-beginners', 'java-for-beginners',
        'javascript-for-beginners', 'mysql-for-beginners', 'postgresql-for-beginners']),
    ],
  }
  const linuxJourney: Section = {
    title: 'Linux Journey',
    groups: [
      journey('Grasshopper', ['getting-started', 'command-line', 'text-fu', 'advanced-text-fu',
        'user-management', 'permissions', 'processes', 'packages']),
      journey('Journeyman', ['devices', 'filesystem', 'boot-system', 'kernel', 'init', 'process-utilization', 'logging']),
      journey('Networking Nomad', ['network-sharing', 'network-basics', 'subnetting', 'routing',
        'network-config', 'troubleshooting', 'dns']),
      journey('DevOps', ['docker', 'git', 'docker-compose', 'continuous-integration', 'deployment', 'service-monitoring']),
      journey(categories.cybersecurity, ['security-logs', 'linux-hardening', 'web-security',
        'network-monitoring', 'system-auditing', 'incident-response']),
    ],
  }
  const playgrounds: Section = {
    title: f.playgrounds,
    groups: [
      playground('Linux', ['linux', 'ubuntu', 'kali', 'rhel', 'archlinux']),
      playground(f.shellTools, ['shell', 'bash', 'git', 'docker', 'kubernetes', 'ansible', 'jenkins']),
      playground(f.securityTools, ['nmap', 'wireshark']),
      playground(f.codingData, ['python', 'mysql', 'postgresql', 'mongodb']),
    ],
  }
  const resources: Section = {
    title: f.resourcesAndSupport,
    groups: [
      { title: f.practice, links: [lab(f.labs, 'free-labs'), lab(f.projects, 'projects'), lab(f.exercises, 'exercises'), lab(f.challenges, 'challenges')] },
      { title: f.resources, links: [lab(f.tutorials, 'tutorials'), lab(f.flashcards, 'flashcards'), lab(f.blog, 'blog'), lab(f.forum, 'forum')] },
      { title: f.about, links: [lab(f.labexHome), lab(f.reviews, 'reviews'), lab(f.pricing, 'pricing'), lab(f.teams, 'teams')] },
      { title: f.help, links: [
        { label: f.support, url: 'https://support.labex.io/' },
        { label: f.contact, url: 'mailto:info@labex.io' },
        { label: f.updates, url: 'https://changelog.labex.io/' },
      ] },
    ],
  }

  // Keep each directory together, with shorter sections flowing down the same column.
  const columns = [[sheetsSection], [roadmaps, paths], [courses, playgrounds], [linuxJourney, resources]]
  return { columns, privacy: lab(f.privacy, 'privacy'), terms: lab(f.terms, 'terms') }
}
