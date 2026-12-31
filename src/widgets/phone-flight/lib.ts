export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Розміри корпусу з `.device` у globals.css: рамка 10px, екран 284px, картинка починається під рядком стану 46px. */
export const DEVICE = { width: 304, height: 628, bezel: 10, statusBar: 46, screenWidth: 284 };

/** Положення корпусу: зсув і масштаб навколо його центру. */
export interface Pose {
  x: number;
  y: number;
  scale: number;
}

function poseAt(left: number, top: number, scale: number): Pose {
  return {
    x: left - (DEVICE.width * (1 - scale)) / 2,
    y: top - (DEVICE.height * (1 - scale)) / 2,
    scale,
  };
}

/** Старт: телефон точно на місці центрального в Hero. */
export function startPose(phone: Box): Pose {
  return poseAt(phone.left, phone.top, phone.width / DEVICE.width);
}

/** Фініш: картинка на екрані телефона точно збігається зі скриншотом у блоці Vinblick. */
export function endPose(shot: Box): Pose {
  const scale = shot.width / DEVICE.screenWidth;
  return poseAt(shot.left - DEVICE.bezel * scale, shot.top - (DEVICE.bezel + DEVICE.statusBar) * scale, scale);
}

/** Старт: низ телефона обрізаний краєм сцени Hero, як у макеті. */
export function startClip(phone: Box, stageBottom: number, radius: number) {
  // Висоту беремо з DEVICE: елемент у Hero нижчий за корпус, бо сцена його стискає.
  const visible = (stageBottom - phone.top) / (phone.width / DEVICE.width);
  const hidden = DEVICE.height - visible;
  if (hidden <= 0) return fullClip(radius);
  return `inset(-1px -1px ${hidden}px -1px round ${radius}px ${radius}px 0px 0px)`;
}

export function fullClip(radius: number) {
  return `inset(-1px -1px -1px -1px round ${radius}px ${radius}px ${radius}px ${radius}px)`;
}

/** Фініш: корпус і рядок стану зрізані, лишається сам скриншот. */
export function endClip(shot: Box, radius: number) {
  const scale = shot.width / DEVICE.screenWidth;
  const top = DEVICE.bezel + DEVICE.statusBar;
  const bottom = Math.max(0, DEVICE.height - top - shot.height / scale);
  const r = radius / scale;
  return `inset(${top}px ${DEVICE.bezel}px ${bottom}px ${DEVICE.bezel}px round ${r}px ${r}px ${r}px ${r}px)`;
}
