// Single source of truth for where the orbit nodes sit on screen, shared by
// OrbitNodes (rendering) and GestureController (hit-testing) so they never drift.
export function orbitRadius(w = window.innerWidth) {
  return Math.min(w * 0.38, 300);
}

export function nodeScreenPositions(nodes, w = window.innerWidth, h = window.innerHeight) {
  const r = orbitRadius(w);
  return nodes.map((n) => {
    const rad = (n.angle * Math.PI) / 180;
    return { id: n.id, x: w / 2 + Math.cos(rad) * r, y: h / 2 + Math.sin(rad) * r };
  });
}
