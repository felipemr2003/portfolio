export const DEFAULT_LANG = 'pt-BR';
export const SUPPORTED_LANGS = Object.freeze(['pt-BR', 'en-US']);

export const TRANSLATIONS = Object.freeze({
  'pt-BR': Object.freeze({
    'meta.title': 'Felipe Malta Rueda — Engenheiro de Software Full Stack & IA Aplicada',
    'meta.description':
      'Hub profissional de Felipe Malta Rueda: Engenheiro de Software Full Stack (.NET, React, Angular) e IA Aplicada (LLMOps) com 5+ anos em sistemas distribuídos.',
    'a11y.skipToContent': 'Pular para o conteúdo principal',
    'a11y.langSwitcher': 'Selecionar idioma',
    'a11y.langChanged': 'Idioma alterado para Português',
    'a11y.stackList': 'Principais tecnologias',
    'a11y.enlargeAvatar': 'Ampliar foto de perfil de Felipe Malta Rueda',
    'a11y.closeModal': 'Fechar janela',

    'hero.role': 'Engenheiro de Software Full Stack (.NET · React · Angular) & IA Aplicada (LLMOps)',
    'hero.tagline':
      'Entusiasta de tecnologia construindo sistemas distribuídos em escala nacional, arquiteturas orientadas a eventos e fluxos práticos de IA em produção.',
    'hero.badge': 'Vila Velha, ES · Remoto / Híbrido',

    'about.kicker': '// SOBRE & TRAJETÓRIA',
    'about.heading': 'Engenharia de software orientada a escala, confiabilidade e IA aplicada',
    'about.bio':
      'Entusiasta de tecnologia e Engenheiro de Software Full Stack focado em sistemas distribuídos de alta criticidade com .NET/C#, React e Angular. Combino arquitetura orientada a eventos, observabilidade e Engenharia de IA Aplicada (LLMOps) para reduzir latência, modernizar sistemas legados e levar LLMs para produção com governança e previsibilidade.',

    'exp.localiza.company': 'Localiza&Co',
    'exp.localiza.role': 'Engenheiro de Software II (Full Stack)',
    'exp.localiza.period': 'Jul 2026 – Atual · Remoto',
    'exp.localiza.summary':
      'Tribo Experiência Autônoma. Sistemas distribuídos em escala nacional, modernização de legado SOAP, observabilidade e fluxos de engenharia assistidos por IA.',
    'exp.localiza.metric': '~35% menor latência p95',
    'exp.localiza.stack': '.NET / C# · React · Kotlin · Kafka · RabbitMQ · Datadog · ConfigCat',

    'exp.autoglass.company': 'Grupo Autoglass',
    'exp.autoglass.role': 'Engenheiro de Software II (Full Stack)',
    'exp.autoglass.period': 'Jun 2024 – Jul 2026 · Híbrido',
    'exp.autoglass.summary':
      'Sistemas críticos de seguros automotivos e operação em campo, com rastreamento em tempo real (SignalR + Google Maps API), arquitetura orientada a eventos e migração para AWS S3.',
    'exp.autoglass.metric': '100k+ MAU · ~40% menos tempo na triagem de bugs',
    'exp.autoglass.stack': 'ASP.NET Core · Angular · SignalR · Kafka · MySQL · Liquibase · AWS S3',

    'exp.prosystem.company': 'Prosystem',
    'exp.prosystem.role': 'Técnico de Sistemas (Estágio → Efetivo)',
    'exp.prosystem.period': 'Out 2021 – Jun 2024',
    'exp.prosystem.summary':
      'Sustentação de backend e dados em produção para ERP de farmácias e varejo, garantindo integridade transacional, rotinas de backup e automação de regras fiscais e de vendas.',
    'exp.prosystem.metric': 'ERP em produção · Base de carreira',
    'exp.prosystem.stack': 'Backend · MySQL · Integridade de Dados · Automação SQL',

    'edu.degree': 'Bacharelado em Sistemas de Informação',
    'edu.institution': 'Universidade Vila Velha (UVV) · 2022 – 2026',
    'cert.title': 'Claude with Amazon Bedrock',
    'cert.issuer': 'Certificação Anthropic · Dez 2026',

    'featured.badge': 'PROJETO EM DESTAQUE · OPEN SOURCE',
    'featured.cta': 'Ver no GitHub',
    'featured.subtitle': 'Engine de AI QA, Avaliação de LLMs e Regressão',
    'featured.description':
      'Motor de qualidade e prevenção de regressão para aplicações com LLMs usando LLM-as-a-Judge, resiliência com Polly, controle de custos FinOps e release gates automatizados no GitHub Actions.',
    'featured.ariaLabel': 'Ver EvalDiff no GitHub (abre em nova aba)',
    'featured.stackLabel': 'Tecnologias do EvalDiff',

    'contact.kicker': '// CONTATO DIRETO',
    'contact.heading': 'Vamos conversar?',
    'contact.subtitle':
      'Aberto a conversas com recrutadores, tech leads e times sobre Engenharia Full Stack, Sistemas Distribuídos e IA Aplicada.',
    'contact.sendEmail': 'Enviar E-mail',
    'contact.copyEmail': 'Copiar E-mail',
    'contact.copied': 'Copiado!',
    'contact.toastCopied': 'E-mail copiado para a área de transferência',
    'contact.toastError': 'Não foi possível copiar — selecione o e-mail manualmente',

    'social.linkedin.title': 'LinkedIn',
    'social.linkedin.subtitle': 'Experiência, trajetória & networking',
    'social.linkedin.ariaLabel': 'LinkedIn de Felipe Malta Rueda (abre em nova aba)',
    'social.github.title': 'GitHub',
    'social.github.subtitle': 'Código, arquitetura & projetos de IA',
    'social.github.ariaLabel': 'GitHub de Felipe Malta Rueda (abre em nova aba)',

    'avatarModal.meta': 'Full Stack & Applied AI · Vila Velha, ES',

    'emailModal.kicker': '// ENVIAR E-MAIL',
    'emailModal.title': 'Como prefere enviar?',
    'emailModal.subtitle': 'Escolha seu provedor web ou copie o endereço direto.',
    'emailModal.subject': 'Contato via Portfólio — Felipe Malta Rueda',
    'emailModal.gmail.title': 'Abrir no Gmail',
    'emailModal.gmail.hint': 'Abre rascunho pronto no navegador',
    'emailModal.outlook.title': 'Abrir no Outlook / M365',
    'emailModal.outlook.hint': 'Abre rascunho pronto no Outlook Web',
    'emailModal.defaultApp.title': 'App de e-mail padrão',
    'emailModal.defaultApp.hint': 'Apple Mail, Outlook Desktop, Thunderbird',
    'emailModal.copy.title': 'Copiar endereço de e-mail',
    'emailModal.copy.hint': 'felipemr2003@gmail.com',

    'footer.copyright': '© 2026 Felipe Malta Rueda · Vila Velha, ES',
    'footer.craft': 'Engenharia Full Stack & IA Aplicada'
  }),

  'en-US': Object.freeze({
    'meta.title': 'Felipe Malta Rueda — Full Stack Software Engineer & Applied AI',
    'meta.description':
      'Professional hub of Felipe Malta Rueda: Full Stack Software Engineer (.NET, React, Angular) & Applied AI Engineer (LLMOps) with 5+ years in distributed systems.',
    'a11y.skipToContent': 'Skip to main content',
    'a11y.langSwitcher': 'Select language',
    'a11y.langChanged': 'Language switched to English',
    'a11y.stackList': 'Core technologies',
    'a11y.enlargeAvatar': "Enlarge Felipe Malta Rueda's profile photo",
    'a11y.closeModal': 'Close modal',

    'hero.role': 'Full Stack Software Engineer (.NET · React · Angular) & Applied AI (LLMOps)',
    'hero.tagline':
      'Tech enthusiast building national-scale distributed systems, event-driven architectures, and production AI workflows.',
    'hero.badge': 'Vila Velha, Brazil · Remote / Hybrid',

    'about.kicker': '// ABOUT & EXPERIENCE',
    'about.heading': 'Software engineering built for scale, reliability, and applied AI',
    'about.bio':
      'Technology enthusiast and Full Stack Software Engineer focused on mission-critical distributed systems with .NET/C#, React, and Angular. I combine event-driven architecture, observability, and Applied AI Engineering (LLMOps) to cut latency, modernize legacy platforms, and ship governed LLM workflows in production.',

    'exp.localiza.company': 'Localiza&Co',
    'exp.localiza.role': 'Software Engineer II (Full Stack)',
    'exp.localiza.period': 'Jul 2026 – Present · Remote',
    'exp.localiza.summary':
      'Autonomous Experience Tribe. National-scale distributed systems, SOAP legacy modernization, production observability, and AI-assisted engineering workflows.',
    'exp.localiza.metric': '~35% lower p95 latency',
    'exp.localiza.stack': '.NET / C# · React · Kotlin · Kafka · RabbitMQ · Datadog · ConfigCat',

    'exp.autoglass.company': 'Grupo Autoglass',
    'exp.autoglass.role': 'Software Engineer II (Full Stack)',
    'exp.autoglass.period': 'Jun 2024 – Jul 2026 · Hybrid',
    'exp.autoglass.summary':
      'Mission-critical automotive insurance and field operations platforms featuring real-time tracking (SignalR + Google Maps API), event-driven microservices, and AWS S3 migration.',
    'exp.autoglass.metric': '100k+ MAU · ~40% faster bug triage',
    'exp.autoglass.stack': 'ASP.NET Core · Angular · SignalR · Kafka · MySQL · Liquibase · AWS S3',

    'exp.prosystem.company': 'Prosystem',
    'exp.prosystem.role': 'Systems Technician (Intern → Full-time)',
    'exp.prosystem.period': 'Oct 2021 – Jun 2024',
    'exp.prosystem.summary':
      'Production backend and MySQL data operations for pharmacy and retail ERP systems, ensuring transactional integrity, backup reliability, and fiscal/sales rule automation.',
    'exp.prosystem.metric': 'Production ERP · Career Foundation',
    'exp.prosystem.stack': 'Backend · MySQL · Data Integrity · SQL Automation',

    'edu.degree': 'B.Sc. in Information Systems',
    'edu.institution': 'Universidade Vila Velha (UVV) · 2022 – 2026',
    'cert.title': 'Claude with Amazon Bedrock',
    'cert.issuer': 'Anthropic Certified · Dec 2026',

    'featured.badge': 'FEATURED PROJECT · OPEN SOURCE',
    'featured.cta': 'View on GitHub',
    'featured.subtitle': 'AI QA, LLM Evaluation & Regression Engine',
    'featured.description':
      'Automated quality and regression engine for LLM applications featuring LLM-as-a-Judge rubrics, Polly resilience, FinOps cost tracking, and GitHub Actions release gates.',
    'featured.ariaLabel': 'View EvalDiff on GitHub (opens in a new tab)',
    'featured.stackLabel': 'EvalDiff technologies',

    'contact.kicker': '// DIRECT CONTACT',
    'contact.heading': "Let's connect",
    'contact.subtitle':
      'Always glad to connect with recruiters, tech leads, and engineering teams about Full Stack, Distributed Systems, and Applied AI.',
    'contact.sendEmail': 'Send Email',
    'contact.copyEmail': 'Copy Email',
    'contact.copied': 'Copied!',
    'contact.toastCopied': 'Email address copied to clipboard',
    'contact.toastError': 'Unable to copy — please select the email manually',

    'social.linkedin.title': 'LinkedIn',
    'social.linkedin.subtitle': 'Experience, career & networking',
    'social.linkedin.ariaLabel': "Felipe Malta Rueda's LinkedIn profile (opens in a new tab)",
    'social.github.title': 'GitHub',
    'social.github.subtitle': 'Code, architecture & applied AI',
    'social.github.ariaLabel': "Felipe Malta Rueda's GitHub profile (opens in a new tab)",

    'avatarModal.meta': 'Full Stack & Applied AI · Vila Velha, Brazil',

    'emailModal.kicker': '// SEND EMAIL',
    'emailModal.title': 'Choose how to email',
    'emailModal.subtitle': 'Open a pre-filled draft in your browser or copy the address.',
    'emailModal.subject': 'Reaching out via Portfolio — Felipe Malta Rueda',
    'emailModal.gmail.title': 'Open in Gmail',
    'emailModal.gmail.hint': 'Opens a pre-filled draft in your browser',
    'emailModal.outlook.title': 'Open in Outlook / M365',
    'emailModal.outlook.hint': 'Opens a pre-filled draft in Outlook Web',
    'emailModal.defaultApp.title': 'Default mail app',
    'emailModal.defaultApp.hint': 'Apple Mail, Outlook Desktop, Thunderbird',
    'emailModal.copy.title': 'Copy email address',
    'emailModal.copy.hint': 'felipemr2003@gmail.com',

    'footer.copyright': '© 2026 Felipe Malta Rueda · Vila Velha, Brazil',
    'footer.craft': 'Full Stack & Applied AI Engineering'
  })
});
