/* ==========================================================================
   isoka.dev — Structured Portfolio & Lab Data
   Add future subdomain projects or updates here without touching the markup.
   ========================================================================== */

(function (global) {
  'use strict';

  const TOTORO_SLIDES = [
    {
      id: 'ink',
      src: './assets/images/totoro-ink.png',
      labelKey: 'totoro.ink',
      isInk: true
    },
    {
      id: 'watercolor',
      src: './assets/images/totoro-watercolor.png',
      labelKey: 'totoro.watercolor',
      isInk: false
    },
    {
      id: 'blue',
      src: './assets/images/totoro-blue.png',
      labelKey: 'totoro.blue',
      isInk: false
    }
  ];

  const PROJECTS = [
    {
      id: 'cna-site',
      code: 'LAB-01',
      subdomain: 'site-cna.isoka.dev',
      url: 'https://site-cna.isoka.dev',
      repo: 'https://github.com/senras/cna-site',
      status: 'prototype',
      titleKey: 'projects.cnaSite.title',
      descKey: 'projects.cnaSite.desc',
      techTags: ['Astro', 'Pages CMS', 'Static']
    },
    {
      id: 'gestion-cna',
      code: 'LAB-02',
      subdomain: 'gestion-cna.isoka.dev',
      url: 'https://gestion-cna.isoka.dev',
      repo: 'https://github.com/senras/gestion-eventos-cna',
      status: 'active',
      titleKey: 'projects.gestionCna.title',
      descKey: 'projects.gestionCna.desc',
      tagKeys: [
        'projects.tags.events',
        'projects.tags.forms',
        'projects.tags.registrations',
        'projects.tags.accreditation'
      ]
    }
  ];

  const EXPERIENCE = [
    {
      id: 'mercap',
      company: 'Mercap Software',
      roleKey: 'cv.exp.mercap.role',
      periodKey: 'cv.exp.mercap.period',
      bulletsKey: 'cv.exp.mercap.bullets'
    },
    {
      id: 'socios',
      company: 'Freelance · SociosOnline',
      roleKey: 'cv.exp.socios.role',
      periodKey: 'cv.exp.socios.period',
      bulletsKey: 'cv.exp.socios.bullets'
    }
  ];

  const EDUCATION = {
    institution: 'UNLP — Facultad de Informática',
    degreeKey: 'cv.edu.degree',
    periodKey: 'cv.edu.period'
  };

  const LANGUAGES = [
    { code: 'ES', nameKey: 'cv.lang.es.name', levelKey: 'cv.lang.es.level', percent: 100 },
    { code: 'EN', nameKey: 'cv.lang.en.name', levelKey: 'cv.lang.en.level', percent: 80 },
    { code: '日本語', nameKey: 'cv.lang.ja.name', levelKey: 'cv.lang.ja.level', percent: 55 }
  ];

  const SKILLS = [
    {
      id: 'languages',
      titleKey: 'stack.groups.languages',
      items: ['Python', 'JavaScript', 'Go', 'SQL', 'VA Smalltalk']
    },
    {
      id: 'frameworks',
      titleKey: 'stack.groups.frameworks',
      items: ['Node.js', 'Express.js', 'React.js', 'React Native', 'Expo', 'Flask', 'Astro']
    },
    {
      id: 'tools',
      titleKey: 'stack.groups.tools',
      items: ['Git', 'Docker', 'RabbitMQ', 'Jenkins', 'Linux', 'MariaDB', 'MongoDB', 'OpenCode']
    },
    {
      id: 'methodologies',
      titleKey: 'stack.groups.methodologies',
      items: ['OOP & Design Patterns', 'TDD', 'Clean Code', 'Agile']
    }
  ];

  const CONTACT = {
    email: 'isenrasg@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ignacio-senra/',
    linkedinHandle: '@ignacio-senra',
    github: 'https://github.com/senras',
    githubHandle: '@senras',
    location: 'La Plata, Buenos Aires, Argentina',
    cvPath: './assets/CV-Senra-Ignacio-EN.pdf',
    cvFilename: 'CV-Senra-Ignacio-EN.pdf'
  };

  global.ISOKA_DATA = {
    TOTORO_SLIDES,
    PROJECTS,
    EXPERIENCE,
    EDUCATION,
    LANGUAGES,
    SKILLS,
    CONTACT
  };
})(window);
