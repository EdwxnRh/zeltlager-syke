export const iconNames = ['sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam', 'rain', 'phone', 'arrow', 'plus', 'doc', 'heart', 'shield', 'star', 'wave', 'boot', 'mail', 'pill', 'music', 'bag', 'drop', 'tel'] as const
export type IconName = (typeof iconNames)[number]
