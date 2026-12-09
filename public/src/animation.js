export function getFrameIndex(frameCount, fps, time, loop = true) {
  const i = Math.floor(time * fps);
  return loop ? i % frameCount : Math.min(i, frameCount - 1);
}

// Position of frame number `index` in a sprite sheet with `columns` frames per row.
export function frameRect(index, fw, fh, columns) {
  return { sx: (index % columns) * fw, sy: Math.floor(index / columns) * fh };
}
