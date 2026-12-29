import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const TAU = Math.PI*2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a)*t, ease = t => t*t*(3 - 2*t), V3 = THREE.Vector3;
export const rng = s => () => { s = (s*16807) % 2147483647; return s/2147483647; };
const hash = (x, y, z) => { let h = (x*374761393 + y*668265263 + z*1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0)/4294967295; };
export const noise = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = ease(x - i), g = ease(y - j), h = ease(z - k), L = (a, b, c) => hash(i + a, j + b, k + c); return mix(mix(mix(L(0, 0, 0), L(1, 0, 0), f), mix(L(0, 1, 0), L(1, 1, 0), f), g), mix(mix(L(0, 0, 1), L(1, 0, 1), f), mix(L(0, 1, 1), L(1, 1, 1), f), g), h)*2 - 1; };
export const C = h => new THREE.Color(h);

export const canvas = (w, h, draw, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
// a tiling normal map from a height function that repeats every 1
const normals = (n, k, height) => { const H = new Float32Array(n*n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) H[y*n + x] = height(x/n, y/n); const d = new Uint8Array(n*n*4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = (H[y*n + (x + 1)%n] - H[y*n + (x + n - 1)%n])*k, b = (H[((y + 1)%n)*n + x] - H[((y + n - 1)%n)*n + x])*k, l = 1/Math.hypot(a, b, 1), i = (y*n + x)*4; d[i] = (-a*l*.5 + .5)*255; d[i + 1] = (-b*l*.5 + .5)*255; d[i + 2] = (l*.5 + .5)*255; d[i + 3] = 255; } const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
const tn = (x, y, p, q, s) => { const w = (a, m) => ((a % m) + m) % m, i = Math.floor(x*p), j = Math.floor(y*q), f = ease(x*p - i), g = ease(y*q - j), L = (a, b) => hash(w(i + a, p), w(j + b, q), s); return mix(mix(L(0, 0), L(1, 0), f), mix(L(0, 1), L(1, 1), f), g); };
const nCrumb = normals(256, 2.6, (x, y) => tn(x, y, 18, 18, 1)*.5 + tn(x, y, 44, 44, 2)*.6 + tn(x, y, 96, 96, 3)*.4), nCream = normals(256, 5, (x, y) => tn(x, y, 3, 14, 4)*.5 + tn(x, y, 7, 40, 5)*.13), nPastry = normals(256, 3.2, (x, y) => tn(x, y, 3, 26, 6)*.6 + tn(x, y, 24, 60, 7)*.25), nPlaster = normals(256, 1.2, (x, y) => tn(x, y, 8, 8, 8)*.6 + tn(x, y, 60, 60, 9)*.3);
const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), ns = v => new THREE.Vector2(v, v);
export const MAT = { cream: std({ roughness: .52, normalMap: nCream, normalScale: ns(.30) }), piped: std({ roughness: .46 }), glaze: std({ roughness: .17, envMapIntensity: 1.15 }), crumb: std({ roughness: .92, normalMap: nCrumb, normalScale: ns(1.1) }), pastry: std({ roughness: .40, normalMap: nPastry, normalScale: ns(.75) }), matte: std({ roughness: .86 }), paint: std({ roughness: .42 }), flat: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), slab: new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#eceaff', emissiveIntensity: .27 }), flute: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), stone: new THREE.MeshLambertMaterial({ vertexColors: true }), wall: std({ roughness: .95, normalMap: nPlaster, normalScale: ns(.35) }), steel: std({ metalness: .85, roughness: .34, envMapIntensity: 1.5 }), brass: std({ metalness: .72, roughness: .27, envMapIntensity: 1.45 }) };

export const worldUV = (g, s, up) => { const p = g.attributes.position, t = g.attributes.uv; for (let i = 0; i < p.count; i++) t.setXY(i, p.getX(i)/s, (p.getZ(i) - p.getY(i))/s + (up || 0)); return g; };

// a smooth surface from a formula of (u, v), with exact normals and no seam
export function surf(nu, nv, fn, uvs = [1, 1]) {
  const P = [], N = [], T = [], I = [], e = 1e-3;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i/nu, v = j/nv, vv = clamp(v, 2*e, 1 - 2*e), p = fn(u, v), a = fn(u + e, vv), c = fn(u - e, vv), b = fn(u, vv + e), d = fn(u, vv - e), ax = a[0] - c[0], ay = a[1] - c[1], az = a[2] - c[2], bx = b[0] - d[0], by = b[1] - d[1], bz = b[2] - d[2], x = ay*bz - az*by, y = az*bx - ax*bz, z = ax*by - ay*bx, l = Math.sqrt(x*x + y*y + z*z) || 1; P.push(p[0], p[1], p[2]); N.push(x/l, y/l, z/l); T.push(u*uvs[0], v*uvs[1]); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = j*(nu + 1) + i, l = k + nu + 1; I.push(k, k + 1, l, k + 1, l + 1, l); }
  let vol = 0; for (let i = 0; i < I.length; i += 3) { const [q, r, s] = [I[i]*3, I[i + 1]*3, I[i + 2]*3]; vol += P[q]*(P[r + 1]*P[s + 2] - P[r + 2]*P[s + 1]) + P[q + 1]*(P[r + 2]*P[s] - P[r]*P[s + 2]) + P[q + 2]*(P[r]*P[s + 1] - P[r + 1]*P[s]); } if (vol < 0) { for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; for (let i = 0; i < N.length; i++) N[i] = -N[i]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); return g;
}
// turn an outline [r, y] (top centre to bottom) round an axis; warp(angle, r, y, v) may bend it
export const turn = (pts, seg = 64, warp, uvs = [6, 2], sub = 1) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const seen = new Map(), at = v => { let k = seen.get(v); if (!k) seen.set(v, k = find(v)); return k; }, find = v => { const s = clamp(v)*L.at(-1); let i = 1; while (i < pts.length - 1 && L[i] < s) i++; const t = (s - L[i - 1])/(L[i] - L[i - 1] || 1); return [mix(pts[i - 1][0], pts[i][0], t), mix(pts[i - 1][1], pts[i][1], t)]; }; return surf(seg, Math.max(6, pts.length*sub), (u, v) => { let [r, y] = at(v); const t = u*TAU; if (warp) [r, y] = warp(t, r, y, v); return [Math.cos(t)*r, y, Math.sin(t)*r]; }, uvs); };
export const arc = (cx, cy, r, a, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const t = mix(a, b, i/n)*Math.PI/180; return [cx + Math.cos(t)*r, cy + Math.sin(t)*r]; });
export const rbox = (w, h, d, r = .05, n = 2) => new RoundedBoxGeometry(w, h, d, n, Math.min(r, w*.49, h*.49, d*.49));
const mt = new THREE.Matrix4(), qt = new THREE.Quaternion(), eu = new THREE.Euler();
export const place = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => { const k = typeof s === 'number' ? [s, s, s] : s; return g.applyMatrix4(mt.compose(new V3(x, y, z), qt.setFromEuler(eu.set(rx, ry, rz, 'YXZ')), new V3(...k))); };

