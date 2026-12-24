const summary =
    'Senior Laravel engineer with seven years of experience. I finish stalled products and keep them running, with a focus on payments, escrow and identity verification. I have integrated Paystack, Flutterwave and M-Pesa for platforms in Nigeria and Kenya, and worked remotely with teams in the UK and US.'

const phoneNumber = '+234 813 054 6010'
const phoneHref = '+2348130546010'
const address = 'Abuja, Nigeria'
const availability = 'Available for contract Laravel work'
const email = 'justiceroyale1@gmail.com'
const position = 'Senior Laravel Engineer'
const name = 'Justice Abutu'
const linkedinUrl = 'https://www.linkedin.com/in/justice-abutu-royale/'
const githubUrl = 'https://github.com/justiceroyale1'
const resumeUrl = 'https://justiceroyale1.github.io/resume/'
const portfolioUrl = 'https://justiceroyale1.github.io/resume/portfolio'

const skillCategories = [
    {
        name: 'Payments and Reliability',
        skills: ['Paystack', 'Flutterwave', 'M-Pesa', 'Escrow', 'KYC', 'Webhooks', 'Queues', 'Automated Testing'],
    },
    {
        name: 'Backend',
        skills: ['PHP', 'Laravel', 'Node.js', 'TypeScript', 'JavaScript', 'Adonis.js'],
    },
    {
        name: 'Frontend',
        skills: ['Vue.js', 'Nuxt.js', 'React', 'Pinia', 'Tailwind CSS', 'Shadcn-vue', 'Bootstrap CSS', 'Vuetify', 'Blade', 'Vite', 'Inertia.js'],
    },
    {
        name: 'Databases and Caching',
        skills: ['MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
        name: 'Infrastructure and Delivery',
        skills: ['Docker', 'Docker Compose', 'GitHub Actions', 'Nginx', 'AWS S3', 'Railway', 'Hostinger'],
    },
]

const skills = skillCategories.flatMap((category) => category.skills)

const educationList = [
    {
        title: 'Bachelor of Science in Computer Science',
        institution: 'Federal University of Lafia',
        location: 'Nasarawa, Nigeria',
        duration: '2013 – 2017',
        subtitle: 'Federal University of Lafia, Nasarawa, Nigeria',
    },
]

const certificationList = [
    {
        title: 'Senior Full-Stack Software Engineering Certification',
        issuer: 'micro1',
        date: 'July 2026',
        description: 'Senior full-stack software engineering certification.',
        details: 'Assessment areas included core PHP, backend development, APIs, web architecture, databases, performance, scalability, and production engineering.',
        image: 'images/certificates/micro1-certification.jpg',
        topics: ['Core PHP', 'Backend Development', 'APIs', 'Web Architecture', 'Databases', 'Performance', 'Scalability', 'Production Engineering'],
    },
]

const experienceList = [
    {
        position: 'Creator',
        employmentType: 'Open Source',
        company: 'Laravel Webhook Shield',
        location: 'Abuja, Nigeria',
        website: 'https://github.com/justiceroyale1/laravel-webhook-shield',
        duration: 'December 2026 – Present',
        current: true,
        description: 'Open-source Laravel package that receives, verifies and processes webhooks reliably.',
        tasks: [
            'Built a self-hosted package that verifies, deduplicates, and processes webhooks in the background.',
            'Added automatic retries and an event-replay dashboard, with built-in support for Stripe, GitHub, and Shopify.',
        ],
    },
    {
        position: 'Senior Full-Stack Engineer',
        company: 'Coamana',
        location: 'Abuja, Nigeria & Nairobi, Kenya',
        website: 'https://www.coamana.com/',
        duration: 'November 2024 – June 2026',
        current: false,
        description: 'Worked on AmanaMarket, a multi-country platform providing market traders with commerce, finance, verification, payment, logistics, and market-management tools.',
        tasks: [
            'Improved finance and order-processing performance and built reporting, transaction-filtering, and trend-analysis APIs, helping the call-center team process orders and match suppliers faster.',
            // 'Delivered repayment, dispute, commission, credit-limit, audit-log, and transaction-statistics workflows with permissions, validation, transactions, and backend tests. This cut down administrative tasks and processing time in half.',
            'Built verification and KYC workflows for wholesalers, suppliers, retailers, market leaders, and enterprise users across country-specific identity requirements.',
            'Expanded payment and commerce capabilities across Nigeria and Kenya through M-Pesa, Paystack, VBank, wallets, pay-on-delivery, and inter-market trading, opening new revenue channels for the platform.',
            'Created reusable Vue 3 and shadcn-vue components for dashboards, forms, modals, comboboxes, tooltips, and market switching, so new screens could be built from shared parts.',
            'Improved reliability through query logging, authorization safeguards, refactoring, CI stabilization, and a parallel-test script that cut the full suite from over an hour to 15 minutes or less on an Intel PC.',
        ],
    },
    {
        position: 'Full-Stack Developer',
        employmentType: 'Contract',
        company: 'New Avenue',
        location: 'New York, United States',
        website: 'https://www.newavenuehomes.com/',
        duration: 'November 2023 – February 2024',
        current: false,
        description: 'Contributed remotely to invoicing, scheduling, budgeting, payment, and communications workflows for a United States housing-operations platform.',
        tasks: [
            'Redesigned and optimized invoicing workflows to reduce processing errors.',
            'Fixed issues in an automated scheduling system to improve resource allocation.',
            'Built a budgeting module with real-time reporting and integrated payment and email-campaign services.',
        ],
    },
    {
        position: 'Full-Stack Developer',
        company: 'XRadar360',
        location: 'United Kingdom',
        website: '',
        duration: 'January 2021 – September 2023',
        current: false,
        description: 'Joined to build the MVP backend for a stalled legacy project, then became responsible for the entire platform and saw it to completion.',
        tasks: [
            'Joined a project stalled for a year to build the MVP backend. Optimized it, removed redundant code, completed the MVP in 6 months, then became responsible for the entire platform and saw it to completion.',
            'Developed expert onboarding, verification, notifications, competitive bidding, quotations, and contract awards.',
            'Implemented multi-currency escrow that released funds only after work was inspected and approved.',
            'Built progress reporting with geo-tagged media plus complaint, dispute, and reconciliation workflows, so users saved on transportation costs by monitoring their projects remotely.',
        ],
    },
    {
        position: 'Full-Stack Developer',
        company: 'SchoolShell',
        location: 'Abuja, Nigeria',
        website: 'https://schoolshell.com/',
        duration: 'April 2019 – August 2020',
        current: false,
        description: 'Built an enterprise management information system for a government agency. Also contributed to the flagship product (SchoolShell).',
        tasks: [
            'Built an enterprise management information system for the Federal Judicial Service Commission. Reports that took the store department several days could be printed by one authorized user.',
            'Developed student-admission, document-verification, and automated report-card functionality for education-management products.',
        ],
    },
]

export const useAtsHelpers = () => {
    return {
        summary,
        phoneNumber,
        phoneHref,
        address,
        availability,
        email,
        name,
        position,
        skills,
        skillCategories,
        educationList,
        certificationList,
        experienceList,
        linkedinUrl,
        githubUrl,
        resumeUrl,
        portfolioUrl
    }
}
