export type Locale = 'en' | 'pt';

export const ui = {
  en: {
    nav: {
      home: 'Home',
      works: 'Works',
      about: 'About',
      contact: 'Contact',
    },
    home: {
      openProject: 'Open Project',
      seeAllWorks: 'See all works',
      aboutLabel: 'About me',
      aboutP1:
        'My name is Bruno, a graphic designer and aspiring brand strategist based in Brazil. I specialize in brand design and brand strategy, delivering brands that combine solid strategy with creativity. I believe that design is about connection — it is a means to achieve a specific goal.',
      aboutP2:
        'Design allows me to find solutions to communication problems that many companies, services, products, or individuals may not even realize they have. I like to dive deep, both conceptually and creatively, into every project I take on, ensuring the best possible outcome.',
      servicesLabel: 'Services',
      services: [
        'Brand Identity',
        'Brand Strategy',
        'Illustration',
        'Mobile App Design',
        'Print Design',
        'UI/UX Design',
      ],
    },
    works: {
      title: 'Works',
      openProject: 'Open Project',
    },
    case: {
      client: 'Client',
      year: 'Year',
      services: 'Services',
      seeFullProject: 'See full project',
      nextProject: 'Next project',
    },
    footer: {
      title: "Let's work together!",
      emailLabel: 'Email',
      channelsLabel: 'Channels',
      nameLabel: 'Name',
      namePlaceholder: 'Enter your name',
      emailFieldLabel: 'Email',
      emailPlaceholder: 'Enter your email',
      messageLabel: 'Message',
      messagePlaceholder: 'Type your message',
      submit: 'Submit',
      sending: 'Sending...',
      success: 'Message sent! I will reply soon.',
      error: 'Could not send message. Please email me directly.',
      copyright: '© 2026 Brvno Lima',
    },
  },
  pt: {
    nav: {
      home: 'Início',
      works: 'Projetos',
      about: 'Sobre',
      contact: 'Contato',
    },
    home: {
      openProject: 'Abrir Projeto',
      seeAllWorks: 'Ver todos os projetos',
      aboutLabel: 'Sobre mim',
      aboutP1:
        'Meu nome é Bruno, sou designer gráfico e estrategista de marca em formação, baseado no Brasil. Sou especializado em design e estratégia de marca, entregando marcas que unem estratégia sólida e criatividade. Acredito que o design é sobre conexão — é um meio para atingir um objetivo específico.',
      aboutP2:
        'O design me permite encontrar soluções para problemas de comunicação que muitas empresas, serviços, produtos ou pessoas nem percebem que têm. Gosto de mergulhar fundo, tanto conceitualmente quanto criativamente, em cada projeto que assumo, garantindo o melhor resultado possível.',
      servicesLabel: 'Serviços',
      services: [
        'Identidade Visual',
        'Estratégia de Marca',
        'Ilustração',
        'Mobile App Design',
        'Design Impresso',
        'UI/UX Design',
      ],
    },
    works: {
      title: 'Projetos',
      openProject: 'Abrir Projeto',
    },
    case: {
      client: 'Cliente',
      year: 'Ano',
      services: 'Serviços',
      seeFullProject: 'Ver projeto completo',
      nextProject: 'Próximo projeto',
    },
    footer: {
      title: 'Vamos trabalhar juntos!',
      emailLabel: 'E-mail',
      channelsLabel: 'Canais',
      nameLabel: 'Nome',
      namePlaceholder: 'Digite seu nome',
      emailFieldLabel: 'E-mail',
      emailPlaceholder: 'Digite seu e-mail',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva sua mensagem',
      submit: 'Enviar',
      sending: 'Enviando...',
      success: 'Mensagem enviada! Responderei em breve.',
      error: 'Não foi possível enviar. Por favor, envie um e-mail direto.',
      copyright: '© 2026 Brvno Lima',
    },
  },
} as const;

export function getLocalePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean;
  return clean === '/' ? '/pt' : `/pt${clean}`;
}

export function switchLocalePath(currentPath: string, targetLocale: Locale): string {
  const normalized = currentPath.replace(/\/$/, '') || '/';
  const withoutPt = normalized === '/pt' ? '/' : normalized.replace(/^\/pt(?=\/)/, '');
  if (targetLocale === 'en') return withoutPt;
  return withoutPt === '/' ? '/pt' : `/pt${withoutPt}`;
}
