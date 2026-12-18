import type {
  ClassPreset,
  PriorityOrderStep,
  PriorityStep,
  SkillMeta
} from '../../types/classes'
import { COMMON_ICONS, buildPrioritySteps, getCommonNodesForBranch } from '../commonSkills'

const HERO_SKILL_META = {
  S1: {
    skillName: 'Spirit Calibur',
    shortName: 'Spirit Calibur',
    icons: ['./icons/hero/spirit_calibur.png']
  },
  S2: {
    skillName: 'Ultrasonic Slash',
    shortName: 'Ultrasonic Slash',
    icons: ['./icons/hero/ultrasonic_slash.png']
  },
  S3: {
    skillName: 'Exquisite Wrath',
    shortName: 'Exquisite Wrath',
    icons: ['./icons/hero/exquisite_wrath.png']
  },
  M1: {
    skillName: 'HEXA Raging Blow',
    shortName: 'Raging Blow',
    icons: ['./icons/hero/hexa_raging_blow.png']
  },
  M2: {
    skillName: 'HEXA Rising Rage',
    shortName: 'Rising Rage',
    icons: ['./icons/hero/hexa_rising_rage.png']
  },
  M3: {
    skillName: 'Rending Edge / HEXA Beam Blade',
    shortName: 'Rending Edge',
    icons: ['./icons/hero/rending_edge.png', './icons/hero/hexa_beam_blade.png']
  },
  M4: {
    skillName: 'HEXA Cry Valhalla / HEXA Puncture / HEXA Final Attack',
    shortName: 'Cry Valhalla',
    icons: [
      './icons/hero/hexa_cry_valhalla.png',
      './icons/hero/hexa_puncture.png',
      './icons/hero/hexa_final_attack.png'
    ]
  },
  IC: {
    skillName: 'Instinctual Combo Boost',
    shortName: 'Instinctual Combo',
    icons: ['./icons/hero/instinctual_combo.png']
  },
  BSB: {
    skillName: 'Burning Soul Blade Boost',
    shortName: 'Burning Soul Blade',
    icons: ['./icons/hero/burning_soul_blade.png']
  },
  SI: {
    skillName: 'Sword Illusion Boost',
    shortName: 'Sword Illusion',
    icons: ['./icons/hero/sword_illusion.png']
  },
  WR: {
    skillName: 'Worldreaver Boost',
    shortName: 'Worldreaver',
    icons: ['./icons/hero/worldreaver.png']
  },
  HEC: {
    skillName: 'Sol Hecate',
    shortName: 'Sol Hecate',
    icons: [COMMON_ICONS.solHecate]
  },
  BLITZ: {
    skillName: 'HEXA Blitz Shield',
    shortName: 'Blitz Shield',
    icons: ['./icons/branches/explorer_warrior/hexa_blitz_shield.png']
  },
  STAT1: {
    skillName: 'HEXA Stat I',
    shortName: 'HEXA Stat I',
    icons: [COMMON_ICONS.hexaStat1]
  },
  STAT2: {
    skillName: 'HEXA Stat II',
    shortName: 'HEXA Stat II',
    icons: [COMMON_ICONS.hexaStat2]
  },
  STAT3: {
    skillName: 'HEXA Stat III',
    shortName: 'HEXA Stat III',
    icons: [COMMON_ICONS.hexaStat3]
  }
} as const satisfies Record<string, SkillMeta>

type HeroSkillKey = keyof typeof HERO_SKILL_META

const HERO_ORDER_RAW: readonly PriorityOrderStep<HeroSkillKey>[] = [
  ['M3', 1], ['M2', 1], ['M1', 9], ['M4', 1], ['HEC', 1], ['M2', 7], ['IC', 1], ['M1', 19],
  ['M4', 7], ['S3', 1], ['BSB', 1], ['M1', 29], ['BLITZ', 1], ['S3', 7], ['STAT1', 20], ['M2', 18],
  ['M3', 7], ['S1', 4], ['S2', 4], ['M4', 18], ['IC', 4], ['HEC', 4], ['M2', 29], ['SI', 1],
  ['S3', 9], ['BLITZ', 7], ['M4', 28], ['M3', 18], ['BSB', 4], ['S1', 7], ['S2', 7], ['S3', 19],
  ['HEC', 7], ['M4', 29], ['STAT2', 20], ['IC', 10], ['M1', 30], ['M3', 29], ['S1', 9], ['S2', 9],
  ['HEC', 9], ['BSB', 10], ['BLITZ', 9], ['IC', 25], ['SI', 4], ['S3', 29], ['STAT3', 20], ['M2', 30],
  ['HEC', 30], ['S1', 19], ['S2', 19], ['BSB', 20], ['BLITZ', 19], ['M4', 30], ['IC', 29], ['S1', 29],
  ['S2', 29], ['BSB', 28], ['SI', 20], ['M3', 30], ['BSB', 29], ['SI', 28], ['IC', 30], ['S1', 30],
  ['S2', 30], ['BLITZ', 29], ['SI', 29], ['BSB', 30], ['S3', 30], ['SI', 30], ['BLITZ', 30], ['WR', 30]
]

