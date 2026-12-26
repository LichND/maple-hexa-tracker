import type {
  ClassPreset,
  PriorityOrderStep,
  PriorityStep,
  SkillMeta
} from '../../types/classes'
import { COMMON_ICONS, buildPrioritySteps, getCommonNodesForBranch } from '../commonSkills'

const REN_SKILL_META = {
  O: {
    skillName: 'Divided Heavens',
    shortName: 'Divided Heavens',
    icons: ['./icons/ren/divided_heavens.png']
  },
  ASC: {
    skillName: 'Heartbound Verse',
    shortName: 'Heartbound Verse',
    icons: ['./icons/ren/heartbound_verse.png']
  },
  S3: {
    skillName: 'Thousandfold Slash',
    shortName: 'Thousandfold Slash',
    icons: ['./icons/ren/thousandfold_slash.png']
  },
  M1: {
    skillName: 'HEXA Plum Blossom: Storm',
    shortName: 'Plum Blossom: Storm',
    icons: ['./icons/ren/hexa_plum_blossom_storm.png']
  },
  M2: {
    skillName: 'HEXA Spirit Strike',
    shortName: 'Spirit Strike',
    icons: ['./icons/ren/hexa_spirit_strike.png']
  },
  M3: {
    skillName: 'HEXA Wish Unending',
    shortName: 'Wish Unending',
    icons: ['./icons/ren/hexa_wish_unending.png']
  },
  M4: {
    skillName: 'HEXA Raining Blossoms',
    shortName: 'Raining Blossoms',
    icons: ['./icons/ren/hexa_raining_blossoms.png']
  },
  B1: {
    skillName: 'Thousand Blossom Flurry Boost',
    shortName: 'Thousand Blossom Flurry',
    icons: ['./icons/ren/thousand_blossom_flurry.png']
  },
  B2: {
    skillName: 'Soul Immeasurable Boost',
    shortName: 'Soul Immeasurable',
    icons: ['./icons/ren/soul_immeasurable.png']
  },
  B3: {
    skillName: 'Dancing Annihilation Boost',
    shortName: 'Dancing Annihilation',
    icons: ['./icons/ren/dancing_annihilation.png']
  },
  B4: {
    skillName: 'Blade of the Unbound Heart Boost',
    shortName: 'Blade of the Unbound Heart',
    icons: ['./icons/ren/blade_of_the_unbound_heart.png']
  },
  HEC: {
    skillName: 'Sol Hecate',
    shortName: 'Sol Hecate',
    icons: [COMMON_ICONS.solHecate]
  },
  LOTUS: {
    skillName: 'HEXA Lotus Flower',
    shortName: 'Lotus Flower',
    icons: ['./icons/branches/anima/hexa_lotus_flower.png']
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

type RenSkillKey = keyof typeof REN_SKILL_META

const REN_ORDER_RAW: readonly PriorityOrderStep<RenSkillKey>[] = [
  ['M3', 1], ['M1', 1], ['M2', 1], ['M3', 3], ['HEC', 1], ['M2', 2], ['M3', 4], ['M4', 3],
  ['M2', 3], ['M3', 5], ['M4', 4], ['M2', 4], ['M3', 6], ['B4', 1], ['M4', 5], ['M3', 7],
  ['M2', 5], ['M4', 6], ['M1', 2], ['M3', 8], ['M2', 6], ['M4', 7], ['M3', 9], ['B1', 1],
  ['M4', 8], ['M2', 7], ['M1', 3], ['S3', 2], ['M2', 8], ['M4', 9], ['M1', 4], ['LOTUS', 1],
  ['M2', 9], ['B2', 1], ['S3', 3], ['M1', 5], ['STAT1', 20], ['B3', 1], ['M1', 6], ['S3', 4],
  ['LOTUS', 2], ['ASC', 1], ['M1', 7], ['M3', 14], ['S3', 5], ['M1', 8], ['M3', 15], ['LOTUS', 3],
  ['S3', 6], ['M3', 16], ['M1', 9], ['M4', 15], ['O', 2], ['M3', 17], ['STAT2', 20], ['M2', 14],
  ['S3', 7], ['LOTUS', 4], ['M2', 15], ['M3', 18], ['M4', 16], ['M3', 19], ['S3', 8], ['M2', 16],
  ['M4', 17], ['O', 3], ['HEC', 2], ['LOTUS', 5], ['B4', 2], ['M4', 18], ['S3', 9], ['M2', 17],
  ['STAT3', 20], ['M4', 19], ['O', 4], ['M2', 18], ['LOTUS', 6], ['ASC', 2], ['HEC', 3], ['M2', 19],
  ['B4', 3], ['O', 5], ['LOTUS', 7], ['M3', 26], ['HEC', 4], ['ASC', 3], ['B4', 4], ['M1', 14],
  ['M3', 27], ['B1', 2], ['O', 6], ['LOTUS', 8], ['M1', 15], ['M3', 29], ['B4', 10], ['M4', 25],
  ['HEC', 5], ['M4', 26], ['LOTUS', 9], ['O', 7], ['M1', 16], ['ASC', 4], ['M4', 27], ['M2', 25],
  ['B1', 3], ['M2', 26], ['M1', 17], ['B2', 2], ['HEC', 6], ['O', 8], ['M4', 29], ['M2', 27],
  ['ASC', 5], ['S3', 14], ['M1', 18], ['B1', 4], ['O', 9], ['HEC', 7], ['M2', 29], ['S3', 15],
  ['M1', 19], ['ASC', 6], ['B3', 2], ['B1', 10], ['B2', 3], ['HEC', 8], ['S3', 16], ['ASC', 7],
  ['S3', 17], ['HEC', 9], ['B2', 4], ['B3', 3], ['S3', 18], ['ASC', 8], ['B2', 10], ['S3', 19],
  ['ASC', 9], ['B3', 4], ['M1', 26], ['LOTUS', 14], ['B4', 11], ['M1', 27], ['LOTUS', 15], ['B3', 10],
  ['M1', 29], ['LOTUS', 16], ['O', 13], ['M3', 30], ['O', 14], ['B4', 12], ['LOTUS', 17], ['B4', 20],
  ['O', 15], ['S3', 25], ['LOTUS', 18], ['S3', 26], ['M4', 30], ['O', 16], ['LOTUS', 19], ['B1', 11],
  ['S3', 27], ['M2', 30], ['HEC', 15], ['S3', 29], ['O', 17], ['B4', 30], ['B1', 12], ['O', 18],
  ['ASC', 14], ['O', 20], ['B2', 11], ['B1', 20], ['ASC', 15], ['O', 21], ['HEC', 16], ['O', 22],
  ['ASC', 16], ['B2', 12], ['LOTUS', 25], ['HEC', 30], ['LOTUS', 26], ['B3', 11], ['O', 30], ['ASC', 17],
  ['B2', 20], ['LOTUS', 27], ['B1', 30], ['ASC', 18], ['LOTUS', 29], ['B3', 12], ['M1', 30], ['ASC', 19],
  ['B3', 20], ['B2', 30], ['S3', 30], ['ASC', 25], ['B3', 30], ['ASC', 29], ['LOTUS', 30], ['ASC', 30]
]

export const REN_PRIORITY_STEPS: PriorityStep[] = buildPrioritySteps(
  REN_SKILL_META,
  REN_ORDER_RAW
)

export const REN_CLASS: ClassPreset = {
  id: 'ren',
  name: 'Ren',
  branch: 'anima',
  welcomeMessage: 'Welcome to the Ren Hexa Matrix Planner for 6th Job!',
  hexaStatTypes: ['ATT', 'STR', 'Crit Damage'],
  priorities: [
    {
      id: 'ren_gms_v273_heroic',
      name: 'Ren Hexa Upgrade Order (GMS v.273 / Heroic)',
      steps: REN_PRIORITY_STEPS
    }
  ],
  nodes: {
    skills: [
      {
        id: 'ren-origin',
        name: 'Divided Heavens',
        type: 'origin',
        customIcon: './icons/ren/divided_heavens.png'
      },
      {
        id: 'ren-ascent',
        name: 'Heartbound Verse',
        type: 'origin',
        customIcon: './icons/ren/heartbound_verse.png'
      },
      {
        id: 'ren-skill-3',
        name: 'Thousandfold Slash',
        type: 'origin',
        customIcon: './icons/ren/thousandfold_slash.png'
      }
    ],
    enhancement: [
      {
        id: 'ren-enhance-1',
        name: 'Thousand Blossom Flurry Boost',
        type: 'boost',
        customIcon: './icons/ren/thousand_blossom_flurry.png'
      },
      {
        id: 'ren-enhance-2',
        name: 'Soul Immeasurable Boost',
        type: 'boost',
        customIcon: './icons/ren/soul_immeasurable.png'
      },
      {
        id: 'ren-enhance-3',
        name: 'Dancing Annihilation Boost',
        type: 'boost',
        customIcon: './icons/ren/dancing_annihilation.png'
      },
      {
        id: 'ren-enhance-4',
        name: 'Blade of the Unbound Heart Boost',
        type: 'boost',
        customIcon: './icons/ren/blade_of_the_unbound_heart.png'
      }
    ],
    mastery: [
      {
        id: 'ren-mastery-1',
        name: 'HEXA Plum Blossom: Storm',
        type: 'mastery',
        customIcon: './icons/ren/hexa_plum_blossom_storm.png'
      },
      {
        id: 'ren-mastery-2',
        name: 'HEXA Spirit Strike',
        type: 'mastery',
        customIcon: './icons/ren/hexa_spirit_strike.png'
      },
      {
        id: 'ren-mastery-3',
        name: 'HEXA Wish Unending',
        type: 'mastery',
        customIcon: './icons/ren/hexa_wish_unending.png'
      },
      {
        id: 'ren-mastery-4',
        name: 'HEXA Raining Blossoms',
        type: 'mastery',
        customIcon: './icons/ren/hexa_raining_blossoms.png'
      }
    ],
    common: getCommonNodesForBranch('anima')
  }
}
