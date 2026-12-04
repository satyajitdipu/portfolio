// Centralized default data for the portfolio — sourced directly from Satyajit Sahoo's resume
export const defaultPortfolio = {
  personal: {
    name: 'Satyajit Sahoo',
    title: 'Software Engineer',
    tagline: 'Python Backend • GenAI Applications',
    email: 'satyajits101@gmail.com',
    phone: '+91 6372754900',
    location: 'Bhubaneswar, Odisha, India',
    github: 'https://github.com/satyajitdipu',
    linkedin: 'https://www.linkedin.com/in/satyajit-sahoo-backend/'
  },

  about: {
    title: 'Building Production Python Backends and GenAI Applications',
    paragraphs: [
      "I'm a Software Engineer with 3+ years of experience building production Python applications, RESTful backend APIs, SaaS features and GenAI-powered applications. I work across FastAPI, Flask and Django on the backend and React.js and Vue.js on the frontend, with deployments on AWS.",
      "I independently shipped an LLM-backed feature on the Google Gemini API, from data model and prompt design through to production release. I enjoy turning complex requirements into clean, maintainable systems, from healthcare SaaS platforms with real-time integrations to CRM and HR systems that cut manual work."
    ],
    highlights: [
      {
        title: '🎯 What Drives Me',
        text: "I believe in writing clean, efficient code and learning continuously. I'm excited by challenges that involve performance tuning, architectural decisions, or building something from scratch."
      },
      {
        title: '💼 Open To',
        bullets: [
          'Backend / full-stack engineering roles',
          'Remote or hybrid opportunities',
          'Systems involving scalable architecture, APIs, or AI/LLM integration',
          'Collaboration with innovative teams'
        ]
      }
    ]
  },

  skills: {
    categories: [
      {
        title: 'Languages',
        skills: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'PHP']
      },
      {
        title: 'Backend',
        skills: ['FastAPI', 'Flask', 'Django', 'REST APIs', 'WebSockets', 'Microservices', 'API integrations', 'Laravel', 'Yii']
      },
      {
        title: 'Generative AI & ML',
        skills: ['Google Gemini API', 'LLM API integration', 'Prompt design', 'Hugging Face', 'Image classification', 'Image captioning', 'OpenCV', 'scikit-learn']
      },
      {
        title: 'Frontend',
        skills: ['React.js', 'Vue.js', 'HTML', 'CSS', 'Tailwind CSS']
      },
      {
        title: 'Databases',
        skills: ['PostgreSQL', 'MySQL', 'Schema design', 'Query optimization']
      },
      {
        title: 'Cloud & Tools',
        skills: ['AWS EC2', 'AWS S3', 'AWS Secrets Manager', 'Docker', 'Git', 'GitHub', 'Linux', 'Postman']
      },
      {
        title: 'Payments & Auth',
        skills: ['Stripe', 'Authorize.net', 'Webhooks', 'HMAC signature verification', 'OAuth2', 'JWT']
      }
    ]
  },

  experiences: [
    {
      company: 'VirtualTx',
      role: 'Software Engineer',
      duration: 'August 2024 – Present',
      location: 'Remote',
      type: 'Full-time',
      description: [
        'Own the Form Builder module of a production healthcare SaaS platform end to end, building dynamic drag-and-drop forms with a Python (FastAPI/Flask) backend and React.js frontend; it is now the primary intake tool across the platform.',
        'Implemented PDF generation, PDF-to-form import and reusable template cloning for the Form Builder, with configurable row and page layouts and custom field types (phone, date, table, fill-in-the-blank).',
        'Independently built an LLM-backed clinical goal generator on the Google Gemini API, designing the data model, prompts, REST API layer and production integration, reducing manual goal writing for therapists.',
        'Built and deployed Python REST APIs and microservices with FastAPI and Flask on AWS EC2, using S3 for media storage and AWS Secrets Manager for centralized credential management.',
        'Integrated Stripe and Authorize.net subscription billing, including webhook handling, cancellation flows and transactional email.',
        'Developed a real-time, bi-directional data layer between a Unity game engine and the React.js web app, with environment-aware routing across dev, staging and production, for live in-session therapy games.',
        'Designed and built the in-app notification system, with role-based URL generation and fallback logic for clinical notes, evaluation reports and progress-report approvals.',
        'Shipped LLM-driven image generation from natural-language prompts, and delivered bulk deactivate and archive tooling with organization-scoped client access.'
      ],
      technologies: ['Python', 'FastAPI', 'Flask', 'React.js', 'Google Gemini API', 'AWS EC2/S3', 'AWS Secrets Manager', 'Stripe', 'Authorize.net', 'Unity', 'REST APIs']
    },
    {
      company: 'Hyscaler',
      role: 'Software Developer',
      duration: 'February 2023 – April 2024',
      location: 'Bhubaneswar, India',
      type: 'Full-time',
      description: [
        'Optimized page load times in a CRM web application built with PHP (Laravel), Vue.js, Tailwind CSS and PostgreSQL, through SQL query tuning and caching.',
        'Designed and documented the end-to-end CRM architecture and led requirement-gathering sessions with stakeholders.',
        'Built an HR Management System with automated email notification pipelines and social media recruitment API integrations, reducing manual HR work.',
        "Wrote MVC-structured, object-oriented code and reviewed teammates' code to maintain quality standards."
      ],
      technologies: ['PHP', 'Laravel', 'Vue.js', 'Tailwind CSS', 'PostgreSQL', 'REST APIs', 'Git']
    }
  ],

  education: [
    {
      institution: 'Sambalpur University Institute of Information Technology (SUIIT)',
      degree: 'B.Tech in Information Technology',
      duration: 'Graduated May 2023',
      grade: 'CGPA: 8.01 / 10',
      location: 'Burla, Odisha, India'
    }
  ],

  certifications: [
    {
      name: 'Data Analysis using Python',
      issuer: 'upGrad',
      link: 'https://www.credential.net/55057e03-e043-429d-b7f7-8da1c9828aad'
    },
    {
      name: 'Introduction to Java',
      issuer: 'upGrad',
      link: 'https://www.credential.net/55057e03-e043-429d-b7f7-8da1c9828aad#acc.l0yAYdpI'
    },
    {
      name: 'Introduction to Back-End Development',
      issuer: 'Coursera',
      link: 'https://coursera.org/account/accomplishments/certificate/MBPLFBGX5KE8'
    }
  ],

  projects: [
    {
      id: 1,
      name: 'AI Drawing & Image Analysis Tool',
      description: 'An image classification, image captioning and NSFW-detection pipeline on Hugging Face models behind a drawing-canvas web app, with inference optimized to sub-second response times.',
      technologies: ['TypeScript', 'React', 'Hugging Face', 'Image Classification'],
      githubLink: 'https://github.com/satyajitdipu/image-classification',
      category: 'AI/ML'
    },
    {
      id: 2,
      name: 'Vendor Management System',
      description: 'Vendor profile management, purchase order tracking and business analytics dashboards, covering backend data modeling and API design in Django.',
      technologies: ['Python', 'Django'],
      githubLink: 'https://github.com/satyajitdipu/vendor_management',
      category: 'Backend'
    },
    {
      id: 3,
      name: 'Crop Remodelling & Disease Detection',
      description: 'A Flask application that detects plant diseases with a deep learning model and recommends crops and fertilizers from soil analysis data.',
      technologies: ['Python', 'Flask', 'Deep Learning'],
      githubLink: 'https://github.com/satyajitdipu/Crop_Remodelling_and_Disease_Detection',
      category: 'AI/ML'
    }
  ],

  contact: {
    contactMethods: [
      { type: 'email', label: 'Email', value: 'satyajits101@gmail.com', link: 'mailto:satyajits101@gmail.com' },
      { type: 'phone', label: 'Phone', value: '+91 6372754900', link: 'tel:+916372754900' },
      { type: 'location', label: 'Location', value: 'Bhubaneswar, Odisha, India', link: null }
    ],
    socialLinks: [
      { label: 'GitHub', url: 'https://github.com/satyajitdipu' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/satyajit-sahoo-backend/' }
    ],
    stats: [
      { label: 'Years Experience', value: '3+' },
      { label: 'Key Projects', value: '3' }
    ]
  },

  footer: {
    links: [
      { label: 'GitHub', url: 'https://github.com/satyajitdipu' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/satyajit-sahoo-backend/' }
    ],
    copyright: `© ${new Date().getFullYear()} Satyajit Sahoo`
  }
};
