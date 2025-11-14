const iconPath = (filename: string) => new URL(`../assets/Icon/${filename}`, import.meta.url).href

export const ICONS = {
  pills: iconPath('pills-solid-full.svg'),
  clock: iconPath('clock-solid-full.svg'),
  shieldHalved: iconPath('shield-halved-solid-full.svg'),
  certificate: iconPath('certificate-solid-full.svg'),
  circleCheck: iconPath('circle-check-solid-full.svg'),
  heart: iconPath('heart-solid-full.svg'),
  prescriptionBottle: iconPath('prescription-bottle-medical-solid-full.svg'),
  notesMedical: iconPath('notes-medical-solid-full.svg'),
  heartPulse: iconPath('heart-pulse-solid-full.svg'),
  comments: iconPath('comments-solid-full.svg'),
  copy: iconPath('copy-regular.svg'),
  bug: iconPath('bug-solid.svg'),
  locationDot: iconPath('location-dot-solid-full.svg'),
  question: iconPath('bug-solid.svg'),
  xmark: iconPath('xmark-solid-full.svg'),
  tiaranaB: iconPath('calendar-solid.svg'),
  tiaranaC: iconPath('user-solid.svg'),
  whatsapp: iconPath('whatsapp-brands-solid-full.svg'),
  instagram: iconPath('instagram-brands-solid-full.svg'),
} as const

const iconClassMap: Record<string, string> = {
  'fa-solid fa-pills': ICONS.pills,
  'fa-solid fa-clock': ICONS.clock,
  'fa-solid fa-shield-alt': ICONS.shieldHalved,
  'fa-solid fa-certificate': ICONS.certificate,
  'fa-solid fa-check-circle': ICONS.circleCheck,
  'fa-solid fa-heart': ICONS.heart,
  'fa-solid fa-prescription-bottle-alt': ICONS.prescriptionBottle,
  'fa-solid fa-notes-medical': ICONS.notesMedical,
  'fa-solid fa-heartbeat': ICONS.heartPulse,
  'fa-solid fa-map-location-dot': ICONS.locationDot,
  'fa-solid fa-location-dot': ICONS.locationDot,
  'fa-solid fa-comments': ICONS.comments,
  'fa-solid fa-envelope': ICONS.comments,
  'fa-regular fa-calendar-check': ICONS.tiaranaB,
  'fa-solid fa-people-group': ICONS.tiaranaC,
  'fa-solid fa-pills-stacked': ICONS.pills,
  'fa-solid fa-phone': ICONS.whatsapp,
  'fa-solid fa-whatsapp': ICONS.whatsapp,
  'fa-regular fa-copy': ICONS.copy,
  'fab fa-whatsapp': ICONS.whatsapp,
  'fa-brands fa-whatsapp': ICONS.whatsapp,
  'fab fa-instagram': ICONS.instagram,
  'fa-brands fa-instagram': ICONS.instagram,
  'fab fa-facebook': ICONS.tiaranaC,
  'fa-brands fa-facebook': ICONS.tiaranaC,
  'fa-solid fa-bug': ICONS.question,
}

export const resolveIconImage = (iconClass?: string | null) => {
  if (!iconClass) return ''
  return iconClassMap[iconClass.trim()] ?? ''
}
