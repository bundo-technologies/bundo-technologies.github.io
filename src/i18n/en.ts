export const en = {
  lang: 'en',
  meta: {
    title: 'Bundo Technologies — Independent game tech lab',
    description:
      'Brazilian independent game tech lab building low-level, open-source tools for Linux, Windows and PlayStation 3. Creators of Bones Engine, Bones RHI and Bones Audio.',
    ogLocale: 'en_US',
  },
  nav: {
    tools: 'Tools',
    games: 'Games',
    about: 'About',
    github: 'GitHub',
    switchLabel: 'Português',
    switchShort: 'PT',
    switchHref: '/pt/',
    switchLang: 'pt-BR',
  },
  hero: {
    badge: 'Independent game tech lab · São Paulo, Brazil',
    titleLead: 'Low-level tools for',
    titleAccent: 'the next generation of games.',
    intro:
      'Bundo Technologies turns curiosity into low-level C++ code for Linux, Windows and PlayStation 3 — building open game tech that ships everywhere.',
    ctaPrimary: 'Explore Bones Engine',
    ctaSecondary: 'View on GitHub',
    mascotAlt: 'Bundo, the black dog mascot of Bundo Technologies',
    statusLabel: 'Now building',
    statusValue: 'Bones Engine v0.06',
    platforms: 'Linux · Windows · PS3',
  },
  stats: [
    { value: '3', label: 'Open-source tools' },
    { value: '3', label: 'Target platforms' },
    { value: '100%', label: 'Built in the open' },
  ],
  sections: {
    tools: {
      kicker: '01 — Tools',
      title: 'Open-source game tech',
      subtitle:
        'The Bones family: focused, deterministic building blocks for games and engines — from the renderer up to the engine.',
    },
    games: {
      kicker: '02 — Games',
      title: 'Tools first. Games next.',
      body: 'Bones Engine is the foundation. Original games built on top of it are in the lab — no dates, no hype, just experiments that will show up here when they are ready.',
      cardLabel: 'In development',
      cardSub: 'No title yet',
      footnote: 'Announcements will land on GitHub first.',
    },
    about: {
      kicker: '03 — About',
      title: 'A small lab with a thing for the metal.',
      body: [
        'Bundo Technologies is a Brazilian independent game tech lab based in São Paulo. We turn curiosity into low-level C++ code for Linux, Windows and PlayStation 3.',
        'We build the tools we wish existed — engines, renderers and audio interfaces with fixed budgets, explicit contracts and no hidden allocation — and share them in the open.',
      ],
      locationLabel: 'Based in',
      location: 'São Paulo, Brazil',
      focusLabel: 'Focus',
      focus: 'Low-level C++ · Engine architecture · PS3 homebrew',
      openLabel: 'Working in',
      openValue: 'Public on GitHub',
    },
  },
  projects: {
    'bones-engine': {
      name: 'Bones Engine',
      tagline: 'Cross-platform game engine',
      description:
        'A GameObject and Component engine for Windows, Linux and PlayStation 3, with a Zig-based toolchain, a redesigned Vulkan renderer, Jolt physics on the roadmap and a new Qt6 editor.',
      tags: ['C++', 'Zig', 'Vulkan', 'OpenGL', 'Qt6', 'PS3'],
    },
    bones_rhi: {
      name: 'Bones RHI',
      tagline: 'Deterministic render hardware interface',
      description:
        'A small 2D render hardware interface for pixel-art games: fixed command budgets, compile-time backends for PS3 RSX, Vulkan and headless testing.',
      tags: ['C', 'Nim', 'PS3 RSX', 'Vulkan'],
    },
    bones_audio: {
      name: 'Bones Audio',
      tagline: 'Deterministic audio interface',
      description:
        'A compact audio layer with a fixed voice pool, zero per-cue allocation and compile-time backends for PS3, desktop and headless targets.',
      tags: ['C', 'Nim', 'PS3', 'Desktop'],
    },
  },
  projectMeta: {
    featured: 'Featured project',
    viewRepo: 'View repository',
    stars: 'stars',
    updated: 'Updated',
    openSource: 'Open source',
    repoLabel: 'Repository',
  },
  terminal: {
    lines: [
      { prompt: '~/bundo $', cmd: 'whoami' },
      { out: 'bundo-technologies' },
      { prompt: '~/bundo $', cmd: 'cat lab.txt' },
      { out: 'location : São Paulo, BR' },
      { out: 'focus    : low-level C++ / engines / PS3' },
      { out: 'status   : building in the open' },
      { prompt: '~/bundo $', cmd: '' },
    ],
  },
  footer: {
    tagline: 'Brazilian independent game tech lab',
    rights: 'All rights reserved.',
    built: 'Built with Astro',
    github: 'GitHub',
  },
} as const;

export type Dict = typeof en;
