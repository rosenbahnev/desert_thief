// A fake CanvasRenderingContext2D that records every method call and property set.
// ctx.calls is a list of { name, args }. Property sets are recorded as name 'set:<prop>'.
export function createFakeCtx() {
  const calls = [];
  const values = {};
  return new Proxy(values, {
    get(target, prop) {
      if (prop === 'calls') return calls;
      if (prop === 'measureText') return (t) => ({ width: String(t).length * 8 });
      if (prop in target) return target[prop];
      return (...args) => { calls.push({ name: prop, args }); };
    },
    set(target, prop, value) {
      target[prop] = value;
      calls.push({ name: 'set:' + String(prop), args: [value] });
      return true;
    },
  });
}
