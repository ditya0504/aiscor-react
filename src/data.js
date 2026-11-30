
export const PHONE_DISPLAY = '+65 8953 1551';
export const PHONE_HREF = 'tel:+6589531551';
export const EMAIL = 'Info@aiscor.com';

// =====================================
// GITHUB PAGES IMAGE PATH HELPER
// =====================================

const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

// =====================================
// NAVIGATION LINKS
// =====================================

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Company', to: '/company' },
  {
    label: 'Services',
    to: '/services',
    submenu: [
      { label: 'Websites', to: '/services/websites' },
      { label: 'Mobile Applications', to: '/services/mobile-applications' },
      { label: 'Web Applications', to: '/services/web-applications' },
      { label: 'Custom Software', to: '/services/custom-software' },
    ],
  },
  {
    label: 'Business Solution For',
    to: '/clothing',
    submenu: [
      { label: 'Clothing', to: '/clothing' },
      { label: 'Real Estate', to: '/real-estate' },
      { label: 'Beauty Services', to: '/beauty-services' },
    ],
  },
  { label: 'Blogs', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

// =====================================
// TECHNOLOGIES
// =====================================

export const TECHNOLOGIES = [
  { name: 'Instagram', img: asset('images/tech-instagram.png') },
  { name: 'WordPress', img: asset('images/tech-wordpress.png') },
  { name: 'Shopify', img: asset('images/tech-shopify.png') },
  { name: 'Squarespace', img: asset('images/tech-squarespace.png') },
  { name: 'Webflow', img: asset('images/tech-webflow.png') },
];

// =====================================
// SERVICES
// =====================================

export const SERVICES = [
  {
    key: 'mobile',
    title: 'Mobile Applications',
    text: 'We develop mobile applications for companies that want to offer services and experiences to their customers, employees or partners directly on mobile devices. We build solutions for various business requirements and use cases, from customer-facing applications to internal tools.',
  },
  {
    key: 'web',
    title: 'Web Applications',
    text: 'Web applications allow businesses to do much more than just display information. AISCOR creates web-based platforms that include customer portals, booking systems, dashboards, management systems, marketplaces and other business tools accessed through a browser.',
  },
  {
    key: 'custom',
    title: 'Custom Software',
    text: "If off-the-shelf software doesn't fit how your business operates, AISCOR can develop custom software to meet your specific needs. We customize solutions for business processes, automation, customer management, employee tools, integrations and other operational requirements.",
  },
  {
    key: 'websites',
    title: 'Websites',
    text: 'We design and develop websites that promote your business, convey your products and services and make it easier for your clients to contact you. Whether you need a simple business website, an e-commerce website, a landing page or a larger responsive, user friendly website.',
  },
];

// =====================================
// WEBSITE DESIGN PAGE DATA
// =====================================

export const WEBSITE_SPLIT_HERO = {
  headingPrefix: 'Professional Website',
  headingHighlightLine1: 'That Helps Your',
  headingHighlightLine2: 'Business Grow',
  description:
    'We design modern, responsive, and conversion-focused websites that help businesses build credibility, attract more customers, and generate qualified leads.',
  image: asset('images/2149241375-1024x683.webp'),
  alt: 'Professional Website That Helps Your Business Grow',
};

export const WEBSITE_SERVICES = [
  {
    icon: 'Monitor',
    titleDark: 'Business',
    titleBlue: 'Website Design',
    text: 'Launch a fully customized Shopify store designed around your brand, products, and business goals.',
  },
  {
    icon: 'Layout',
    titleDark: 'Corporate',
    titleBlue: 'Website Design',
    text: 'Modern, responsive, user-focused store designs that deliver a premium shopping experience on all devices.',
  },
  {
    icon: 'Smartphone',
    titleDark: 'Responsive',
    titleBlue: 'Website Design',
    text: 'Customize existing Shopify themes or develop unique layouts that reflect your brand identity.',
  },
  {
    icon: 'Code',
    titleDark: 'UI/UX',
    titleBlue: 'Website Design',
    text: 'User-focused layouts that improve navigation, engagement, and conversions.',
  },
  {
    icon: 'Search',
    titleDark: 'Landing',
    titleBlue: 'Page Design',
    text: 'High-converting landing pages designed for lead generation and marketing campaigns.',
  },
  {
    icon: 'ShoppingCart',
    titleDark: 'eCommerce',
    titleBlue: 'Website Design',
    text: 'Online stores built to deliver excellent shopping experiences and increase online sales.',
  },
  {
    icon: 'MonitorCheck',
    titleDark: 'Website',
    titleBlue: 'Redesign',
    text: 'Transform outdated websites into modern, responsive and high-performing experiences.',
  },
  {
    icon: 'Wrench',
    titleDark: 'Custom Website',
    titleBlue: 'Development',
    text: 'Tailor-made websites with advanced functionality designed for your business.',
  },
];

export const WEBSITE_REASONS = [
  'Custom Website Design',
  'Mobile-Responsive Layouts',
  'SEO-Friendly Structure',
  'Fast Loading Performance',
  'Ongoing Support & Maintenance',
  'Secure Development',
  'Scalable Solutions',
  'Modern UI/UX',
];

export const WEBSITE_COMPARISON = [
  {
    key: 'business',
    icon: 'Monitor',
    title: 'Business Website',
    points: [
      'Builds credibility with a modern, professional presence.',
      'Focuses on generating leads and enquiries.',
      'Ideal for service businesses and corporate brands.',
    ],
  },
  {
    key: 'ecommerce',
    icon: 'ShoppingCart',
    title: 'eCommerce Website',
    points: [
      'Online store with products, categories and payments.',
      'Built for smooth shopping experiences on every device.',
      'Focuses on increasing online sales.',
    ],
  },
];

export const WEBSITE_FEATURES = [
  'Custom Website Design',
  'Mobile-Responsive Layout',
  'SEO-Friendly Structure',
  'Fast Loading Speed',
  'SSL Security',
  'Contact Forms',
  'Social Media Integration',
  'WhatsApp Integration',
  'Google Analytics Setup',
  'Speed Optimization',
  'Basic On-Page SEO',
  'CMS Training & Support',
];

export const WEBSITE_BENEFITS = [
  'Build a Strong First Impression',
  'Increase Customer Trust & Credibility',
  'Generate More Leads & Enquiries',
  'Improve Search Engine Rankings',
  'Deliver a Better User Experience',
  'Increase Conversion Rates',
  'Strengthen Your Brand Identity',
  'Support Business Growth',
  'Stay Ahead of the Competition',
];

// =====================================
// CUSTOM SOFTWARE PAGE DATA
// =====================================

export const CUSTOM_SOFTWARE_SPLIT_HERO = {
  headingPrefix: 'Custom Designed',
  headingHighlightLine1: 'Software For Your',
  headingHighlightLine2: 'Business',
  description:
    'We build tailored software solutions designed around your exact workflows, operations, and long-term business goals.',
  image: asset('images/2149241375-1024x683.webp'),
  alt: 'Custom Designed Software For Your Business',
};

export const CUSTOM_SOFTWARE_BUILD_ITEMS = [
  {
    icon: 'Briefcase',
    titleDark: 'Business Management',
    titleBlue: 'Software',
    text: 'Centralized platforms to streamline operations, reporting, and daily workflows.',
  },
  {
    icon: 'Users',
    titleDark: 'Customer Management &',
    titleBlue: 'CRM',
    text: 'Manage leads, pipelines, communications, and customer relationships.',
  },
  {
    icon: 'UserCheck',
    titleDark: 'Software for Managing',
    titleBlue: 'Employees',
    text: 'Manage onboarding, leave, attendance, performance, and team operations.',
  },
  {
    icon: 'CalendarClock',
    titleDark: 'Automated Scheduling',
    titleBlue: 'Systems',
    text: 'Automate bookings, shifts, reminders, and workflows.',
  },
  {
    icon: 'Workflow',
    titleDark: 'Workflow & Automation',
    titleBlue: 'Software',
    text: 'Streamline repetitive manual workflows.',
  },
  {
    icon: 'Package',
    titleDark: 'Inventory and Order',
    titleBlue: 'Management',
    text: 'Track stock levels, orders, and fulfillment.',
  },
  {
    icon: 'Globe',
    titleDark: 'Customer Portals',
    titleBlue: '',
    text: 'Self-service portals for clients to view orders, invoices, and updates.',
  },
  {
    icon: 'Cpu',
    titleDark: 'Tailored Tools for Business',
    titleBlue: '',
    text: 'Purpose-built internal tools tailored to unique operational requirements.',
  },
  {
    icon: 'Factory',
    titleDark: 'Industry-Specific Software',
    titleBlue: '',
    text: 'Custom software systems built for the workflows of your industry.',
  },
  {
    icon: 'Cloud',
    titleDark: 'SaaS Products',
    titleBlue: '',
    text: 'Scalable software products that can be offered as subscription platforms.',
  },
  {
    icon: 'Puzzle',
    titleDark: 'Custom Internal',
    titleBlue: 'Tools',
    text: 'Create bespoke internal applications to power your data and team workflows.',
  },
];

export const CUSTOM_SOFTWARE_REASONS = [
  'Business-Focused Execution',
  'Powerful Integrations',
  'Ongoing Support',
  'Modern Technology',
  'End-to-End Development',
  'User-Friendly Experience',
  'Process Improvement',
  'Built Around Your Requirements',
];

export const CUSTOM_SOFTWARE_COMPARISON = [
  {
    key: 'custom',
    icon: 'Cpu',
    title: 'Custom Software',
    points: [
      'Built specifically around your exact workflows and business goals.',
      'Scales smoothly as your team, users, and operations grow.',
      'Integrates directly with your existing tools, APIs, and databases.',
    ],
  },
  {
    key: 'off-the-shelf',
    icon: 'Package',
    title: 'Off-the-Shelf Software',
    points: [
      'Built for general audiences rather than unique business processes.',
      'Often includes features you do not need or misses key workflows.',
      'Limited flexibility when adapting to custom rules or integrations.',
    ],
  },
];

export const CUSTOM_SOFTWARE_FEATURES = [
  'Custom Software Architecture',
  'Custom UI/UX Design',
  'Role-Based Access Control',
  'Database Design & Setup',
  'Custom Dashboards & Reports',
  'Third-Party Integrations',
  'Automated Workflows',
  'API Development',
  'Testing & Quality Assurance',
  'Deployment & Launch Support',
];

export const CUSTOM_SOFTWARE_BENEFITS = [
  'Automate Repetitive Business Tasks',
  'Reduce Manual Errors',
  'Improve Team Productivity',
  'Centralize Business Information',
  'Streamline Daily Operations',
  'Improve Customer Experience',
  'Support Business Growth',
];

// =====================================
// WEB APPLICATIONS PAGE DATA
// =====================================

export const WEB_APP_SPLIT_HERO = {
  headingPrefix: 'Custom Web',
  headingHighlightLine1: 'Applications',
  headingHighlightLine2: 'Designed to Work the Way You Do',
  description:
    'We build responsive, secure, and scalable web applications that streamline operations, automate workflows, and deliver seamless digital experiences across browsers and devices.',
  image: asset('images/2149241375-1024x683.webp'),
  alt: 'Custom Web Applications Designed to Work the Way You Do',
};

export const WEB_APP_BUILD_ITEMS = [
  {
    icon: 'Briefcase',
    titleDark: 'Business Management',
    titleBlue: 'Software',
    text: 'Centralized browser-based platforms to manage operations, reporting, teams, and daily workflows.',
  },
  {
    icon: 'Users',
    titleDark: 'CRM',
    titleBlue: 'Applications',
    text: 'Track leads, sales pipelines, customer history, and follow-ups in one tailored system.',
  },
  {
    icon: 'Globe',
    titleDark: 'Customer',
    titleBlue: 'Portals',
    text: 'Give clients secure self-service access to accounts, orders, invoices, tickets, and updates.',
  },
  {
    icon: 'UserCheck',
    titleDark: 'Employee Management',
    titleBlue: 'Systems',
    text: 'Simplify staff onboarding, scheduling, leave, attendance, tasks, and internal operations.',
  },
  {
    icon: 'CalendarClock',
    titleDark: 'Booking & Appointment',
    titleBlue: 'Platforms',
    text: 'Enable real-time scheduling, availability rules, automated reminders, and online payments.',
  },
  {
    icon: 'ShoppingCart',
    titleDark: 'e-Commerce',
    titleBlue: 'Applications',
    text: 'Custom online storefronts and ordering platforms with carts, checkout, and promotions.',
  },
  {
    icon: 'Package',
    titleDark: 'Inventory & Order',
    titleBlue: 'Management',
    text: 'Monitor stock levels, warehouse movement, order status, and fulfillment in real time.',
  },
  {
    icon: 'Store',
    titleDark: 'Marketplaces',
    titleBlue: '',
    text: 'Multi-vendor or service platforms connecting buyers and providers with seamless workflows.',
  },
  {
    icon: 'Cloud',
    titleDark: 'SaaS',
    titleBlue: 'Applications',
    text: 'Subscription-ready cloud web apps built for multi-tenant access and long-term scalability.',
  },
  {
    icon: 'BarChart3',
    titleDark: 'Dashboards & Reporting',
    titleBlue: 'Systems',
    text: 'Turn raw business data into live charts, KPIs, role views, and exportable reports.',
  },
  {
    icon: 'Workflow',
    titleDark: 'Workflow & Business',
    titleBlue: 'Automation',
    text: 'Automate approvals, notifications, data sync, and repetitive multi-step tasks.',
  },
];

export const WEB_APP_REASONS = [
  'We Understand Before We Build',
  'Tailored to Your Business',
  'Your Technology Partner',
  'Scalable for Growth & Expansion',
  'Designed for Speed & Usability',
  'Built for Security & Reliability',
  'Clean & Maintainable Architecture',
];

export const WEB_APP_COMPARISON = [
  {
    key: 'website',
    icon: 'Globe',
    title: 'Website',
    points: [
      'Primarily shares information, brand story, and service details.',
      'Focuses on visibility, content presentation, and lead inquiries.',
      'Generally static or content-driven with light user interaction.',
    ],
  },
  {
    key: 'web-application',
    icon: 'Layers',
    title: 'Web Application',
    points: [
      'Interactive software platform accessible directly through a browser.',
      'Supports user accounts, data processing, workflows, and dashboards.',
      'Built to automate operations, manage data, and support daily tasks.',
    ],
  },
];

export const WEB_APP_FEATURES = [
  'Custom Web App Design',
  'Custom Web App Development',
  'API & Data Integrations',
  'Database & CRM Setup',
  'User Roles & Permissions',
  'Email Notifications',
];

export const WEB_APP_BENEFITS = [
  'Access Your Business From Anywhere',
  'Automate Manual Processes',
  'Improve Data Visibility',
  'Increase Team Productivity',
  'Support Business Growth',
];

// =====================================
// STATS
// =====================================

export const STATS = [
  { value: 12, suffix: '+', label: 'Years of Industry Experience', icon: 'logo' },
  { value: 500, suffix: '+', label: 'Successful Projects Delivered', icon: 'search' },
  { value: 100, suffix: '+', label: 'Clients Rated', icon: 'users' },
];

// =====================================
// PROJECTS
// =====================================

export const PROJECTS = [
  {
    name: 'Genesis Landscaping',
    img: asset('images/gensis.webp'),
    text: 'Designed a modern landscaping website that highlights landscaping services, project portfolios, customer reviews, and easy quote requests to help homeowners and businesses connect with trusted local experts.',
    url: 'https://genesislandscapingnc.com/',
  },
  {
    name: 'Trusted Exteriors LLC',
    img: asset('images/trusted.webp'),
    text: 'Built a clean, conversion-focused roofing website featuring service pages, project galleries, customer testimonials, and quote request forms to help generate more local enquiries.',
    url: 'https://trustedexteriorsllc.com/',
  },
  {
    name: 'Green Pastures Hardscapes',
    img: asset('images/green.webp'),
    text: 'Custom landscaping and hardscape solutions, creating beautiful outdoor living spaces with patios, retaining walls, decks, and landscape design.',
    url: 'https://greenpastureshardscapes.com/',
  },
  {
    name: 'Smiths Elite Travel',
    img: asset('images/smith.webp'),
    text: 'Designed a modern landscaping website that highlights landscaping services, project portfolios, customer reviews, and easy quote requests to help homeowners and businesses connect with trusted local experts.',
    url: 'https://smithselitetravel.com/',
  },
  {
    name: 'Kollective 417',
    img: asset('images/k417.webp'),
    text: 'Designed a modern landscaping website that highlights landscaping services, project portfolios, customer reviews, and easy quote requests to help homeowners and businesses connect with trusted local experts.',
    url: 'https://kollective417.com/',
  },
  {
    name: 'Crown Medical Transportation',
    img: asset('images/crown.webp'),
    text: 'Designed a professional healthcare transportation website for Crown Medical Transportation, highlighting NEMT services, wheelchair-accessible transportation, medical courier services.',
    url: 'https://crownmedical-transportation.com/',
  },
  {
    name: 'Amazing Home Care Providers',
    img: asset('images/amazing.png'),
    text: 'Designed a professional healthcare transportation website for Crown Medical Transportation, highlighting NEMT services, wheelchair-accessible transportation, medical courier services.',
    url: 'http://amazinghomecareproviders.com/',
  },
];

// =====================================
// PROCESS
// =====================================

export const PROCESS = [
  { n: '01', title: 'Discover', text: 'We learn your goals, audience and constraints.' },
  { n: '02', title: 'Design', text: 'Layouts and visuals shaped around your customers, shared for feedback.' },
  { n: '03', title: 'Build', text: 'Development and integrations, tested on real devices.' },
  { n: '04', title: 'Launch & support', text: 'Go-live, then maintenance and improvements.' },
];

// =====================================
// TICKER
// =====================================

export const TICKER = [
  'Custom Software',
  'Website Development',
  'Mobile App Development',
  'Web Application Development',
  'Digital Marketing',
];

// =====================================
// WHY CHOOSE AISCOR
// =====================================

export const WHY = [
  {
    front: 'We listen before designing.',
    back: 'We understand your business, your customers, processes and requirements before we recommend or build a solution.',
  },
  {
    front: 'Technology Partner Exclusivity',
    back: 'We work as your dedicated technology partner, building solutions aligned with your business goals and long-term vision.',
  },
  {
    front: 'Designed With You In Mind',
    back: 'Every solution is designed around your unique needs, workflow and customer experience — not a one-size-fits-all approach.',
  },
  {
    front: 'Markets & Industries experience',
    back: 'Our experience across different markets and industries helps us understand challenges and deliver practical solutions.',
  },
  {
    front: 'Good For All Sizes Of Business',
    back: 'From startups to established businesses, we build scalable solutions that grow with your business.',
  },
  {
    front: 'Post-Launch Support',
    back: 'Our partnership continues after launch with ongoing support, improvements and guidance when your business needs it.',
  },
];

// =====================================
// TESTIMONIALS
// =====================================

export const TESTIMONIALS = [
  {
    name: 'Letitia Dantley',
    image: 'https://lh3.googleusercontent.com/a/ACg8ocIyuJ5P1KsMI0O4rQ5fZHJG-vj9thme9jp2xr9vHVHfsQdxSg=w40-h40-c-rp-mo-br100',
    time: '2 years ago',
    rating: 5,
    text: 'I absolutely love my logo it’s very eye catching. She is very professional I will definitely be coming back to her. ❤️',
  },
  {
    name: 'Mrz.',
    image: 'https://lh3.googleusercontent.com/a/ACg8ocIGzIhfhyc_heYvR1_ytn4lFOto-tb4HIgm_WeME1Gq6ejhpg=w40-h40-c-rp-mo-br100',
    time: '3 years ago',
    rating: 5,
    text: 'Jus got my logo done by Monika and I love it! She was very helpful attentive and nailed exactly what I wanted. Respectful and made me feel safe working with her! Would recommend on any level 💗',
  },
  {
    name: 'Muskan Sahu',
    image: 'https://lh3.googleusercontent.com/a-/ALV-UjVrReR1nL48cYZWDPCj6GwpPnPALxOmNlSiOaheMv5Hggme52o5=w40-h40-c-rp-mo-br100',
    time: '3 years ago',
    rating: 5,
    text: 'Can’t say enough about aiscor, they have done wonders for our company. Monika is easy to work with and very professional. She has tons of energy with solid ideas for growing an online presence. Her ability to listen or consider ideas without shutting us down is a must for our high energy team.\n\nWe have had a noticeable jump in viable hits to our site since aiscor starting managing our SEO. Just wish we had found them before we set up our current website. I have a feeling it would have been out of this world perfect.',
  },
  {
    name: 'Ajeet Kumar',
    image: 'https://lh3.googleusercontent.com/a-/ALV-UjVI7gbBqWOAveeUbdd64naypsfibDNwS8JWsJP2gpK02mrcnDR7=w40-h40-c-rp-mo-br100',
    time: '3 years ago',
    rating: 5,
    text: 'Aiscor did an amazing job building the website for our online store. They were thoughtful, professional and efficient throughout the entire process. We switched to aiscor after trying out a different design company first. Best decision we made! Will definitely recommend Aiscor to anyone looking for web design.',
  },
  {
    name: 'Arabinda Behera',
    image: 'https://lh3.googleusercontent.com/a-/ALV-UjU5GlaTeYyyNEIwWBRwVVwJ-yBzH_sB8rP1EtmRLYIFoIlVSEbQ=w40-h40-c-rp-mo-br100',
    time: '4 years ago',
    rating: 5,
    text: 'Had a great experience.',
  },
];

// =====================================
// BUSINESS SOLUTIONS
// =====================================

export const SOLUTIONS = [
  {
    title: 'Website, App & Software Support',
    description:
      'Technology must be kept alive after going live. AISCOR provides maintenance and support services for websites, mobile apps, web apps and custom software. Services include updates, bug fixes, improvements, security, performance and new features.',
  },
  {
    title: 'Social Media Platforms Support',
    description:
      'Your social media presence is another critical component of your digital business. We can help companies manage, maintain and improve their presence on the appropriate social media channels, ensuring that their digital channels are up and running and aligned with their business objectives.',
  },
  {
    title: 'Business & Marketing Strategy',
    description:
      "It's not enough to just have a digital presence. AISCOR helps companies devise actionable plans to communicate to their audience, increase their digital footprint and choose the right avenues to fulfill their objectives.",
  },
  {
    title: 'Advertising Solutions',
    description:
      'We help businesses plan and improve their digital advertising activities with practical solutions designed around their business goals.',
  },
  {
    title: 'Third Party Platform Integration',
    description:
      'Connect your business tools and platforms with reliable integrations that help simplify workflows and improve operational efficiency.',
  },
];

// =====================================
// INDUSTRIES
// =====================================

export const INDUSTRIES = [
  { name: 'Technology & IT', icon: 'Monitor' },
  { name: 'Healthcare', icon: 'HeartPulse' },
  { name: 'Education', icon: 'GraduationCap' },
  { name: 'Finance & Banking', icon: 'Landmark' },
  { name: 'E-commerce', icon: 'ShoppingCart' },
  { name: 'Travel & Hospitality', icon: 'Plane' },
  { name: 'Real Estate', icon: 'Building2' },
  { name: 'Food & Beverage', icon: 'UtensilsCrossed' },
  { name: 'Manufacturing', icon: 'Factory' },
  { name: 'Professional Services', icon: 'Briefcase' },
];

// =====================================
// CLIENT LOGOS
// =====================================

export const CLIENT_LOGOS = [
  { name: 'Sweet Peek', img: asset('images/client-sweet-peek.png') },
  { name: 'Archies and Sons', img: asset('images/client-archies.png') },
  { name: 'GNP IRS Problem Solving Unit', img: asset('images/client-gnp.png') },
  { name: "Smith's Elite Travel", img: asset('images/client-smiths-elite-travel.png') },
];

// =====================================
// FOOTER
// =====================================

export const FOOTER = {
  quick: [
    { label: 'Home', to: '/' },
    { label: 'Company', to: '/company' },
    { label: 'Blogs', to: '/blog' },
    { label: 'Contact', to: '/contact' },
  ],

  services: [
    { label: 'Websites', to: '/services/websites' },
    { label: 'Mobile Applications', to: '/services/mobile-applications' },
    { label: 'Web Applications', to: '/services/web-applications' },
    { label: 'Custom Software', to: '/services/custom-software' },
  ],

  business: [
    { label: 'Third Party Platform Integration', to: '/#business-solutions' },
    { label: 'Website, App & Software Support', to: '/#business-solutions' },
    { label: 'Social Media Platforms Support', to: '/#business-solutions' },
    { label: 'Business & Marketing Strategy', to: '/#business-solutions' },
    { label: 'Advertising Solutions', to: '/#business-solutions' },
  ],
};

// =====================================
// BLOG DATA
// =====================================

export const blogsData = [
  {
    id: 1,
    slug: 'why-singapore-businesses-need-a-professional-website-in-2026',
    title: 'Why Singapore Businesses Need a Professional Website in 2026',
    excerpt:
      "In today's digital-first business environment, your website is often the...",
    date: 'September 24, 2026',
    image: asset('images/singapore-marina-bay.webp'),
    alt: 'Singapore Marina Bay skyline',

    sections: [
      {
        paragraphs: [
          "In today's digital-first business environment, your website is often the first interaction potential customers have with your brand. Whether you are a startup, SME, or established company in Singapore, having a professional website can directly influence your credibility, customer inquiries, and overall business growth.",
          'Consumers today research online before making decisions. A well-structured, fast, and mobile-friendly website helps businesses stand out in a competitive market.',
        ],
      },
      {
        heading: '1. Build Trust With Potential Customers',
        paragraphs: [
          'A clean and modern website immediately signals professionalism. When visitors land on an outdated or poorly structured website, they often leave within seconds.',
          'A strong website helps build trust by clearly presenting:',
        ],
        bullets: [
          'What your business does',
          'Your services and solutions',
          'Your experience and credentials',
          'Past projects or client results',
          'Easy ways to contact your business',
        ],
        afterParagraphs: [
          'For businesses in Singapore, where customers compare multiple providers before reaching out, a professional website gives you a competitive advantage.',
        ],
      },
      {
        heading: '2. Improve Visibility on Search Engines',
        paragraphs: [
          'Your potential customers are actively searching for services online every day.',
          'A properly structured website makes it easier for search engines like Google to understand and rank your business for relevant searches such as:',
        ],
        bullets: [
          'Web development Singapore',
          'Digital marketing Singapore',
          'IT solutions Singapore',
          'Business services in Singapore',
        ],
        afterParagraphs: [
          'Without an SEO-friendly website, your business may miss out on valuable organic traffic and potential leads.',
        ],
      },
      {
        heading: '3. Make Your Business Available 24/7',
        paragraphs: [
          'Unlike a physical office, your website works for your business every hour of the day.',
          'Even outside business hours, visitors can learn about your services, explore your solutions, and submit inquiries through contact forms or WhatsApp integration.',
          'This allows your website to continuously generate leads even while your team is offline.',
        ],
      },
      {
        heading: '4. Mobile-Friendly Design Matters',
        paragraphs: [
          'Most users browse websites from their smartphones.',
          'A modern website must provide a smooth experience across all devices, including:',
        ],
        bullets: [
          'Smartphones',
          'Tablets',
          'Laptops',
          'Desktop screens',
        ],
        afterParagraphs: [
          'Responsive design ensures that text is easy to read, pages load quickly, and users can easily navigate and contact your business from any screen size.',
        ],
      },
      {
        heading: '5. Turn Visitors Into Inquiries',
        paragraphs: [
          'A website should not only look professional; it should also guide visitors toward taking action.',
          'Effective business websites include clear conversion elements such as:',
        ],
        bullets: [
          'Request a Quote forms',
          'Direct WhatsApp contact buttons',
          'Clear service call-to-actions',
          'Fast loading pages',
          'Clear contact information',
        ],
        afterParagraphs: [
          'These features help turn casual visitors into real business inquiries.',
        ],
      },
      {
        heading: '6. Support Your Digital Marketing',
        paragraphs: [
          'Your website serves as the central hub for all your digital marketing campaigns.',
          'Whether you run marketing campaigns through:',
        ],
        bullets: [
          'SEO',
          'Google Ads',
          'Social media marketing',
          'Email marketing',
          'Content marketing',
          'B2B outreach',
        ],
        afterParagraphs: [
          'All traffic ultimately leads back to your website. A well-designed website ensures that your marketing budget produces better results and higher conversion rates.',
        ],
      },
      {
        heading: '7. Keep Your Business Competitive',
        paragraphs: [
          'As more businesses in Singapore invest in digital transformation, customer expectations continue to rise.',
          'Having an updated, fast, and reliable website ensures your business stays relevant, credible, and ready for future growth.',
        ],
      },
      {
        subHeading: 'What Makes a Good Business Website?',
        paragraphs: ['A successful business website typically includes:'],
        bullets: [
          'Clean, modern layout',
          'Mobile-responsive design',
          'Fast loading performance',
          'Clear service descriptions',
          'Strong calls-to-action',
          'SEO-ready structure',
          'Easy navigation',
          'Security and reliability',
        ],
      },
      {
        subHeading: 'Build a Website That Supports Business Growth',
        paragraphs: [
          'At AISCOR, we help startups, SMEs, and enterprises build modern, high-performing websites designed for usability, visibility, and business growth.',
          'Whether you need a new business website, web application, or digital marketing support, our team can help you build a solution tailored to your goals.',
          'Contact our team today to discuss your project.',
        ],
      },
    ],
  },
];

// =====================================
// BLOG COMPATIBILITY EXPORT
// =====================================

export const blogPosts = blogsData;
