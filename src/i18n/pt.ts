import type { Dict } from './en';

export const pt: Dict = {
  lang: 'pt',
  meta: {
    title: 'Bundo Technologies — Laboratório independente de tecnologia para jogos',
    description:
      'Laboratório brasileiro e independente de tecnologia para jogos, criando ferramentas open-source de baixo nível para Linux, Windows e PlayStation 3. Criadores do Bones Engine, Bones RHI e Bones Audio.',
    ogLocale: 'pt_BR',
  },
  nav: {
    tools: 'Ferramentas',
    games: 'Jogos',
    about: 'Sobre',
    github: 'GitHub',
    switchLabel: 'English',
    switchShort: 'EN',
    switchHref: '/',
    switchLang: 'en',
  },
  hero: {
    badge: 'Laboratório independente de jogos · São Paulo, Brasil',
    titleLead: 'Ferramentas de baixo nível para',
    titleAccent: 'a próxima geração de jogos.',
    intro:
      'A Bundo Technologies transforma curiosidade em código C++ de baixo nível para Linux, Windows e PlayStation 3 — construindo tecnologia aberta para jogos que roda em qualquer lugar.',
    ctaPrimary: 'Conheça o Bones Engine',
    ctaSecondary: 'Ver no GitHub',
    mascotAlt: 'Bundo, o cachorro preto mascote da Bundo Technologies',
    statusLabel: 'Em construção',
    statusValue: 'Bones Engine v0.06',
    platforms: 'Linux · Windows · PS3',
  },
  stats: [
    { value: '3', label: 'Ferramentas open-source' },
    { value: '3', label: 'Plataformas alvo' },
    { value: '100%', label: 'Feito a céu aberto' },
  ],
  sections: {
    tools: {
      kicker: '01 — Ferramentas',
      title: 'Tecnologia aberta para jogos',
      subtitle:
        'A família Bones: blocos de construção focados e determinísticos para jogos e engines — do renderizador até a engine completa.',
    },
    games: {
      kicker: '02 — Jogos',
      title: 'Primeiro as ferramentas. Depois, os jogos.',
      body: 'O Bones Engine é a fundação. Jogos originais construídos em cima dele estão no laboratório — sem datas, sem hype, só experimentos que vão aparecer aqui quando estiverem prontos.',
      cardLabel: 'Em desenvolvimento',
      cardSub: 'Sem título ainda',
      footnote: 'Os anúncios vão sair primeiro no GitHub.',
    },
    about: {
      kicker: '03 — Sobre',
      title: 'Um laboratório pequeno com queda pelo metal.',
      body: [
        'A Bundo Technologies é um laboratório brasileiro e independente de tecnologia para jogos, sediado em São Paulo. Transformamos curiosidade em código C++ de baixo nível para Linux, Windows e PlayStation 3.',
        'Construímos as ferramentas que gostaríamos que existissem — engines, renderizadores e interfaces de áudio com orçamentos fixos, contratos explícitos e sem alocação escondida — e compartilhamos tudo a céu aberto.',
      ],
      locationLabel: 'Sede',
      location: 'São Paulo, Brasil',
      focusLabel: 'Foco',
      focus: 'C++ de baixo nível · Arquitetura de engine · Homebrew de PS3',
      openLabel: 'Trabalhando em',
      openValue: 'Público no GitHub',
    },
  },
  projects: {
    'bones-engine': {
      name: 'Bones Engine',
      tagline: 'Engine de jogos multiplataforma',
      description:
        'Uma engine baseada em GameObjects e Componentes para Windows, Linux e PlayStation 3, com toolchain em Zig, renderizador Vulkan redesenhado, física Jolt no roadmap e um novo editor em Qt6.',
      tags: ['C++', 'Zig', 'Vulkan', 'OpenGL', 'Qt6', 'PS3'],
    },
    bones_rhi: {
      name: 'Bones RHI',
      tagline: 'Interface de renderização determinística',
      description:
        'Uma interface de renderização 2D compacta para jogos pixel-art: orçamento fixo de comandos e backends escolhidos em tempo de compilação para PS3 RSX, Vulkan e testes headless.',
      tags: ['C', 'Nim', 'PS3 RSX', 'Vulkan'],
    },
    bones_audio: {
      name: 'Bones Audio',
      tagline: 'Interface de áudio determinística',
      description:
        'Uma camada de áudio compacta com pool fixo de vozes, zero alocação por efeito e backends em tempo de compilação para PS3, desktop e alvos headless.',
      tags: ['C', 'Nim', 'PS3', 'Desktop'],
    },
  },
  projectMeta: {
    featured: 'Projeto em destaque',
    viewRepo: 'Ver repositório',
    stars: 'estrelas',
    updated: 'Atualizado',
    openSource: 'Código aberto',
    repoLabel: 'Repositório',
  },
  terminal: {
    lines: [
      { prompt: '~/bundo $', cmd: 'whoami' },
      { out: 'bundo-technologies' },
      { prompt: '~/bundo $', cmd: 'cat lab.txt' },
      { out: 'local    : São Paulo, BR' },
      { out: 'foco     : C++ de baixo nível / engines / PS3' },
      { out: 'status   : construindo a céu aberto' },
      { prompt: '~/bundo $', cmd: '' },
    ],
  },
  footer: {
    tagline: 'Laboratório brasileiro independente de tecnologia para jogos',
    rights: 'Todos os direitos reservados.',
    built: 'Feito com Astro',
    github: 'GitHub',
  },
};