export const HERO_PRIORITY_STEPS: PriorityStep[] = buildPrioritySteps(
  HERO_SKILL_META,
  HERO_ORDER_RAW
)

export const HERO_CLASS: ClassPreset = {
  id: 'hero',
  name: 'Hero',
  branch: 'explorer_warrior',
  welcomeMessage: 'Welcome to the Hero Hexa Matrix Planner for 6th Job!',
  hexaStatTypes: ['ATT', 'Crit Damage', 'STR'],
  priorities: [
    {
      id: 'hero_energy_limited',
      name: 'Hero "Energy Limited" - Optimized Route',
      steps: HERO_PRIORITY_STEPS
    }
  ],
  nodes: {
    skills: [
      {
        id: 'hero-origin',
        name: 'Spirit Calibur',
        type: 'origin',
        customIcon: './icons/hero/spirit_calibur.png'
      },
      {
        id: 'hero-ascent',
        name: 'Ultrasonic Slash',
        type: 'origin',
        customIcon: './icons/hero/ultrasonic_slash.png'
      },
      {
        id: 'hero-skill-3',
        name: 'Exquisite Wrath',
        type: 'origin',
        customIcon: './icons/hero/exquisite_wrath.png'
      }
    ],
    enhancement: [
      {
        id: 'hero-enhance-1',
        name: 'Instinctual Combo Boost',
        type: 'boost',
        customIcon: './icons/hero/instinctual_combo.png'
      },
      {
        id: 'hero-enhance-2',
        name: 'Burning Soul Blade Boost',
        type: 'boost',
        customIcon: './icons/hero/burning_soul_blade.png'
      },
      {
        id: 'hero-enhance-3',
        name: 'Sword Illusion Boost',
        type: 'boost',
        customIcon: './icons/hero/sword_illusion.png'
      },
      {
        id: 'hero-enhance-4',
        name: 'Worldreaver Boost',
        type: 'boost',
        customIcon: './icons/hero/worldreaver.png'
      }
    ],
    mastery: [
      {
        id: 'hero-mastery-1',
        name: 'HEXA Raging Blow',
        type: 'mastery',
        customIcon: './icons/hero/hexa_raging_blow.png'
      },
      {
        id: 'hero-mastery-2',
        name: 'HEXA Rising Rage',
        type: 'mastery',
        customIcon: './icons/hero/hexa_rising_rage.png'
      },
      {
        id: 'hero-mastery-3',
        name: 'Rending Edge / HEXA Beam Blade',
        type: 'mastery',
        customIcon: './icons/hero/rending_edge.png',
        multiIcons: [
          './icons/hero/rending_edge.png',
          './icons/hero/hexa_beam_blade.png'
        ],
        subSkills: [
          { name: 'Rending Edge', icon: './icons/hero/rending_edge.png' },
          { name: 'HEXA Beam Blade', icon: './icons/hero/hexa_beam_blade.png' }
        ]
      },
      {
        id: 'hero-mastery-4',
        name: 'HEXA Cry Valhalla / HEXA Puncture / HEXA Final Attack',
        type: 'mastery',
        customIcon: './icons/hero/hexa_cry_valhalla.png',
        multiIcons: [
          './icons/hero/hexa_cry_valhalla.png',
          './icons/hero/hexa_puncture.png',
          './icons/hero/hexa_final_attack.png'
        ],
        subSkills: [
          { name: 'HEXA Cry Valhalla', icon: './icons/hero/hexa_cry_valhalla.png' },
          { name: 'HEXA Puncture', icon: './icons/hero/hexa_puncture.png' },
          { name: 'HEXA Final Attack', icon: './icons/hero/hexa_final_attack.png' }
        ]
      }
    ],
    common: getCommonNodesForBranch('explorer_warrior')
  }
}
