export const DEG = Math.PI / 180;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function qAxis(ax, ay, az, ang) {
  const s = Math.sin(ang / 2), c = Math.cos(ang / 2);
  return { x: ax * s, y: ay * s, z: az * s, w: c };
}

export function qMul(a, b) {
  return {
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z
  };
}

export function qNorm(q) {
  const len = Math.hypot(q.x, q.y, q.z, q.w);
  if (len < 1e-9) return { x: 0, y: 0, z: 0, w: 1 };
  return { x: q.x / len, y: q.y / len, z: q.z / len, w: q.w / len };
}

/** Euler degrees, R = Rz * Ry * Rx — identical to the Swift Quat(eulerDegrees:). */
export function qFromEuler(e) {
  const hx = e[0] * DEG / 2, hy = e[1] * DEG / 2, hz = e[2] * DEG / 2;
  const qx = { x: Math.sin(hx), y: 0, z: 0, w: Math.cos(hx) };
  const qy = { x: 0, y: Math.sin(hy), z: 0, w: Math.cos(hy) };
  const qz = { x: 0, y: 0, z: Math.sin(hz), w: Math.cos(hz) };
  return qMul(qMul(qz, qy), qx);
}

export function qInv(q) {
  return { x: -q.x, y: -q.y, z: -q.z, w: q.w };
}

export function qSlerp(a, b, t) {
  let bx = b.x, by = b.y, bz = b.z, bw = b.w;
  let d = a.x * bx + a.y * by + a.z * bz + a.w * bw;
  if (d < 0) { bx = -bx; by = -by; bz = -bz; bw = -bw; d = -d; }
  if (d > 0.9995) {
    return qNorm({
      x: a.x + (bx - a.x) * t, y: a.y + (by - a.y) * t,
      z: a.z + (bz - a.z) * t, w: a.w + (bw - a.w) * t
    });
  }
  const th = Math.acos(Math.min(1, d));
  const st = Math.sin(th);
  const wa = Math.sin((1 - t) * th) / st;
  const wb = Math.sin(t * th) / st;
  return {
    x: a.x * wa + bx * wb, y: a.y * wa + by * wb,
    z: a.z * wa + bz * wb, w: a.w * wa + bw * wb
  };
}

export function qToEuler(q) {
  const xx = q.x * q.x, yy = q.y * q.y, zz = q.z * q.z;
  const r00 = 1 - 2 * (yy + zz);
  const r01 = 2 * (q.x * q.y - q.z * q.w);
  const r10 = 2 * (q.x * q.y + q.z * q.w);
  const r11 = 1 - 2 * (xx + zz);
  const r20 = 2 * (q.x * q.z - q.y * q.w);
  const r21 = 2 * (q.y * q.z + q.x * q.w);
  const r22 = 1 - 2 * (xx + yy);
  const y = Math.asin(clamp(-r20, -1, 1));
  let x = 0, z = 0;
  if (Math.abs(r20) < 0.99995) {
    x = Math.atan2(r21, r22);
    z = Math.atan2(r10, r00);
  } else {
    z = Math.atan2(-r01, r11);
  }
  return [x / DEG, y / DEG, z / DEG];
}

/** keys: [{frame, euler:[x,y,z], position:[x,y,z]}] sorted by frame */
export function sampleBone(keys, rest, frame) {
  const restQ = qFromEuler(rest);
  if (!keys || keys.length === 0) return { q: restQ, euler: rest, pos: [0, 0, 0] };
  const first = keys[0], last = keys[keys.length - 1];
  if (keys.length === 1 || frame <= first.frame) {
    return { q: qFromEuler(first.euler), euler: first.euler, pos: first.position };
  }
  if (frame >= last.frame) {
    return { q: qFromEuler(last.euler), euler: last.euler, pos: last.position };
  }
  let lo = 0, hi = keys.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (keys[mid].frame <= frame) lo = mid; else hi = mid;
  }
  const a = keys[lo], b = keys[hi];
  if (Math.abs(frame - a.frame) < 0.001) return { q: qFromEuler(a.euler), euler: a.euler, pos: a.position };
  if (Math.abs(frame - b.frame) < 0.001) return { q: qFromEuler(b.euler), euler: b.euler, pos: b.position };
  const span = Math.max(1, b.frame - a.frame);
  const raw = (frame - a.frame) / span;
  const t = raw * raw * (3 - 2 * raw);
  const q = qSlerp(qFromEuler(a.euler), qFromEuler(b.euler), t);
  return {
    q,
    euler: qToEuler(q),
    pos: [
      a.position[0] + (b.position[0] - a.position[0]) * t,
      a.position[1] + (b.position[1] - a.position[1]) * t,
      a.position[2] + (b.position[2] - a.position[2]) * t
    ]
  };
}

export function sampleMorph(keys, frame) {
  if (!keys || keys.length === 0) return 0;
  const first = keys[0], last = keys[keys.length - 1];
  if (keys.length === 1 || frame <= first.frame) return clamp(first.value, 0, 1);
  if (frame >= last.frame) return clamp(last.value, 0, 1);
  let lo = 0, hi = keys.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (keys[mid].frame <= frame) lo = mid; else hi = mid;
  }
  const a = keys[lo], b = keys[hi];
  const span = Math.max(1, b.frame - a.frame);
  const t = (frame - a.frame) / span;
  return clamp(a.value + (b.value - a.value) * t, 0, 1);
}

export function sampleCamera(keys, frame) {
  if (!keys || keys.length === 0) return null;
  if (keys.length === 1 || frame <= keys[0].frame) return { ...keys[0].pose };
  const last = keys[keys.length - 1];
  if (frame >= last.frame) return { ...last.pose };
  let lo = 0, hi = keys.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (keys[mid].frame <= frame) lo = mid; else hi = mid;
  }
  const a = keys[lo].pose, b = keys[hi].pose;
  const span = Math.max(1, keys[hi].frame - keys[lo].frame);
  const raw = (frame - keys[lo].frame) / span;
  const t = raw * raw * (3 - 2 * raw);
  const mix = (p, q) => p + (q - p) * t;
  return {
    yaw: mix(a.yaw, b.yaw), pitch: mix(a.pitch, b.pitch),
    distance: mix(a.distance, b.distance), targetY: mix(a.targetY, b.targetY), fov: mix(a.fov, b.fov)
  };
}