// collects shapes and welds them into one mesh per material
export class Bin {
  constructor() { this.m = {}; }
  add(key, g, colour) {
    const n = g.attributes.position.count, c = new Float32Array(n*3), p = g.attributes.position, q = g.attributes.normal, base = typeof colour === 'function' ? null : C(colour), t = new THREE.Color();
    for (let i = 0; i < n; i++) { const k = base || colour(p.getX(i), p.getY(i), p.getZ(i), q.getX(i), q.getY(i), q.getZ(i), t); c[i*3] = k.r; c[i*3 + 1] = k.g; c[i*3 + 2] = k.b; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); if (!g.index) g.setIndex([...Array(n).keys()]); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) g.deleteAttribute(a); (this.m[key] ||= []).push(g); return this;
  }
  geo() { return Object.entries(this.m).map(([k, l]) => [k, mergeGeometries(l)]); }
  build(group = new THREE.Group(), cast = true) { for (const [k, g] of this.geo()) { const m = new THREE.Mesh(g, MAT[k]); m.castShadow = cast; m.receiveShadow = !['flat', 'flute', 'brass', 'steel', 'paint'].includes(k); group.add(m); } return group; }
}
export const blob = canvas(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.55, 'rgba(255,255,255,.72)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }, false);
export const contact = (w, d, o = .5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI/2), new THREE.MeshBasicMaterial({ map: blob, color: '#1d0f16', transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.position.y = .012; m.renderOrder = 1; return m; };
