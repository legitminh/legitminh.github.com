import type { ProjectId } from './projects';

/** one project card. a guide opens in the page; otherwise href leads to the project, in the page or elsewhere. */
export interface ProjectCard {
  name: string;
  guide?: ProjectId;
  href?: string;
  visualization?: string;
}

/** the project list, shared by the cards and the search. */
export const projectCards: ProjectCard[] = [
  { name: 'chaos gallery', href: 'https://legitminh.com/chaos.gallery/' },
  { name: 'siêu việt', href: 'https://legitminh.github.io/sieuviet.site/' },
  { name: 'notework', guide: 'notework' },
  { name: 'keyflow', guide: 'keyflow' },
  { name: 'discrete', guide: 'discrete' },
  { name: 'tallyhand', href: '#project/tallyhand' },
  { name: 'pomodoro', href: 'https://legitminh.com/pomodoro/?c=1680,240' },
  { name: 'rabit', href: '#project/rabit', visualization: '/images/projects/rabit.png' },
  { name: 'nhac.ode', href: 'https://legitminh.github.io/nha.code/' },
  { name: 'big red hacks 2026. waypoint', href: 'https://devpost.com/software/waypoint-sc6dbi' },
  // { name: 'encryption suite', href: 'https://legitminh.github.io/notework' },
  { name: 'previous personal site', href: 'https://legitminh.github.io/archive.legitminh.github.com/' },
  { name: 'focus flow', href: 'https://github.com/legitminh/FocusFlow' },
  { name: 'journey to the nest', href: 'https://minhn.itch.io/journeytothenest', visualization: '/images/projects/journey_to_the_nest.cover.png' },
  { name: 'beyond hope', href: 'https://github.com/legitminh/BeyondHope' },
  { name: 'astro fest 1', href: '#project/astro_fest_1', visualization: '/images/projects/astro-fest.png' },
  // { name: 'audio player', href: '#project/audio_player', visualization: '/images/youtube.webp' },
  { name: 'pep website', href: '#project/pep_website', visualization: '/images/projects/acba.webp' },
  { name: 'net zero hero', href: '#project/net_zero_hero', visualization: '/images/projects/net_zero_hero.cover.png' },
  // { name: 'youtube randomize', href: '#project/youtube_randomize', visualization: '/images/youtube.webp' },
  { name: 'piano game', href: '#project/piano_game', visualization: '/images/projects/TypingPiano.png' },
  { name: 'rsa steinography', href: 'https://minhn.itch.io/rsasteinography' },
  { name: 'astrofest', href: '#project/astrofest', visualization: '/images/projects/astro-fest.png' },
  { name: 'thirteen', href: 'https://minhn.itch.io/thirteen', visualization: '/images/projects/thirteen-beta.png' },
  { name: 'maze game', href: 'https://minhn.itch.io/mazegame', visualization: '/images/projects/maze-game.png' },
  { name: 'projectile motion calculator', href: 'https://minhn.itch.io/projectilemotioncalculator', visualization: '/images/projects/projectile-calculator.jpg' },
  { name: 'minesweeper', href: 'https://minhn.itch.io/minesweeper', visualization: '/images/projects/mine-sweeper.png' },
  { name: 'tetris', href: 'https://minhn.itch.io/tetris', visualization: '/images/projects/tetris.png' },
  { name: "conway's game of life", href: 'https://minhn.itch.io/conway', visualization: '/images/projects/conway-game-of-life.png' },
  { name: 'space colonizer', href: 'https://minhn.itch.io/space-colonizer', visualization: '/images/projects/space-colonizer.png' }
];
