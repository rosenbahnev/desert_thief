// Shared test helpers. Every test file imports from here.
export const DT = 1 / 60;
export function frames(n, fn) { for (let i = 0; i < n; i++) fn(i); }
export function near(a, b, eps = 1e-6) { return Math.abs(a - b) <= eps; }
