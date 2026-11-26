export interface ChartAxis {
  /** Axis label. Long labels wrap automatically; use "\n" to force a line break. */
  label: string
  /** How strong you are, from 1 to `chartScale` (decimals like 3.5 are fine). */
  level: number
}

export interface SkillGroup {
  title: string
  /** Radar chart shown above the list. 3 to 8 axes; 5 makes a pentagon. */
  chart: ChartAxis[]
  skills: { name: string; evidence?: string }[]
}

/** Top of the rating scale, and the number of rings drawn on every chart. */
export const chartScale = 5

/** Shown under the Skills heading so readers know what the charts measure. Set to '' to hide. */
export const chartNote = 'Self-assessed, from 1 (familiar) to 5 (expert).'

/**
 * Edit freely: change labels, levels, or add/remove axes and skills.
 * TODO: add one line of evidence per skill (where/how you used it).
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Research',
    chart: [
      { label: 'Usability Testing', level: 4.8 },
      { label: 'Contextual Research', level: 4.5 },
      { label: 'Sitemapping/IA', level: 4.2 },
      { label: 'Scenario Blueprint', level: 3.3 },
      { label: 'Data Synthesis', level: 3.6 },
    ],
    skills: [
      { name: 'User interviews' },
      { name: 'Usability testing' },
      { name: 'Contextual research' },
      { name: 'Data synthesis & analysis' },
      { name: 'Research planning & strategy' },
    ],
  },
  {
    title: 'Design',
    chart: [
      { label: 'Figma', level: 3.5 },
      { label: 'Miro', level: 4.2 },
      { label: 'Google Suite', level: 3.8 },
      { label: 'Canva', level: 4 },
      { label: 'Blender', level: 3 },
    ],
    skills: [
      { name: 'User flows & IA' },
      { name: 'Wireframing & prototyping' },
      { name: 'Interaction design' },
      { name: 'Service blueprints' },
      { name: 'Design systems' },
    ],
  },
  {
    title: 'Engineering',
    chart: [
      { label: 'React/\nReact Native', level: 5 },
      { label: 'Go/Rust/Python', level: 3.5 },
      { label: 'Git/CI-CD', level: 4.8 },
      { label: 'AI-assisted workflows', level: 4.5 },
      { label: 'AWS', level: 3.5 },
    ],
    skills: [
      {
        name: 'React & React Native',
        evidence: 'Built OmniPay: 120K+ users, 4.8★ App Store rating',
      },
      { name: 'Shared SDKs & component libraries', evidence: 'Used across OmniRetail apps' },
      { name: 'CI/CD & release pipelines', evidence: 'npm and app store publishing' },
      {
        name: 'Mobile team leadership',
        evidence: 'Mentored 2 engineers to mid-level within a year',
      },
      { name: 'AI-assisted workflows' },
    ],
  },
]
