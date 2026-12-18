/* ==========================================================================
   isoka.dev — Trilingual Translations (ES | EN | 日本語) & Dynamic Renderer
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'isoka-lang';
  const SUPPORTED_LANGS = ['es', 'en', 'ja'];

  const TRANSLATIONS = {
    es: {
      meta: {
        title: 'isoka.dev — Ignacio Senra | Portfolio & Lab',
        description: 'Portfolio personal, CV y laboratorio web de Ignacio Senra en isoka.dev.'
      },
      nav: {
        lab: 'Lab',
        cv: 'Trayectoria',
        stack: 'Stack',
        contact: 'Contacto',
        menuToggle: 'Abrir menú de navegación'
      },
      themes: {
        label: 'Tema visual',
        washi: 'Washi',
        night: 'Noche',
        zen: 'Zen'
      },
      hero: {
        badge: 'La Plata, AR · Laboratorio Personal',
        role: 'Software Engineer · Fintech & Full-Cycle Web',
        bio: 'Desarrollador tranquilo, organizado y curioso. Construyo software sólido en fintech, apps móviles y proyectos web experimentales en este rincón entre Argentina, Japón y el bosque de Totoro.',
        ctaProjects: 'Explorar proyectos',
        ctaCv: 'Descargar CV (PDF)'
      },
      totoro: {
        caption: '森の研究室 · Laboratorio del Bosque',
        ink: 'Sumi-e',
        watercolor: 'Acuarela',
        blue: 'Chuu-Totoro',
        nextHint: 'Clic para alternar ilustración',
        pause: 'Pausar transición',
        play: 'Reanudar transición'
      },
      lab: {
        numeral: '一 · LAB',
        title: 'Proyectos & Subdominios',
        subtitle: 'Aplicaciones reales y prototipos en curso alojados en subdominios de isoka.dev.',
        visit: 'Abrir app',
        repo: 'GitHub',
        status: {
          prototype: 'Prototipo',
          active: 'En curso'
        },
        placeholder: {
          code: 'LAB-03',
          status: 'En incubación',
          title: 'Próximo experimento',
          desc: 'Espacio reservado en el laboratorio para nuevas ideas, herramientas y pruebas de concepto en isoka.dev.'
        }
      },
      projects: {
        cnaSite: {
          title: 'Sitio Institucional CNA',
          desc: 'Prototipo de sitio institucional para el Centro Nikkei Argentino, construido con enfoque estático rápido y gestión de contenido.'
        },
        gestionCna: {
          title: 'Gestión de Eventos CNA',
          desc: 'Plataforma para administrar eventos del Centro Nikkei Argentino: creación de formularios, inscripciones y acreditación de asistentes.'
        },
        tags: {
          events: 'Eventos',
          forms: 'Formularios',
          registrations: 'Inscripciones',
          accreditation: 'Acreditación'
        }
      },
      cv: {
        numeral: '二 · CV',
        title: 'Trayectoria & Formación',
        subtitle: 'Experiencia construyendo sistemas financieros de alta demanda, aplicaciones móviles y código limpio.',
        downloadPdf: 'Descargar CV en inglés (PDF)',
        expTitle: 'Experiencia Profesional',
        eduTitle: 'Educación',
        langTitle: 'Idiomas',
        exp: {
          mercap: {
            role: 'Software Engineer',
            period: 'Jul 2024 – Jul 2026',
            bullets: [
              'Desarrollo y escalado de funcionalidades core en la plataforma flagship de gestión de inversiones bursátiles (VA Smalltalk).',
              'Ejecución de más de 3 proyectos end-to-end: análisis, planificación, implementación, despliegue y soporte post-deploy.',
              'Resolución de 90+ tickets técnicos y soporte directo a 20+ usuarios activos (traders y back-office) en 3 bancos.',
              'Optimización de consultas a base de datos logrando un 30% de mejora promedio en procesos de alta demanda.',
              'Implementación y corrección de 400+ tests funcionales y de integración bajo prácticas TDD y Clean Code.'
            ]
          },
          socios: {
            role: 'Mobile Developer',
            period: 'Jun 2025 – Sep 2026',
            bullets: [
              'Desarrollo de aplicación móvil multiplataforma (Android e iOS) para gestión de socios de clubes con React Native y Expo.',
              'Arquitectura backend multi-tenant en Node.js con acceso unificado y escalable para más de 9 sedes.',
              'Integración de datos legacy con instancias MariaDB protegidas mediante autenticación JWT.'
            ]
          }
        },
        edu: {
          degree: 'Licenciatura en Sistemas (Ingeniería de Software)',
          period: '2020 – Presente'
        },
        lang: {
          es: { name: 'Español', level: 'Nativo' },
          en: { name: 'Inglés', level: 'B2 · Cambridge First Certificate' },
          ja: { name: 'Japonés', level: 'JLPT N4 · Preparando N3' }
        }
      },
      stack: {
        numeral: '三 · STACK',
        title: 'Herramientas & Tecnologías',
        subtitle: 'Lenguajes, frameworks y prácticas con los que trabajo día a día.',
        groups: {
          languages: 'Lenguajes',
          frameworks: 'Frameworks & Librerías',
          tools: 'Herramientas & Bases de Datos',
          methodologies: 'Metodologías & Prácticas'
        }
      },
      contact: {
        numeral: '四 · CONTACTO',
        title: 'Charlemos',
        subtitle: 'Abierto a proyectos interesantes, colaboraciones técnicas o simplemente intercambiar ideas.',
        emailLabel: 'Correo electrónico',
        copy: 'Copiar',
        copied: '¡Email copiado!',
        locationLabel: 'Ubicación',
        form: {
          name: 'Tu nombre',
          namePlaceholder: 'Ej. Sofía / Takeshi',
          email: 'Tu correo',
          emailPlaceholder: 'tu@email.com',
          message: 'Mensaje',
          messagePlaceholder: 'Contame sobre tu proyecto o consulta...',
          send: 'Enviar mensaje'
        }
      },
      footer: {
        tagline: 'Hecho con calma en La Plata · isoka.dev',
        backToTop: 'Volver arriba',
        totoroTooltip: 'Totoro te desea un buen código'
      }
    },

    en: {
      meta: {
        title: 'isoka.dev — Ignacio Senra | Portfolio & Lab',
        description: 'Personal portfolio, resume, and web laboratory of Ignacio Senra at isoka.dev.'
      },
      nav: {
        lab: 'Lab',
        cv: 'Experience',
        stack: 'Stack',
        contact: 'Contact',
        menuToggle: 'Open navigation menu'
      },
      themes: {
        label: 'Visual theme',
        washi: 'Washi',
        night: 'Night',
        zen: 'Zen'
      },
      hero: {
        badge: 'La Plata, AR · Personal Lab',
        role: 'Software Engineer · Fintech & Full-Cycle Web',
        bio: 'A calm, highly organized developer with a strong growth mindset. I craft resilient fintech systems, mobile apps, and web experiments in this quiet corner inspired by Japan and Totoro.',
        ctaProjects: 'Explore projects',
        ctaCv: 'Download Resume (PDF)'
      },
      totoro: {
        caption: '森の研究室 · Forest Laboratory',
        ink: 'Sumi-e',
        watercolor: 'Watercolor',
        blue: 'Chuu-Totoro',
        nextHint: 'Click to switch illustration',
        pause: 'Pause transition',
        play: 'Resume transition'
      },
      lab: {
        numeral: '一 · LAB',
        title: 'Projects & Subdomains',
        subtitle: 'Live web apps and active prototypes hosted on subdomains under isoka.dev.',
        visit: 'Open app',
        repo: 'GitHub',
        status: {
          prototype: 'Prototype',
          active: 'In Progress'
        },
        placeholder: {
          code: 'LAB-03',
          status: 'Incubating',
          title: 'Next experiment',
          desc: 'Reserved shelf in the lab for upcoming tools, prototypes, and experiments at isoka.dev.'
        }
      },
      projects: {
        cnaSite: {
          title: 'CNA Institutional Site',
          desc: 'Institutional website prototype for Centro Nikkei Argentino, built with Astro and Pages CMS for fast static delivery.'
        },
        gestionCna: {
          title: 'CNA Event Management',
          desc: 'Platform to manage events hosted by Centro Nikkei Argentino: custom forms, registrations, and attendee check-in.'
        },
        tags: {
          events: 'Events',
          forms: 'Forms',
          registrations: 'Registrations',
          accreditation: 'Check-in'
        }
      },
      cv: {
        numeral: '二 · CV',
        title: 'Experience & Education',
        subtitle: 'Track record delivering financial software, cross-platform mobile apps, and clean tested code.',
        downloadPdf: 'Download Full Resume (PDF)',
        expTitle: 'Professional Experience',
        eduTitle: 'Education',
        langTitle: 'Languages',
        exp: {
          mercap: {
            role: 'Software Engineer',
            period: 'Jul 2024 – Jul 2026',
            bullets: [
              'Developed and scaled core features for the flagship stock market investment management platform using VA Smalltalk.',
              'Executed 3+ end-to-end projects covering analysis, planning, implementation, deployment, and post-deploy support.',
              'Resolved 90+ technical tickets and provided direct support to 20+ active users (traders and back-office) across 3 banking clients.',
              'Optimized database queries, achieving an average 30% improvement in execution times for high-demand processes.',
              'Implemented and fixed 400+ functional and integration tests under TDD and Clean Code practices.'
            ]
          },
          socios: {
            role: 'Mobile Developer',
            period: 'Jun 2025 – Sep 2026',
            bullets: [
              'Built a cross-platform club member management app for Android and iOS using React Native and Expo.',
              'Engineered a Node.js multi-tenant backend enabling seamless, scalable access across 9+ branches from one app.',
              'Integrated legacy data with MariaDB instances secured with JWT authentication.'
            ]
          }
        },
        edu: {
          degree: "Bachelor's Degree in Systems (Software Engineering)",
          period: '2020 – Present'
        },
        lang: {
          es: { name: 'Spanish', level: 'Native' },
          en: { name: 'English', level: 'B2 · Cambridge First Certificate' },
          ja: { name: 'Japanese', level: 'JLPT N4 · Preparing for N3' }
        }
      },
      stack: {
        numeral: '三 · STACK',
        title: 'Tools & Technologies',
        subtitle: 'Languages, frameworks, and engineering practices I work with.',
        groups: {
          languages: 'Programming Languages',
          frameworks: 'Frameworks & Libraries',
          tools: 'Tools & Databases',
          methodologies: 'Methodologies & Concepts'
        }
      },
      contact: {
        numeral: '四 · CONTACT',
        title: "Let's talk",
        subtitle: 'Open to meaningful engineering work, collaborations, or chatting about tech and Japan.',
        emailLabel: 'Email',
        copy: 'Copy',
        copied: 'Email copied!',
        locationLabel: 'Location',
        form: {
          name: 'Your name',
          namePlaceholder: 'e.g. Alex / Takeshi',
          email: 'Your email',
          emailPlaceholder: 'you@example.com',
          message: 'Message',
          messagePlaceholder: 'Tell me about your project or idea...',
          send: 'Send message'
        }
      },
      footer: {
        tagline: 'Crafted calmly in La Plata · isoka.dev',
        backToTop: 'Back to top',
        totoroTooltip: 'Totoro wishes you clean builds'
      }
    },

    ja: {
      meta: {
        title: 'isoka.dev — イグナシオ・センラ | ポートフォリオ＆ラボ',
        description: 'ソフトウェアエンジニア イグナシオ・センラのポートフォリオと個人ラボ（isoka.dev）。'
      },
      nav: {
        lab: 'ラボ',
        cv: '経歴',
        stack: '技術',
        contact: '連絡先',
        menuToggle: 'ナビゲーションメニューを開く'
      },
      themes: {
        label: 'テーマ',
        washi: '和紙',
        night: '夜森',
        zen: '禅'
      },
      hero: {
        badge: 'La Plata, AR · 個人ラボ',
        role: 'ソフトウェアエンジニア · Fintech・Web開発',
        bio: '落ち着いて丁寧に開発を進めるエンジニアです。フィンテックの投資管理システム、モバイルアプリ、そして日本とトトロの世界観が好きな個人実験プロジェクトをここで公開しています。',
        ctaProjects: 'プロジェクトを見る',
        ctaCv: '履歴書をダウンロード (PDF)'
      },
      totoro: {
        caption: '森の研究室 · Forest Lab',
        ink: '墨絵',
        watercolor: '水彩',
        blue: '中トトロ',
        nextHint: 'クリックでイラスト切替',
        pause: '切替を一時停止',
        play: '切替を再開'
      },
      lab: {
        numeral: '一 · ラボ',
        title: 'プロジェクト・サブドメイン',
        subtitle: 'isoka.dev のサブドメインで公開・開発中のWebアプリとプロトタイプです。',
        visit: 'サイトを開く',
        repo: 'GitHub',
        status: {
          prototype: '試作版',
          active: '開発中'
        },
        placeholder: {
          code: 'LAB-03',
          status: '準備中',
          title: '次の実験',
          desc: 'isoka.dev に追加予定の新しいツールや実験用スペースです。'
        }
      },
      projects: {
        cnaSite: {
          title: 'CNA 公式サイト試作',
          desc: 'アルゼンチン日系センター（Centro Nikkei Argentino）向けの公式サイトプロトタイプ。Astro と Pages CMS で構築。'
        },
        gestionCna: {
          title: 'CNA イベント管理システム',
          desc: 'アルゼンチン日系センターのイベント運営用アプリ。フォーム作成、参加登録、受付・認証などを管理。'
        },
        tags: {
          events: 'イベント',
          forms: 'フォーム',
          registrations: '申込管理',
          accreditation: '受付認証'
        }
      },
      cv: {
        numeral: '二 · 経歴',
        title: '職歴・学歴',
        subtitle: '金融システム開発からクロスプラットフォームのモバイルアプリ開発までの実績。',
        downloadPdf: '英語履歴書をダウンロード (PDF)',
        expTitle: '職務経歴',
        eduTitle: '学歴',
        langTitle: '語学',
        exp: {
          mercap: {
            role: 'ソフトウェアエンジニア',
            period: '2024年7月 – 2026年7月',
            bullets: [
              'VA Smalltalk を用いた株式投資管理プラットフォームのコア機能開発とスケール対応。',
              '要件分析・設計・実装・リリース・運用サポートまで 3件以上のプロジェクトを一貫して完遂。',
              '銀行顧客 3社（トレーダー・バックオフィス 20名以上）の直接サポートと 90件以上の技術課題を解決。',
              '高負荷処理のデータベースクエリを最適化し、実行時間を平均 30% 改善。',
              'TDD とクリーンコードに基づき 400件以上の機能・結合テストを実装・修正。'
            ]
          },
          socios: {
            role: 'モバイル開発者（フリーランス）',
            period: '2025年6月 – 2026年9月',
            bullets: [
              'React Native と Expo によるクラブ会員管理アプリ（Android / iOS 対応）を開発。',
              'Node.js で 9拠点以上を単一アプリから拡張可能に扱うマルチテナント構成を構築。',
              'JWT 認証で保護された環境にて既存データと MariaDB を連携。'
            ]
          }
        },
        edu: {
          degree: 'システム工学学士課程（ソフトウェア工学）',
          period: '2020年 – 現在'
        },
        lang: {
          es: { name: 'スペイン語', level: 'ネイティブ' },
          en: { name: '英語', level: 'B2 · Cambridge First Certificate' },
          ja: { name: '日本語', level: 'JLPT N4 · N3 受験準備中' }
        }
      },
      stack: {
        numeral: '三 · 技術',
        title: '技術スタック',
        subtitle: '日々の開発で使用している言語・フレームワーク・ツール。',
        groups: {
          languages: 'プログラミング言語',
          frameworks: 'フレームワーク・ライブラリ',
          tools: 'ツール・データベース',
          methodologies: '開発手法・設計'
        }
      },
      contact: {
        numeral: '四 · 連絡先',
        title: 'お問い合わせ',
        subtitle: 'お仕事のご相談、技術コラボ、日本や開発の話などお気軽にご連絡ください。',
        emailLabel: 'メール',
        copy: 'コピー',
        copied: 'コピーしました！',
        locationLabel: '所在地',
        form: {
          name: 'お名前',
          namePlaceholder: '例：たけし / Ignacio',
          email: 'メールアドレス',
          emailPlaceholder: 'you@example.com',
          message: 'メッセージ',
          messagePlaceholder: 'ご相談内容やメッセージをご記入ください...',
          send: '送信する'
        }
      },
      footer: {
        tagline: 'ラプラタより心を込めて · isoka.dev',
        backToTop: '上へ戻る',
        totoroTooltip: 'トトロも良いコードを応援しています'
      }
    }
  };

  let currentLang = 'es';

  function getNestedValue(obj, path) {
    if (!obj || !path) return undefined;
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(key, lang = currentLang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    const val = getNestedValue(dict, key);
    if (val !== undefined) return val;
    return getNestedValue(TRANSLATIONS.es, key) || key;
  }

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) {
      // Ignore storage failures
    }
    return 'es';
  }

  function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = 'es';
    currentLang = lang;
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage failures
    }

    document.title = t('meta.title', lang);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description', lang));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key, lang);
      if (typeof translated === 'string') {
        el.textContent = translated;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translated = t(key, lang);
      if (typeof translated === 'string') {
        el.setAttribute('placeholder', translated);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const translated = t(key, lang);
      if (typeof translated === 'string') {
        el.setAttribute('aria-label', translated);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.dispatchEvent(new CustomEvent('isoka:langchange', { detail: { lang } }));
  }

  global.ISOKA_I18N = {
    t,
    setLang,
    getSavedLang,
    getCurrentLang: () => currentLang,
    SUPPORTED_LANGS
  };
})(window);
