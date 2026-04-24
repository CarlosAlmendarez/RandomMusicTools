import type { NavItem } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { id: 'home',                label: 'Inicio',                href: '/',                       icon: 'home',   group: 'home'    },
  { id: 'afinador',           label: 'Afinador',              href: '/afinador',               icon: 'tuner',  group: 'strings' },
  { id: 'acordes-guitarra',   label: 'Acordes Guitarra',      href: '/acordes-guitarra',       icon: 'guitar', group: 'strings' },
  { id: 'acordes-ukulele',    label: 'Acordes Ukulele',       href: '/acordes-ukulele',        icon: 'uke',    group: 'strings' },
  { id: 'acordes-bajo',       label: 'Acordes Bajo',          href: '/acordes-bajo',           icon: 'bass',   group: 'strings' },
  { id: 'acordes-piano',      label: 'Acordes Piano',         href: '/acordes-piano',          icon: 'piano',  group: 'strings' },
  { id: 'escalas',            label: 'Escalas',               href: '/escalas',                icon: 'scale',  group: 'theory'  },
  { id: 'metronomo',          label: 'Metrónomo',             href: '/metronomo',              icon: 'metro',  group: 'theory'  },
  { id: 'groove',             label: 'Groove / Drum',         href: '/groove',                 icon: 'drum',   group: 'theory'  },
  { id: 'progresiones',       label: 'Progresiones',          href: '/progresiones',           icon: 'chord',  group: 'theory'  },
  { id: 'quinta',             label: 'Círculo de Quintas',    href: '/quinta',                 icon: 'circle', group: 'theory'  },
  { id: 'transponer',         label: 'Transponer',            href: '/transponer',             icon: 'arrow',  group: 'theory'  },
  { id: 'entrenamiento',      label: 'Entrenamiento Auditivo',href: '/entrenamiento-auditivo', icon: 'ear',    group: 'theory'  },
  { id: 'vocalizer',          label: 'Vocalizer',             href: '/vocalizer',              icon: 'mic',    group: 'theory'  },
]
