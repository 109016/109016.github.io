// 刚体物理 —— 移植自 LumiMMD 4.11.0（MIT, cmbh0/LumiMMD）的 physics/PhysicsWorld.kt、
// ModelPhysics.kt 与 PhysicsTuning.kt：纯 JS 的顺序冲量（PGS）求解器，语义与 Bullet 的
// 6DOF 弹簧关节 / 球-盒-胶囊碰撞 / MMD 分组掩码一致，PMX / PMD 里的刚体参数原样使用。
// 物理世界建立在模型自己的局部坐标系里（MMD 单位，不受舞台缩放影响）。
export const SHAPE_SPHERE = 0;
export const SHAPE_BOX = 1;
export const SHAPE_CAPSULE = 2;

export const MODE_STATIC = 0;       // 跟随骨骼（运动学）
export const MODE_DYNAMIC = 1;      // 物理演算
export const MODE_DYNAMIC_BONE = 2; // 物理演算 + 位置对齐骨骼

const INF = 1e30;
const PI = Math.PI;
const TWO_PI = Math.PI * 2;
const HALF_PI = Math.PI * 0.5;
const JOINT_ERP = 0.2;
const CONTACT_ERP = 0.2;
const CONTACT_SLOP = 0.02;
const MAX_CONTACT_BIAS = 30;
const MAX_SPEED = 1000;
const MAX_ANGULAR = 200;
const MAX_KINEMATIC_SPEED = 2000;
const C_NX = 40, C_NY = 41, C_NZ = 42, C_PX = 43, C_PY = 44, C_PZ = 45, C_DEPTH = 46;

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const wrapPi = (a) => {
  let r = a % TWO_PI;
  if (r > PI) r -= TWO_PI; else if (r < -PI) r += TWO_PI;
  return r;
};

export class PhysicsBody {
  constructor() {
    this.shape = SHAPE_SPHERE;
    this.radius = 0; this.halfHeight = 0;
    this.hx = 0; this.hy = 0; this.hz = 0;
    this.invMass = 0; this.invIx = 0; this.invIy = 0; this.invIz = 0;
    this.linDamp = 0; this.angDamp = 0; this.restitution = 0; this.friction = 0.5;
    this.groupBit = 1; this.mask = 0xffff; this.kinematic = true;
    // 状态
    this.px = 0; this.py = 0; this.pz = 0;
    this.qx = 0; this.qy = 0; this.qz = 0; this.qw = 1;
    this.vx = 0; this.vy = 0; this.vz = 0;
    this.wx = 0; this.wy = 0; this.wz = 0;
    // 运动学刚体：本帧起点与目标
    this.sx = 0; this.sy = 0; this.sz = 0;
    this.sqx = 0; this.sqy = 0; this.sqz = 0; this.sqw = 1;
    this.tx = 0; this.ty = 0; this.tz = 0;
    this.tqx = 0; this.tqy = 0; this.tqz = 0; this.tqw = 1;
    // 旋转矩阵（列主序：r[0..2] 是 X 轴）
    this.r = new Float64Array(9);
    this.r[0] = 1; this.r[4] = 1; this.r[8] = 1;
    this.minX = 0; this.minY = 0; this.minZ = 0;
    this.maxX = 0; this.maxY = 0; this.maxZ = 0;
  }
  setPose(x, y, z, rx, ry, rz, rw) {
    this.px = x; this.py = y; this.pz = z;
    this.qx = rx; this.qy = ry; this.qz = rz; this.qw = rw;
  }
}

export class PhysicsJoint {
  constructor() {
    this.a = -1; this.b = -1;
    this.posA = new Float64Array(3); this.rotA = new Float64Array(9);
    this.posB = new Float64Array(3); this.rotB = new Float64Array(9);
    this.linLo = new Float64Array(3); this.linHi = new Float64Array(3);
    this.angLo = new Float64Array(3); this.angHi = new Float64Array(3);
    this.linK = new Float64Array(3); this.angK = new Float64Array(3);
  }
}

export class PhysicsWorld {
  constructor() {
    this.bodies = [];
    this.joints = [];
    this.statics = [];
    this.staticMatrix = null;
    this.staticSkip = 0;
    this.sc = new Float64Array(4);
    this.gravityX = 0; this.gravityY = -98; this.gravityZ = 0;
    this.groundEnabled = true;
    this.groundNx = 0; this.groundNy = 1; this.groundNz = 0; this.groundD = 0;
    this.iterations = 10;
    this.fixedStep = 1 / 60;
    this.maxSubSteps = 3;
    this.windX = 0; this.windY = 0; this.windZ = 0;
    this.windTurbulence = 0;
    this.linDampScale = 1; this.angDampScale = 1;
    this.springScale = 1; this.limitScale = 1;
    this.clock = 0;
    this.accumulator = 0;
    this.pairs = new Int32Array(0);
    this.pairCount = 0;
    this.rowCount = 0;
    this._allocRows(512);
    this.t = new Float64Array(64);
    this.m3 = new Float64Array(27);
    this.lastContactCount = 0;
    this.groundIndex = -1;
    this.groundBody = new PhysicsBody();
    this.groundBody.kinematic = true;
    this.groundBody.friction = 0.5;
    this.groundBody.restitution = 0;
    this.groundBody.groupBit = 0;
    this.groundBody.mask = 0;
  }

  _allocRows(cap) {
    this.rowCap = cap;
    this.rowA = new Int32Array(cap);
    this.rowB = new Int32Array(cap);
    this.rowJ = new Float64Array(cap * 12);
    this.rowM = new Float64Array(cap * 12);
    this.rowEff = new Float64Array(cap);
    this.rowBias = new Float64Array(cap);
    this.rowLo = new Float64Array(cap);
    this.rowHi = new Float64Array(cap);
    this.rowLambda = new Float64Array(cap);
    this.rowFric = new Int32Array(cap);
    this.rowMu = new Float64Array(cap);
  }

  clear() {
    this.bodies.length = 0; this.joints.length = 0;
    this.pairCount = 0; this.accumulator = 0; this.groundIndex = -1;
  }

  growRows() {
    const cap = this.rowCap * 2;
    const grow = (src, n) => { const d = new Float64Array(n); d.set(src); return d; };
    const growI = (src, n) => { const d = new Int32Array(n); d.set(src); return d; };
    this.rowA = growI(this.rowA, cap); this.rowB = growI(this.rowB, cap);
    this.rowJ = grow(this.rowJ, cap * 12); this.rowM = grow(this.rowM, cap * 12);
    this.rowEff = grow(this.rowEff, cap); this.rowBias = grow(this.rowBias, cap);
    this.rowLo = grow(this.rowLo, cap); this.rowHi = grow(this.rowHi, cap);
    this.rowLambda = grow(this.rowLambda, cap); this.rowFric = growI(this.rowFric, cap);
    this.rowMu = grow(this.rowMu, cap);
    this.rowCap = cap;
  }

  finalizeSetup() {
    const n = this.bodies.length;
    let list = new Int32Array(Math.max(16, n * 8));
    let c = 0;
    for (let i = 0; i < n; i++) {
      const a = this.bodies[i];
      for (let j = i + 1; j < n; j++) {
        const b = this.bodies[j];
        if (a.kinematic && b.kinematic) continue;
        if ((a.groupBit & b.mask) === 0 || (b.groupBit & a.mask) === 0) continue;
        if (c + 2 > list.length) {
          const bigger = new Int32Array(list.length * 2); bigger.set(list); list = bigger;
        }
        list[c++] = i; list[c++] = j;
      }
    }
    this.pairs = list;
    this.pairCount = c / 2;
    // 地面用一个隐藏的静止刚体表示（放在刚体表末尾）
    this.bodies.push(this.groundBody);
    this.groundIndex = this.bodies.length - 1;
    for (const b of this.bodies) { this.updateRotation(b); this.updateAabb(b); }
  }

  resetVelocities() {
    for (const b of this.bodies) {
      b.vx = 0; b.vy = 0; b.vz = 0; b.wx = 0; b.wy = 0; b.wz = 0;
      b.sx = b.px; b.sy = b.py; b.sz = b.pz;
      b.sqx = b.qx; b.sqy = b.qy; b.sqz = b.qz; b.sqw = b.qw;
      b.tx = b.px; b.ty = b.py; b.tz = b.pz;
      b.tqx = b.qx; b.tqy = b.qy; b.tqz = b.qz; b.tqw = b.qw;
      this.updateRotation(b); this.updateAabb(b);
    }
    this.accumulator = 0;
  }

  setKinematicTarget(b, x, y, z, rx, ry, rz, rw) {
    b.tx = x; b.ty = y; b.tz = z;
    b.tqx = rx; b.tqy = ry; b.tqz = rz; b.tqw = rw;
  }

  step(dt) {
    if (dt <= 0) return 0;
    this.accumulator += dt;
    let steps = Math.floor(this.accumulator / this.fixedStep);
    if (steps <= 0) return 0;
    this.accumulator -= steps * this.fixedStep;
    if (steps > this.maxSubSteps) {
      steps = this.maxSubSteps;
      this.accumulator = 0;
    }
    for (const b of this.bodies) {
      if (!b.kinematic) continue;
      b.sx = b.px; b.sy = b.py; b.sz = b.pz;
      b.sqx = b.qx; b.sqy = b.qy; b.sqz = b.qz; b.sqw = b.qw;
    }
    for (let s = 0; s < steps; s++) this._subStep(this.fixedStep, (s + 1) / steps);
    return steps;
  }

  _subStep(h, alpha) {
    const invH = 1 / h;
    this.clock += h;
    const hasWind = this.windX !== 0 || this.windY !== 0 || this.windZ !== 0;
    // 1) 运动学刚体：插值到本子步的位置，并换算出速度
    for (const b of this.bodies) {
      if (b.kinematic) {
        const nx = b.sx + (b.tx - b.sx) * alpha;
        const ny = b.sy + (b.ty - b.sy) * alpha;
        const nz = b.sz + (b.tz - b.sz) * alpha;
        let tqx = b.tqx, tqy = b.tqy, tqz = b.tqz, tqw = b.tqw;
        if (b.sqx * tqx + b.sqy * tqy + b.sqz * tqz + b.sqw * tqw < 0) {
          tqx = -tqx; tqy = -tqy; tqz = -tqz; tqw = -tqw;
        }
        let nqx = b.sqx + (tqx - b.sqx) * alpha;
        let nqy = b.sqy + (tqy - b.sqy) * alpha;
        let nqz = b.sqz + (tqz - b.sqz) * alpha;
        let nqw = b.sqw + (tqw - b.sqw) * alpha;
        const l = Math.sqrt(nqx * nqx + nqy * nqy + nqz * nqz + nqw * nqw);
        if (l > 1e-12) { nqx /= l; nqy /= l; nqz /= l; nqw /= l; }
        else { nqx = 0; nqy = 0; nqz = 0; nqw = 1; }
        b.vx = (nx - b.px) * invH; b.vy = (ny - b.py) * invH; b.vz = (nz - b.pz) * invH;
        // ω = 2 · (q_new ⊗ q_old⁻¹).xyz / h
        let dx = -nqw * b.qx + nqx * b.qw - nqy * b.qz + nqz * b.qy;
        let dy = -nqw * b.qy + nqx * b.qz + nqy * b.qw - nqz * b.qx;
        let dz = -nqw * b.qz - nqx * b.qy + nqy * b.qx + nqz * b.qw;
        const dw = nqw * b.qw + nqx * b.qx + nqy * b.qy + nqz * b.qz;
        if (dw < 0) { dx = -dx; dy = -dy; dz = -dz; }
        b.wx = 2 * dx * invH; b.wy = 2 * dy * invH; b.wz = 2 * dz * invH;
        // 速度过大说明是瞬移（跳帧），不让它把头发打飞
        const v2 = b.vx * b.vx + b.vy * b.vy + b.vz * b.vz;
        if (v2 > MAX_KINEMATIC_SPEED * MAX_KINEMATIC_SPEED) {
          b.vx = 0; b.vy = 0; b.vz = 0; b.wx = 0; b.wy = 0; b.wz = 0;
        }
        b.px = nx; b.py = ny; b.pz = nz;
        b.qx = nqx; b.qy = nqy; b.qz = nqz; b.qw = nqw;
      } else {
        // 重力 + 阻尼（与 Bullet 相同：v *= (1 - damping)^dt）
        let ax = this.gravityX, ay = this.gravityY, az = this.gravityZ;
        if (hasWind) {
          let gust = 1;
          if (this.windTurbulence > 0) {
            const ph = b.px * 0.31 + b.py * 0.17 + b.pz * 0.23;
            gust = 1 + this.windTurbulence * (0.6 * Math.sin(this.clock * 2.1 + ph) + 0.4 * Math.sin(this.clock * 5.3 + ph * 2.7));
          }
          ax += this.windX * gust; ay += this.windY * gust; az += this.windZ * gust;
        }
        b.vx += ax * h; b.vy += ay * h; b.vz += az * h;
        const ld = Math.pow(clamp(1 - b.linDamp, 0, 1), h * this.linDampScale);
        const ad = Math.pow(clamp(1 - b.angDamp, 0, 1), h * this.angDampScale);
        b.vx *= ld; b.vy *= ld; b.vz *= ld;
        b.wx *= ad; b.wy *= ad; b.wz *= ad;
      }
      this.updateRotation(b);
      this.updateAabb(b);
    }

    // 2) 建立约束行
    this.rowCount = 0;
    for (const j of this.joints) this._buildJoint(j, h, invH);
    const contactStart = this.rowCount;
    this._collide(invH);
    this.lastContactCount = Math.floor((this.rowCount - contactStart) / 3);

    // 3) 迭代求解
    const n = this.rowCount;
    const bs = this.bodies;
    const rowA = this.rowA, rowB = this.rowB, rowJ = this.rowJ, rowM = this.rowM;
    const rowEff = this.rowEff, rowBias = this.rowBias, rowLo = this.rowLo, rowHi = this.rowHi;
    const rowLambda = this.rowLambda, rowFric = this.rowFric, rowMu = this.rowMu;
    for (let it = 0; it < this.iterations; it++) {
      for (let i = 0; i < n; i++) {
        const a = bs[rowA[i]];
        const b = bs[rowB[i]];
        const o = i * 12;
        const cdot = rowJ[o] * a.vx + rowJ[o + 1] * a.vy + rowJ[o + 2] * a.vz +
          rowJ[o + 3] * a.wx + rowJ[o + 4] * a.wy + rowJ[o + 5] * a.wz +
          rowJ[o + 6] * b.vx + rowJ[o + 7] * b.vy + rowJ[o + 8] * b.vz +
          rowJ[o + 9] * b.wx + rowJ[o + 10] * b.wy + rowJ[o + 11] * b.wz;
        let lo = rowLo[i];
        let hi = rowHi[i];
        const f = rowFric[i];
        if (f >= 0) {
          const lim = rowMu[i] * rowLambda[f];
          lo = -lim; hi = lim;
        }
        const old = rowLambda[i];
        let nl = old + rowEff[i] * (rowBias[i] - cdot);
        if (nl < lo) nl = lo; else if (nl > hi) nl = hi;
        const d = nl - old;
        if (d === 0) continue;
        rowLambda[i] = nl;
        a.vx += d * rowM[o]; a.vy += d * rowM[o + 1]; a.vz += d * rowM[o + 2];
        a.wx += d * rowM[o + 3]; a.wy += d * rowM[o + 4]; a.wz += d * rowM[o + 5];
        b.vx += d * rowM[o + 6]; b.vy += d * rowM[o + 7]; b.vz += d * rowM[o + 8];
        b.wx += d * rowM[o + 9]; b.wy += d * rowM[o + 10]; b.wz += d * rowM[o + 11];
      }
    }

    // 4) 积分
    for (const b of bs) {
      if (b.kinematic) continue;
      const v2 = b.vx * b.vx + b.vy * b.vy + b.vz * b.vz;
      if (v2 !== v2 || v2 > MAX_SPEED * MAX_SPEED) {
        if (v2 !== v2) { b.vx = 0; b.vy = 0; b.vz = 0; }
        else { const s = MAX_SPEED / Math.sqrt(v2); b.vx *= s; b.vy *= s; b.vz *= s; }
      }
      const w2 = b.wx * b.wx + b.wy * b.wy + b.wz * b.wz;
      if (w2 !== w2 || w2 > MAX_ANGULAR * MAX_ANGULAR) {
        if (w2 !== w2) { b.wx = 0; b.wy = 0; b.wz = 0; }
        else { const s = MAX_ANGULAR / Math.sqrt(w2); b.wx *= s; b.wy *= s; b.wz *= s; }
      }
      b.px += b.vx * h; b.py += b.vy * h; b.pz += b.vz * h;
      // q += 0.5 · ω ⊗ q · h
      const hx = b.wx * h * 0.5, hy = b.wy * h * 0.5, hz = b.wz * h * 0.5;
      const qx = b.qx, qy = b.qy, qz = b.qz, qw = b.qw;
      let nx = qx + (hx * qw + hy * qz - hz * qy);
      let ny = qy + (hy * qw + hz * qx - hx * qz);
      let nz = qz + (hz * qw + hx * qy - hy * qx);
      let nw = qw - (hx * qx + hy * qy + hz * qz);
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw);
      if (l > 1e-12 && l === l) { nx /= l; ny /= l; nz /= l; nw /= l; }
      else { nx = 0; ny = 0; nz = 0; nw = 1; }
      b.qx = nx; b.qy = ny; b.qz = nz; b.qw = nw;
    }
  }

  updateRotation(b) {
    const x = b.qx, y = b.qy, z = b.qz, w = b.qw;
    const x2 = x + x, y2 = y + y, z2 = z + z;
    const xx = x * x2, xy = x * y2, xz = x * z2;
    const yy = y * y2, yz = y * z2, zz = z * z2;
    const wx = w * x2, wy = w * y2, wz = w * z2;
    const r = b.r;
    r[0] = 1 - (yy + zz); r[1] = xy + wz; r[2] = xz - wy;
    r[3] = xy - wz; r[4] = 1 - (xx + zz); r[5] = yz + wx;
    r[6] = xz + wy; r[7] = yz - wx; r[8] = 1 - (xx + yy);
  }

  updateAabb(b) {
    const r = b.r;
    let ex, ey, ez;
    if (b.shape === SHAPE_BOX) {
      ex = Math.abs(r[0]) * b.hx + Math.abs(r[3]) * b.hy + Math.abs(r[6]) * b.hz;
      ey = Math.abs(r[1]) * b.hx + Math.abs(r[4]) * b.hy + Math.abs(r[7]) * b.hz;
      ez = Math.abs(r[2]) * b.hx + Math.abs(r[5]) * b.hy + Math.abs(r[8]) * b.hz;
    } else if (b.shape === SHAPE_CAPSULE) {
      ex = Math.abs(r[3]) * b.halfHeight + b.radius;
      ey = Math.abs(r[4]) * b.halfHeight + b.radius;
      ez = Math.abs(r[5]) * b.halfHeight + b.radius;
    } else {
      ex = b.radius; ey = b.radius; ez = b.radius;
    }
    b.minX = b.px - ex; b.minY = b.py - ey; b.minZ = b.pz - ez;
    b.maxX = b.px + ex; b.maxY = b.py + ey; b.maxZ = b.pz + ez;
  }

  // ------------------------------------------------------------------ 约束行

  _addRow(ia, ib, lax, lay, laz, aax, aay, aaz,
    lbx, lby, lbz, abx, aby, abz, bias, lo, hi) {
    if (this.rowCount >= this.rowCap) this.growRows();
    const a = this.bodies[ia];
    const b = this.bodies[ib];
    const i = this.rowCount;
    const o = i * 12;
    const rowJ = this.rowJ, rowM = this.rowM;
    rowJ[o] = lax; rowJ[o + 1] = lay; rowJ[o + 2] = laz;
    rowJ[o + 3] = aax; rowJ[o + 4] = aay; rowJ[o + 5] = aaz;
    rowJ[o + 6] = lbx; rowJ[o + 7] = lby; rowJ[o + 8] = lbz;
    rowJ[o + 9] = abx; rowJ[o + 10] = aby; rowJ[o + 11] = abz;
    rowM[o] = lax * a.invMass; rowM[o + 1] = lay * a.invMass; rowM[o + 2] = laz * a.invMass;
    this._invInertiaMul(a, aax, aay, aaz, rowM, o + 3);
    rowM[o + 6] = lbx * b.invMass; rowM[o + 7] = lby * b.invMass; rowM[o + 8] = lbz * b.invMass;
    this._invInertiaMul(b, abx, aby, abz, rowM, o + 9);
    let k = 0;
    for (let c = 0; c < 12; c++) k += rowJ[o + c] * rowM[o + c];
    if (k < 1e-12) return -1;
    this.rowA[i] = ia; this.rowB[i] = ib;
    this.rowEff[i] = 1 / k;
    this.rowBias[i] = bias;
    this.rowLo[i] = lo; this.rowHi[i] = hi;
    this.rowLambda[i] = 0;
    this.rowFric[i] = -1;
    this.rowMu[i] = 0;
    this.rowCount = i + 1;
    return i;
  }

  _invInertiaMul(b, x, y, z, out, o) {
    if (b.invMass === 0) { out[o] = 0; out[o + 1] = 0; out[o + 2] = 0; return; }
    const r = b.r;
    const lx = (r[0] * x + r[1] * y + r[2] * z) * b.invIx;
    const ly = (r[3] * x + r[4] * y + r[5] * z) * b.invIy;
    const lz = (r[6] * x + r[7] * y + r[8] * z) * b.invIz;
    out[o] = r[0] * lx + r[3] * ly + r[6] * lz;
    out[o + 1] = r[1] * lx + r[4] * ly + r[7] * lz;
    out[o + 2] = r[2] * lx + r[5] * ly + r[8] * lz;
  }

  _mul3(a, ao, b, bo, out, oo) {
    for (let c = 0; c < 3; c++) {
      const b0 = b[bo + c * 3], b1 = b[bo + c * 3 + 1], b2 = b[bo + c * 3 + 2];
      out[oo + c * 3] = a[ao] * b0 + a[ao + 3] * b1 + a[ao + 6] * b2;
      out[oo + c * 3 + 1] = a[ao + 1] * b0 + a[ao + 4] * b1 + a[ao + 7] * b2;
      out[oo + c * 3 + 2] = a[ao + 2] * b0 + a[ao + 5] * b1 + a[ao + 8] * b2;
    }
  }

  _buildJoint(jt, h, invH) {
    const a = this.bodies[jt.a];
    const b = this.bodies[jt.b];
    if (a.invMass === 0 && b.invMass === 0) return;
    const m3 = this.m3, t = this.t;
    this._mul3(a.r, 0, jt.rotA, 0, m3, 0);
    this._mul3(b.r, 0, jt.rotB, 0, m3, 9);
    const ar = a.r, br = b.r;
    // 锚点相对各自质心的偏移（世界朝向）
    const rax = ar[0] * jt.posA[0] + ar[3] * jt.posA[1] + ar[6] * jt.posA[2];
    const ray = ar[1] * jt.posA[0] + ar[4] * jt.posA[1] + ar[7] * jt.posA[2];
    const raz = ar[2] * jt.posA[0] + ar[5] * jt.posA[1] + ar[8] * jt.posA[2];
    const rbx = br[0] * jt.posB[0] + br[3] * jt.posB[1] + br[6] * jt.posB[2];
    const rby = br[1] * jt.posB[0] + br[4] * jt.posB[1] + br[7] * jt.posB[2];
    const rbz = br[2] * jt.posB[0] + br[5] * jt.posB[1] + br[8] * jt.posB[2];
    const dx = (b.px + rbx) - (a.px + rax);
    const dy = (b.py + rby) - (a.py + ray);
    const dz = (b.pz + rbz) - (a.pz + raz);
    const erp = JOINT_ERP * invH;

    // ---- 线性 3 轴：沿 A 侧关节坐标系的各轴 ----
    for (let i = 0; i < 3; i++) {
      const lo = jt.linLo[i];
      const hi = jt.linHi[i];
      const k = jt.linK[i] * this.springScale;
      const free = lo > hi;
      if (free && k === 0) continue;
      const nx = m3[i * 3], ny = m3[i * 3 + 1], nz = m3[i * 3 + 2];
      const diff = nx * dx + ny * dy + nz * dz;
      // rA × n, rB × n
      const cax = ray * nz - raz * ny, cay = raz * nx - rax * nz, caz = rax * ny - ray * nx;
      const cbx = rby * nz - rbz * ny, cby = rbz * nx - rbx * nz, cbz = rbx * ny - rby * nx;
      let limited = false;
      if (!free) {
        if (lo === hi) {
          this._addRow(jt.a, jt.b, -nx, -ny, -nz, -cax, -cay, -caz, nx, ny, nz, cbx, cby, cbz, -erp * (diff - lo), -INF, INF);
          limited = true;
        } else if (diff < lo) {
          this._addRow(jt.a, jt.b, -nx, -ny, -nz, -cax, -cay, -caz, nx, ny, nz, cbx, cby, cbz, -erp * (diff - lo), 0, INF);
          limited = true;
        } else if (diff > hi) {
          this._addRow(jt.a, jt.b, -nx, -ny, -nz, -cax, -cay, -caz, nx, ny, nz, cbx, cby, cbz, -erp * (diff - hi), -INF, 0);
          limited = true;
        }
      }
      if (!limited && k !== 0) {
        // 弹簧：等价于 Bullet 的「电机」——目标速度很大，但冲量被限制在 |k·Δ|·dt
        const force = diff * k;
        const maxImpulse = Math.abs(force) * h;
        if (maxImpulse > 0) {
          const target = -force * invH / this.iterations;
          this._addRow(jt.a, jt.b, -nx, -ny, -nz, -cax, -cay, -caz, nx, ny, nz, cbx, cby, cbz, target, -maxImpulse, maxImpulse);
        }
      }
    }

    // ---- 角度 3 轴 ----
    // M = RAᵀ · RB；按 Bullet 的 matrixToEulerXYZ 取角（度量的是 A 相对 B 的转动）
    const m00 = m3[0] * m3[9] + m3[1] * m3[10] + m3[2] * m3[11];
    const m10 = m3[3] * m3[9] + m3[4] * m3[10] + m3[5] * m3[11];
    const m20 = m3[6] * m3[9] + m3[7] * m3[10] + m3[8] * m3[11];
    const m01 = m3[0] * m3[12] + m3[1] * m3[13] + m3[2] * m3[14];
    const m11 = m3[3] * m3[12] + m3[4] * m3[13] + m3[5] * m3[14];
    const m21 = m3[6] * m3[12] + m3[7] * m3[13] + m3[8] * m3[14];
    const m22 = m3[6] * m3[15] + m3[7] * m3[16] + m3[8] * m3[17];
    const ang = t;
    if (m20 < 1) {
      if (m20 > -1) {
        ang[0] = Math.atan2(-m21, m22);
        ang[1] = Math.asin(m20);
        ang[2] = Math.atan2(-m10, m00);
      } else {
        ang[0] = -Math.atan2(m01, m11); ang[1] = -HALF_PI; ang[2] = 0;
      }
    } else {
      ang[0] = Math.atan2(m01, m11); ang[1] = HALF_PI; ang[2] = 0;
    }
    // 轴：axis0 = B 的 X，axis2 = A 的 Z
    const b0x = m3[9], b0y = m3[10], b0z = m3[11];
    const a2x = m3[6], a2y = m3[7], a2z = m3[8];
    let y1x = a2y * b0z - a2z * b0y, y1y = a2z * b0x - a2x * b0z, y1z = a2x * b0y - a2y * b0x;
    let l = Math.sqrt(y1x * y1x + y1y * y1y + y1z * y1z);
    if (l < 1e-6) return;
    y1x /= l; y1y /= l; y1z /= l;
    let x0x = y1y * a2z - y1z * a2y, x0y = y1z * a2x - y1x * a2z, x0z = y1x * a2y - y1y * a2x;
    l = Math.sqrt(x0x * x0x + x0y * x0y + x0z * x0z);
    if (l > 1e-6) { x0x /= l; x0y /= l; x0z /= l; }
    let z2x = b0y * y1z - b0z * y1y, z2y = b0z * y1x - b0x * y1z, z2z = b0x * y1y - b0y * y1x;
    l = Math.sqrt(z2x * z2x + z2y * z2y + z2z * z2z);
    if (l > 1e-6) { z2x /= l; z2y /= l; z2z /= l; }

    for (let i = 0; i < 3; i++) {
      const lo = jt.angLo[i] * this.limitScale;
      const hi = jt.angHi[i] * this.limitScale;
      const k = jt.angK[i] * this.springScale;
      const free = lo > hi;
      if (free && k === 0) continue;
      let ax, ay, az;
      if (i === 0) { ax = x0x; ay = x0y; az = x0z; }
      else if (i === 1) { ax = y1x; ay = y1y; az = y1z; }
      else { ax = z2x; ay = z2y; az = z2z; }
      let angle = ang[i];
      let limited = false;
      if (!free) {
        if (lo === hi) {
          this._addRow(jt.a, jt.b, 0, 0, 0, ax, ay, az, 0, 0, 0, -ax, -ay, -az, -erp * wrapPi(angle - lo), -INF, INF);
          limited = true;
        } else {
          // 与 btAdjustAngleToLimits 相同：越过 ±π 时选离限位更近的那个等价角
          if (angle < lo) {
            const dl = Math.abs(wrapPi(lo - angle)), dh = Math.abs(wrapPi(hi - angle));
            if (dl >= dh) angle += TWO_PI;
          } else if (angle > hi) {
            const dh = Math.abs(wrapPi(angle - hi)), dl = Math.abs(wrapPi(angle - lo));
            if (dl < dh) angle -= TWO_PI;
          }
          if (angle < lo) {
            this._addRow(jt.a, jt.b, 0, 0, 0, ax, ay, az, 0, 0, 0, -ax, -ay, -az, -erp * (angle - lo), 0, INF);
            limited = true;
          } else if (angle > hi) {
            this._addRow(jt.a, jt.b, 0, 0, 0, ax, ay, az, 0, 0, 0, -ax, -ay, -az, -erp * (angle - hi), -INF, 0);
            limited = true;
          }
        }
      }
      if (!limited && k !== 0) {
        const force = -angle * k;
        const maxImpulse = Math.abs(force) * h;
        if (maxImpulse > 0) {
          const target = force * invH / this.iterations;
          this._addRow(jt.a, jt.b, 0, 0, 0, ax, ay, az, 0, 0, 0, -ax, -ay, -az, target, -maxImpulse, maxImpulse);
        }
      }
    }
  }

  // ------------------------------------------------------------------ 碰撞

  _collide(invH) {
    const bs = this.bodies;
    const ps = this.pairs;
    for (let p = 0; p < this.pairCount; p++) {
      const ia = ps[p * 2];
      const ib = ps[p * 2 + 1];
      const a = bs[ia];
      const b = bs[ib];
      if (a.maxX < b.minX || b.maxX < a.minX || a.maxY < b.minY || b.maxY < a.minY || a.maxZ < b.minZ || b.maxZ < a.minZ) continue;
      const aBox = a.shape === SHAPE_BOX;
      const bBox = b.shape === SHAPE_BOX;
      if (!aBox && !bBox) {
        if (this._roundRound(a, b)) this._addContact(ia, ib, invH);
      } else if (aBox && bBox) {
        if (this._boxBox(a, b)) this._addContact(ia, ib, invH);
      } else if (aBox) {
        // 盒(A) vs 球/胶囊(B)：roundBox 给出的法线是从盒指向圆体，正好是 A→B
        if (this._roundBox(b, a)) this._addContact(ia, ib, invH);
      } else {
        if (this._roundBox(a, b)) {
          const t = this.t;
          t[C_NX] = -t[C_NX]; t[C_NY] = -t[C_NY]; t[C_NZ] = -t[C_NZ];
          this._addContact(ia, ib, invH);
        }
      }
    }
    if (this.groundEnabled && this.groundIndex >= 0) {
      for (let i = 0; i < bs.length; i++) {
        const b = bs[i];
        if (b.kinematic) continue;
        this._groundContacts(i, b, invH);
      }
    }
    if (this.statics.length && this.groundIndex >= 0) {
      for (let i = 0; i < bs.length; i++) {
        const b = bs[i];
        if (b.kinematic) continue;
        this._staticContacts(i, b, invH);
      }
    }
  }

  _staticContacts(ib, b, invH) {
    const m = this.staticMatrix;
    const s = m ? Math.sqrt(m[0] * m[0] + m[1] * m[1] + m[2] * m[2]) : 1;
    if (s < 1e-6) return;
    const r = b.r;
    const t = this.t, sc = this.sc;
    const count = b.shape === SHAPE_BOX ? 9 : b.shape === SHAPE_CAPSULE ? (b.halfHeight > 0 ? 3 : 1) : 1;
    for (let k = 0; k < count; k++) {
      let lx = b.px, ly = b.py, lz = b.pz;
      let rad = b.radius;
      if (b.shape === SHAPE_BOX) {
        if (k < 8) {
          const sx = (k & 1) === 0 ? -b.hx : b.hx;
          const sy = (k & 2) === 0 ? -b.hy : b.hy;
          const sz = (k & 4) === 0 ? -b.hz : b.hz;
          lx += r[0] * sx + r[3] * sy + r[6] * sz;
          ly += r[1] * sx + r[4] * sy + r[7] * sz;
          lz += r[2] * sx + r[5] * sy + r[8] * sz;
          rad = 0;
        } else rad = Math.min(b.hx, b.hy, b.hz);
      } else if (count === 3 && k < 2) {
        const h = k === 0 ? -b.halfHeight : b.halfHeight;
        lx += r[3] * h; ly += r[4] * h; lz += r[5] * h;
      }
      let wx = lx, wy = ly, wz = lz;
      if (m) {
        wx = m[0] * lx + m[4] * ly + m[8] * lz + m[12];
        wy = m[1] * lx + m[5] * ly + m[9] * lz + m[13];
        wz = m[2] * lx + m[6] * ly + m[10] * lz + m[14];
      }
      for (const st of this.statics) {
        if (st.ownerId === this.staticSkip) continue;
        if (!st.contact(wx, wy, wz, rad * s, sc)) continue;
        let nx = sc[0], ny = sc[1], nz = sc[2];
        if (m) {
          const ax = (m[0] * nx + m[1] * ny + m[2] * nz) / s;
          const ay = (m[4] * nx + m[5] * ny + m[6] * nz) / s;
          const az = (m[8] * nx + m[9] * ny + m[10] * nz) / s;
          nx = ax; ny = ay; nz = az;
        }
        t[C_NX] = nx; t[C_NY] = ny; t[C_NZ] = nz;
        t[C_PX] = lx - nx * rad; t[C_PY] = ly - ny * rad; t[C_PZ] = lz - nz * rad;
        t[C_DEPTH] = sc[3] / s;
        this._addContact(this.groundIndex, ib, invH);
      }
    }
  }

  _addContact(ia, ib, invH) {
    const a = this.bodies[ia];
    const b = this.bodies[ib];
    const t = this.t;
    const nx = t[C_NX], ny = t[C_NY], nz = t[C_NZ];
    const px = t[C_PX], py = t[C_PY], pz = t[C_PZ];
    const depth = t[C_DEPTH];
    const rax = px - a.px, ray = py - a.py, raz = pz - a.pz;
    const rbx = px - b.px, rby = py - b.py, rbz = pz - b.pz;
    // 法向相对速度（B 相对 A）
    const vrx = (b.vx + b.wy * rbz - b.wz * rby) - (a.vx + a.wy * raz - a.wz * ray);
    const vry = (b.vy + b.wz * rbx - b.wx * rbz) - (a.vy + a.wz * rax - a.wx * raz);
    const vrz = (b.vz + b.wx * rby - b.wy * rbx) - (a.vz + a.wx * ray - a.wy * rax);
    const vn = vrx * nx + vry * ny + vrz * nz;
    let bias = CONTACT_ERP * Math.max(0, depth - CONTACT_SLOP) * invH;
    if (bias > MAX_CONTACT_BIAS) bias = MAX_CONTACT_BIAS;
    const rest = a.restitution * b.restitution;
    if (rest > 0 && vn < -1) bias = Math.max(bias, -rest * vn);
    let cax = ray * nz - raz * ny, cay = raz * nx - rax * nz, caz = rax * ny - ray * nx;
    let cbx = rby * nz - rbz * ny, cby = rbz * nx - rbx * nz, cbz = rbx * ny - rby * nx;
    const normalRow = this._addRow(ia, ib, -nx, -ny, -nz, -cax, -cay, -caz, nx, ny, nz, cbx, cby, cbz, bias, 0, INF);
    if (normalRow < 0) return;
    const mu = a.friction * b.friction;
    if (mu <= 0) return;
    // 两个切向
    let t1x, t1y, t1z;
    if (Math.abs(nx) > 0.70710678) { t1x = ny; t1y = -nx; t1z = 0; }
    else { t1x = 0; t1y = nz; t1z = -ny; }
    const l = Math.sqrt(t1x * t1x + t1y * t1y + t1z * t1z);
    t1x /= l; t1y /= l; t1z /= l;
    const t2x = ny * t1z - nz * t1y, t2y = nz * t1x - nx * t1z, t2z = nx * t1y - ny * t1x;
    cax = ray * t1z - raz * t1y; cay = raz * t1x - rax * t1z; caz = rax * t1y - ray * t1x;
    cbx = rby * t1z - rbz * t1y; cby = rbz * t1x - rbx * t1z; cbz = rbx * t1y - rby * t1x;
    let row = this._addRow(ia, ib, -t1x, -t1y, -t1z, -cax, -cay, -caz, t1x, t1y, t1z, cbx, cby, cbz, 0, 0, 0);
    if (row >= 0) { this.rowFric[row] = normalRow; this.rowMu[row] = mu; }
    cax = ray * t2z - raz * t2y; cay = raz * t2x - rax * t2z; caz = rax * t2y - ray * t2x;
    cbx = rby * t2z - rbz * t2y; cby = rbz * t2x - rbx * t2z; cbz = rbx * t2y - rby * t2x;
    row = this._addRow(ia, ib, -t2x, -t2y, -t2z, -cax, -cay, -caz, t2x, t2y, t2z, cbx, cby, cbz, 0, 0, 0);
    if (row >= 0) { this.rowFric[row] = normalRow; this.rowMu[row] = mu; }
  }

  /** 球 / 胶囊 vs 球 / 胶囊：两条线段的最近点。 */
  _roundRound(a, b) {
    const ha = a.shape === SHAPE_CAPSULE ? a.halfHeight : 0;
    const hb = b.shape === SHAPE_CAPSULE ? b.halfHeight : 0;
    // 线段端点：中心 ± Y 轴 * 半高
    const p1x = a.px - a.r[3] * ha, p1y = a.py - a.r[4] * ha, p1z = a.pz - a.r[5] * ha;
    const d1x = a.r[3] * ha * 2, d1y = a.r[4] * ha * 2, d1z = a.r[5] * ha * 2;
    const p2x = b.px - b.r[3] * hb, p2y = b.py - b.r[4] * hb, p2z = b.pz - b.r[5] * hb;
    const d2x = b.r[3] * hb * 2, d2y = b.r[4] * hb * 2, d2z = b.r[5] * hb * 2;
    const rx = p1x - p2x, ry = p1y - p2y, rz = p1z - p2z;
    const aa = d1x * d1x + d1y * d1y + d1z * d1z;
    const ee = d2x * d2x + d2y * d2y + d2z * d2z;
    const f = d2x * rx + d2y * ry + d2z * rz;
    let s, u;
    if (aa <= 1e-9 && ee <= 1e-9) {
      s = 0; u = 0;
    } else if (aa <= 1e-9) {
      s = 0; u = clamp(f / ee, 0, 1);
    } else {
      const c = d1x * rx + d1y * ry + d1z * rz;
      if (ee <= 1e-9) {
        u = 0; s = clamp(-c / aa, 0, 1);
      } else {
        const bb = d1x * d2x + d1y * d2y + d1z * d2z;
        const denom = aa * ee - bb * bb;
        s = denom > 1e-9 ? clamp((bb * f - c * ee) / denom, 0, 1) : 0.5;
        u = (bb * s + f) / ee;
        if (u < 0) { u = 0; s = clamp(-c / aa, 0, 1); }
        else if (u > 1) { u = 1; s = clamp((bb - c) / aa, 0, 1); }
      }
    }
    const c1x = p1x + d1x * s, c1y = p1y + d1y * s, c1z = p1z + d1z * s;
    const c2x = p2x + d2x * u, c2y = p2y + d2y * u, c2z = p2z + d2z * u;
    let nx = c2x - c1x, ny = c2y - c1y, nz = c2z - c1z;
    const d2 = nx * nx + ny * ny + nz * nz;
    const rsum = a.radius + b.radius;
    if (d2 >= rsum * rsum) return false;
    const d = Math.sqrt(d2);
    if (d > 1e-6) { nx /= d; ny /= d; nz /= d; }
    else { nx = 0; ny = 1; nz = 0; }
    const depth = rsum - d;
    const t = this.t;
    t[C_NX] = nx; t[C_NY] = ny; t[C_NZ] = nz;
    const k = a.radius - depth * 0.5;
    t[C_PX] = c1x + nx * k; t[C_PY] = c1y + ny * k; t[C_PZ] = c1z + nz * k;
    t[C_DEPTH] = depth;
    return true;
  }

  /** 球 / 胶囊(s) vs 盒(box)。法线从盒指向圆体。 */
  _roundBox(s, box) {
    const br = box.r;
    const hh = s.shape === SHAPE_CAPSULE ? s.halfHeight : 0;
    // 线段两端变换到盒的局部空间
    const cx = s.px - box.px, cy = s.py - box.py, cz = s.pz - box.pz;
    const lcx = br[0] * cx + br[1] * cy + br[2] * cz;
    const lcy = br[3] * cx + br[4] * cy + br[5] * cz;
    const lcz = br[6] * cx + br[7] * cy + br[8] * cz;
    const ax = s.r[3] * hh, ay = s.r[4] * hh, az = s.r[5] * hh;
    const lax = br[0] * ax + br[1] * ay + br[2] * az;
    const lay = br[3] * ax + br[4] * ay + br[5] * az;
    const laz = br[6] * ax + br[7] * ay + br[8] * az;
    const p0x = lcx - lax, p0y = lcy - lay, p0z = lcz - laz;
    const dx = lax * 2, dy = lay * 2, dz = laz * 2;
    const dd = dx * dx + dy * dy + dz * dz;
    let u = 0.5;
    let spx = lcx, spy = lcy, spz = lcz;
    let bpx = 0, bpy = 0, bpz = 0;
    for (let it = 0; it < 5; it++) {
      spx = p0x + dx * u; spy = p0y + dy * u; spz = p0z + dz * u;
      bpx = clamp(spx, -box.hx, box.hx); bpy = clamp(spy, -box.hy, box.hy); bpz = clamp(spz, -box.hz, box.hz);
      if (dd < 1e-9) break;
      const nu = clamp(((bpx - p0x) * dx + (bpy - p0y) * dy + (bpz - p0z) * dz) / dd, 0, 1);
      if (Math.abs(nu - u) < 1e-4) { u = nu; break; }
      u = nu;
    }
    spx = p0x + dx * u; spy = p0y + dy * u; spz = p0z + dz * u;
    bpx = clamp(spx, -box.hx, box.hx); bpy = clamp(spy, -box.hy, box.hy); bpz = clamp(spz, -box.hz, box.hz);
    let nx = spx - bpx, ny = spy - bpy, nz = spz - bpz;
    const d2 = nx * nx + ny * ny + nz * nz;
    let depth;
    if (d2 > 1e-10) {
      const d = Math.sqrt(d2);
      if (d >= s.radius) return false;
      nx /= d; ny /= d; nz /= d;
      depth = s.radius - d;
    } else {
      // 圆体轴线已经在盒子内部：沿穿透最浅的面推出去
      const ex = box.hx - Math.abs(spx), ey = box.hy - Math.abs(spy), ez = box.hz - Math.abs(spz);
      if (ex <= ey && ex <= ez) { nx = spx >= 0 ? 1 : -1; ny = 0; nz = 0; depth = ex + s.radius; }
      else if (ey <= ez) { nx = 0; ny = spy >= 0 ? 1 : -1; nz = 0; depth = ey + s.radius; }
      else { nx = 0; ny = 0; nz = spz >= 0 ? 1 : -1; depth = ez + s.radius; }
      bpx = spx; bpy = spy; bpz = spz;
    }
    // 回到世界空间
    const t = this.t;
    t[C_NX] = br[0] * nx + br[3] * ny + br[6] * nz;
    t[C_NY] = br[1] * nx + br[4] * ny + br[7] * nz;
    t[C_NZ] = br[2] * nx + br[5] * ny + br[8] * nz;
    t[C_PX] = box.px + br[0] * bpx + br[3] * bpy + br[6] * bpz;
    t[C_PY] = box.py + br[1] * bpx + br[4] * bpy + br[7] * bpz;
    t[C_PZ] = box.pz + br[2] * bpx + br[5] * bpy + br[8] * bpz;
    t[C_DEPTH] = depth;
    return true;
  }

  /** 盒 vs 盒：分离轴定理，取穿透最浅的轴，生成一个接触点。法线 A→B。 */
  _boxBox(a, b) {
    const ar = a.r, br = b.r, t = this.t;
    const ahx = a.hx, ahy = a.hy, ahz = a.hz;
    const bhx = b.hx, bhy = b.hy, bhz = b.hz;
    const dx = b.px - a.px, dy = b.py - a.py, dz = b.pz - a.pz;
    let best = INF;
    let bnx = 0, bny = 0, bnz = 0;
    // 15 条候选轴
    for (let k = 0; k < 15; k++) {
      let nx, ny, nz;
      if (k < 3) { nx = ar[k * 3]; ny = ar[k * 3 + 1]; nz = ar[k * 3 + 2]; }
      else if (k < 6) { const c = (k - 3) * 3; nx = br[c]; ny = br[c + 1]; nz = br[c + 2]; }
      else {
        const i = Math.floor((k - 6) / 3) * 3;
        const j = ((k - 6) % 3) * 3;
        nx = ar[i + 1] * br[j + 2] - ar[i + 2] * br[j + 1];
        ny = ar[i + 2] * br[j] - ar[i] * br[j + 2];
        nz = ar[i] * br[j + 1] - ar[i + 1] * br[j];
        const l = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (l < 1e-4) continue;
        nx /= l; ny /= l; nz /= l;
      }
      const ra = Math.abs(ar[0] * nx + ar[1] * ny + ar[2] * nz) * ahx +
        Math.abs(ar[3] * nx + ar[4] * ny + ar[5] * nz) * ahy +
        Math.abs(ar[6] * nx + ar[7] * ny + ar[8] * nz) * ahz;
      const rb = Math.abs(br[0] * nx + br[1] * ny + br[2] * nz) * bhx +
        Math.abs(br[3] * nx + br[4] * ny + br[5] * nz) * bhy +
        Math.abs(br[6] * nx + br[7] * ny + br[8] * nz) * bhz;
      const dist = dx * nx + dy * ny + dz * nz;
      const overlap = ra + rb - Math.abs(dist);
      if (overlap <= 0) return false;
      // 棱-棱轴略微加一点惩罚，优先选面法线（更稳定）
      const score = k >= 6 ? overlap * 1.05 + 1e-4 : overlap;
      if (score < best) {
        best = score;
        if (dist < 0) { bnx = -nx; bny = -ny; bnz = -nz; } else { bnx = nx; bny = ny; bnz = nz; }
        t[C_DEPTH] = overlap;
      }
    }
    // A 上沿 +n 最远的顶点、B 上沿 -n 最远的顶点，取中点作为接触点
    let sax = a.px, say = a.py, saz = a.pz;
    let sbx = b.px, sby = b.py, sbz = b.pz;
    for (let i = 0; i < 3; i++) {
      const c = i * 3;
      const ea = i === 0 ? ahx : i === 1 ? ahy : ahz;
      const sa = ar[c] * bnx + ar[c + 1] * bny + ar[c + 2] * bnz >= 0 ? ea : -ea;
      sax += ar[c] * sa; say += ar[c + 1] * sa; saz += ar[c + 2] * sa;
      const eb = i === 0 ? bhx : i === 1 ? bhy : bhz;
      const sb = br[c] * bnx + br[c + 1] * bny + br[c + 2] * bnz >= 0 ? -eb : eb;
      sbx += br[c] * sb; sby += br[c + 1] * sb; sbz += br[c + 2] * sb;
    }
    t[C_NX] = bnx; t[C_NY] = bny; t[C_NZ] = bnz;
    t[C_PX] = (sax + sbx) * 0.5; t[C_PY] = (say + sby) * 0.5; t[C_PZ] = (saz + sbz) * 0.5;
    return true;
  }

  _groundContacts(ib, b, invH) {
    const nx = this.groundNx, ny = this.groundNy, nz = this.groundNz, d0 = this.groundD;
    // AABB 最低点都在地面之上就跳过
    const ex = (b.maxX - b.minX) * 0.5, ey = (b.maxY - b.minY) * 0.5, ez = (b.maxZ - b.minZ) * 0.5;
    const cdist = nx * (b.minX + ex) + ny * (b.minY + ey) + nz * (b.minZ + ez) - d0;
    if (cdist > Math.abs(nx) * ex + Math.abs(ny) * ey + Math.abs(nz) * ez) return;
    const ia = this.groundIndex;
    const t = this.t;
    if (b.shape === SHAPE_BOX) {
      const r = b.r;
      for (let k = 0; k < 8; k++) {
        const sx = (k & 1) === 0 ? -b.hx : b.hx;
        const sy = (k & 2) === 0 ? -b.hy : b.hy;
        const sz = (k & 4) === 0 ? -b.hz : b.hz;
        const x = b.px + r[0] * sx + r[3] * sy + r[6] * sz;
        const y = b.py + r[1] * sx + r[4] * sy + r[7] * sz;
        const z = b.pz + r[2] * sx + r[5] * sy + r[8] * sz;
        const d = nx * x + ny * y + nz * z - d0;
        if (d < 0) {
          t[C_NX] = nx; t[C_NY] = ny; t[C_NZ] = nz;
          t[C_PX] = x; t[C_PY] = y; t[C_PZ] = z; t[C_DEPTH] = -d;
          this._addContact(ia, ib, invH);
        }
      }
    } else {
      const hh = b.shape === SHAPE_CAPSULE ? b.halfHeight : 0;
      const ends = hh > 0 ? 2 : 1;
      for (let k = 0; k < ends; k++) {
        const s = ends === 1 ? 0 : (k === 0 ? -hh : hh);
        const x = b.px + b.r[3] * s, y = b.py + b.r[4] * s, z = b.pz + b.r[5] * s;
        const d = nx * x + ny * y + nz * z - d0 - b.radius;
        if (d < 0) {
          t[C_NX] = nx; t[C_NY] = ny; t[C_NZ] = nz;
          t[C_PX] = x - nx * b.radius; t[C_PY] = y - ny * b.radius; t[C_PZ] = z - nz * b.radius;
          t[C_DEPTH] = -d;
          this._addContact(ia, ib, invH);
        }
      }
    }
  }
}

// =====================================================================
// 四元数小工具（模型空间）
// =====================================================================
function quatFromEulerYXZ(rx, ry, rz, out, o) {
  const cx = Math.cos(rx * 0.5), sx = Math.sin(rx * 0.5);
  const cy = Math.cos(ry * 0.5), sy = Math.sin(ry * 0.5);
  const cz = Math.cos(rz * 0.5), sz = Math.sin(rz * 0.5);
  out[o] = cy * sx * cz + sy * cx * sz;
  out[o + 1] = sy * cx * cz - cy * sx * sz;
  out[o + 2] = cy * cx * sz - sy * sx * cz;
  out[o + 3] = cy * cx * cz + sy * sx * sz;
}
function quatMul(out, o, ax, ay, az, aw, bx, by, bz, bw) {
  out[o] = aw * bx + ax * bw + ay * bz - az * by;
  out[o + 1] = aw * by - ax * bz + ay * bw + az * bx;
  out[o + 2] = aw * bz + ax * by - ay * bx + az * bw;
  out[o + 3] = aw * bw - ax * bx - ay * by - az * bz;
}
function quatRotateX(qx, qy, qz, qw, x, y, z, out, o) {
  // v' = v + 2 * cross(q.xyz, cross(q.xyz, v) + q.w * v)
  const tx = 2 * (qy * z - qz * y);
  const ty = 2 * (qz * x - qx * z);
  const tz = 2 * (qx * y - qy * x);
  out[o] = x + qw * tx + (qy * tz - qz * ty);
  out[o + 1] = y + qw * ty + (qz * tx - qx * tz);
  out[o + 2] = z + qw * tz + (qx * ty - qy * tx);
}
function quatToMat3(x, y, z, w, m) {
  const x2 = x + x, y2 = y + y, z2 = z + z;
  const xx = x * x2, xy = x * y2, xz = x * z2;
  const yy = y * y2, yz = y * z2, zz = z * z2;
  const wx = w * x2, wy = w * y2, wz = w * z2;
  m[0] = 1 - (yy + zz); m[1] = xy + wz; m[2] = xz - wy;
  m[3] = xy - wz; m[4] = 1 - (xx + zz); m[5] = yz + wx;
  m[6] = xz + wy; m[7] = yz - wx; m[8] = 1 - (xx + yy);
}

// =====================================================================
// ModelPhysics —— 骨骼 ↔ 刚体同步
// =====================================================================
export class ModelPhysics {
  constructor(model) {
    this.model = model;
    const data = model.data, fmt = model.format, bones = model.bones;
    this.boneCount = bones.length;
    const world = this.world = new PhysicsWorld();
    const rbs = (data.rigidBodies || []);
    const count = rbs.length;
    this.count = count;
    this.bodies = new Array(count);
    this.boneOf = new Int32Array(count);
    this.mode = new Int32Array(count);
    this.offset = new Float64Array(count * 7);
    this.invOffset = new Float64Array(count * 7);
    this.enabled = true;
    this.needsReset = true;
    this.drivenBones = new Uint8Array(this.boneCount);
    this._tq = new Float64Array(16);

    const q = new Float64Array(4);
    const centerBone = fmt === 'pmd'
      ? Math.max(0, data.bones.findIndex(b => String(b.name || '').trim() === 'センター'))
      : -1;
    for (let i = 0; i < count; i++) {
      const d = rbs[i];
      const b = new PhysicsBody();
      const st = d.shapeType | 0;
      b.shape = st === SHAPE_BOX ? SHAPE_BOX : st === SHAPE_CAPSULE ? SHAPE_CAPSULE : SHAPE_SPHERE;
      const sx = Math.max(d.width || 0, 1e-3), sy = Math.max(d.height || 0, 0), sz = Math.max(d.depth || 0, 1e-3);
      if (b.shape === SHAPE_SPHERE) b.radius = sx;
      else if (b.shape === SHAPE_CAPSULE) { b.radius = sx; b.halfHeight = sy * 0.5; }
      else { b.hx = sx; b.hy = Math.max(sy, 1e-3); b.hz = sz; }
      const mode = clamp(d.type | 0, 0, 2);
      b.kinematic = mode === MODE_STATIC;
      if (!b.kinematic) {
        const mass = d.weight > 1e-6 ? d.weight : 1e-3;
        b.invMass = 1 / mass;
        // 惯性张量（与 Bullet 的 calculateLocalInertia 一致）
        let ix, iy, iz;
        if (b.shape === SHAPE_SPHERE) {
          ix = iy = iz = 0.4 * mass * b.radius * b.radius;
        } else {
          const lx = b.shape === SHAPE_CAPSULE ? 2 * b.radius : 2 * b.hx;
          const ly = b.shape === SHAPE_CAPSULE ? 2 * (b.radius + b.halfHeight) : 2 * b.hy;
          const lz = b.shape === SHAPE_CAPSULE ? 2 * b.radius : 2 * b.hz;
          ix = mass / 12 * (ly * ly + lz * lz);
          iy = mass / 12 * (lx * lx + lz * lz);
          iz = mass / 12 * (lx * lx + ly * ly);
        }
        b.invIx = ix > 1e-12 ? 1 / ix : 0;
        b.invIy = iy > 1e-12 ? 1 / iy : 0;
        b.invIz = iz > 1e-12 ? 1 / iz : 0;
      }
      b.linDamp = +d.positionDamping || 0;
      b.angDamp = +d.rotationDamping || 0;
      b.restitution = +d.restitution || 0;
      b.friction = d.friction === undefined ? 0.5 : +d.friction;
      b.groupBit = 1 << ((d.groupIndex | 0) & 15);
      b.mask = (d.groupTarget | 0) & 0xffff;
      quatFromEulerYXZ(+d.rotation[0] || 0, +d.rotation[1] || 0, +d.rotation[2] || 0, q, 0);
      // 刚体位置：PMX 给的是模型空间绝对位置；PMD 给的是相对关联骨骼的偏移
      let px = +d.position[0] || 0, py = +d.position[1] || 0, pz = +d.position[2] || 0;
      let bone = d.boneIndex === undefined ? -1 : (d.boneIndex | 0);
      if (fmt === 'pmd') {
        if (bone < 0 || bone >= bones.length) bone = centerBone;
        if (bone >= 0 && bone < bones.length) {
          const bp = data.bones[bone].position;
          px += bp[0]; py += bp[1]; pz += bp[2];
        }
      } else if (bone < 0 || bone >= bones.length) bone = -1;
      b.setPose(px, py, pz, q[0], q[1], q[2], q[3]);
      this.bodies[i] = b;
      world.bodies.push(b);
      this.boneOf[i] = bone;
      this.mode[i] = mode;

      // offset = boneBind⁻¹ · bodyBind = T(pos − bonePos) · R
      const o = i * 7;
      if (bone >= 0) {
        const bp = data.bones[bone].position;
        this.offset[o] = px - bp[0]; this.offset[o + 1] = py - bp[1]; this.offset[o + 2] = pz - bp[2];
      } else {
        this.offset[o] = px; this.offset[o + 1] = py; this.offset[o + 2] = pz;
      }
      this.offset[o + 3] = q[0]; this.offset[o + 4] = q[1]; this.offset[o + 5] = q[2]; this.offset[o + 6] = q[3];
      // 逆：R⁻¹ 与 −R⁻¹·t
      this.invOffset[o + 3] = -q[0]; this.invOffset[o + 4] = -q[1]; this.invOffset[o + 5] = -q[2]; this.invOffset[o + 6] = q[3];
      const ix = -this.offset[o], iy = -this.offset[o + 1], iz = -this.offset[o + 2];
      const iq = this.invOffset, io = o;
      // rotate(conj(q), -t)
      const tx = 2 * (iq[io + 4] * iz - iq[io + 5] * iy);
      const ty = 2 * (iq[io + 5] * ix - iq[io + 3] * iz);
      const tz = 2 * (iq[io + 3] * iy - iq[io + 4] * ix);
      this.invOffset[o] = ix + iq[io + 6] * tx + (iq[io + 4] * tz - iq[io + 5] * ty);
      this.invOffset[o + 1] = iy + iq[io + 6] * ty + (iq[io + 5] * tx - iq[io + 3] * tz);
      this.invOffset[o + 2] = iz + iq[io + 6] * tz + (iq[io + 3] * ty - iq[io + 4] * tx);
    }

    // 关节
    const jq = new Float64Array(4);
    const jm = new Float64Array(9);
    for (const d of (data.constraints || [])) {
      const ia = d.rigidBodyIndex1 | 0, ib = d.rigidBodyIndex2 | 0;
      if (!(ia >= 0 && ia < count) || !(ib >= 0 && ib < count)) continue;
      const a = this.bodies[ia], b = this.bodies[ib];
      const j = new PhysicsJoint();
      j.a = ia; j.b = ib;
      quatFromEulerYXZ(+d.rotation[0] || 0, +d.rotation[1] || 0, +d.rotation[2] || 0, jq, 0);
      quatToMat3(jq[0], jq[1], jq[2], jq[3], jm);
      world.updateRotation(a); world.updateRotation(b);
      this._relativeFrame(a, d.position, jm, j.posA, j.rotA);
      this._relativeFrame(b, d.position, jm, j.posB, j.rotB);
      for (let k = 0; k < 3; k++) {
        j.linLo[k] = +d.translationLimitation1[k] || 0;
        j.linHi[k] = +d.translationLimitation2[k] || 0;
        j.angLo[k] = +d.rotationLimitation1[k] || 0;
        j.angHi[k] = +d.rotationLimitation2[k] || 0;
        j.linK[k] = +d.springPosition[k] || 0;
        j.angK[k] = +d.springRotation[k] || 0;
      }
      world.joints.push(j);
    }
    world.groundD = model.physicsGroundY || 0;
    world.finalizeSetup();

    // 需要回写骨骼的动力学刚体，按骨骼层级（父在前）排序
    const list = [];
    for (let i = 0; i < count; i++) {
      if (this.mode[i] !== MODE_STATIC && this.boneOf[i] >= 0) {
        this.drivenBones[this.boneOf[i]] = 1;
        list.push(i);
      }
    }
    this.writeBack = list.sort((x, y) => this._depthOf(this.boneOf[x]) - this._depthOf(this.boneOf[y]));

    // 调参基准
    this.baseInvMass = new Float64Array(count);
    this.baseInvI = new Float64Array(count * 3);
    this.baseRadius = new Float64Array(count * 4);
    this.baseHalf = new Float64Array(count);
    for (let i = 0; i < count; i++) {
      const b = this.bodies[i];
      this.baseInvMass[i] = b.invMass;
      this.baseInvI[i * 3] = b.invIx; this.baseInvI[i * 3 + 1] = b.invIy; this.baseInvI[i * 3 + 2] = b.invIz;
      this.baseRadius[i * 4] = b.radius; this.baseRadius[i * 4 + 1] = b.hx; this.baseRadius[i * 4 + 2] = b.hy; this.baseRadius[i * 4 + 3] = b.hz;
      this.baseHalf[i] = b.halfHeight;
    }
    this.massScale = 1; this.sizeScale = 1;
    this.tuning = { ...DEFAULT_PHYSICS_TUNING };

    // 模型空间骨骼全局姿态缓存
    const n = this.boneCount;
    this.gPos = new Float64Array(n * 3);
    this.gQuat = new Float64Array(n * 4);
    this.computeGlobals();
    for (let i = 0; i < count; i++) { this._poseFromBone(i); const b = this.bodies[i]; b.setPose(this._tq[0], this._tq[1], this._tq[2], this._tq[3], this._tq[4], this._tq[5], this._tq[6]); }
    world.resetVelocities();
    this.needsReset = false;
  }

  _depthOf(bone) {
    let d = 0, p = this.model.bones[bone].parent;
    while (p && p.userData && p.userData.mi !== undefined) { d++; p = p.parent; }
    return d;
  }

  _relativeFrame(b, pos, rot, outPos, outRot) {
    const r = b.r;
    const dx = pos[0] - b.px, dy = pos[1] - b.py, dz = pos[2] - b.pz;
    outPos[0] = r[0] * dx + r[1] * dy + r[2] * dz;
    outPos[1] = r[3] * dx + r[4] * dy + r[5] * dz;
    outPos[2] = r[6] * dx + r[7] * dy + r[8] * dz;
    // outRot = Rᵀ · rot
    for (let c = 0; c < 3; c++) {
      const x = rot[c * 3], y = rot[c * 3 + 1], z = rot[c * 3 + 2];
      outRot[c * 3] = r[0] * x + r[1] * y + r[2] * z;
      outRot[c * 3 + 1] = r[3] * x + r[4] * y + r[5] * z;
      outRot[c * 3 + 2] = r[6] * x + r[7] * y + r[8] * z;
    }
  }

  /** 模型空间里从骨骼当前的 local（position + quaternion）重算所有全局姿态。 */
  computeGlobals() {
    const bones = this.model.bones, order = this.model.boneOrder, gp = this.gPos, gq = this.gQuat;
    for (let k = 0; k < order.length; k++) {
      const i = order[k];
      const b = bones[i];
      this._globalFromParent(i, b);
    }
  }

  _globalFromParent(i, b) {
    const gp = this.gPos, gq = this.gQuat;
    const o = i * 3, q = i * 4;
    const lp = b.position, lq = b.quaternion;
    const p = b.parent;
    const pi = p && p.userData ? p.userData.mi : undefined;
    if (pi === undefined) {
      gp[o] = lp.x; gp[o + 1] = lp.y; gp[o + 2] = lp.z;
      gq[q] = lq.x; gq[q + 1] = lq.y; gq[q + 2] = lq.z; gq[q + 3] = lq.w;
      return;
    }
    const po = pi * 3, pq = pi * 4;
    const tx = 2 * (gq[pq + 1] * lp.z - gq[pq + 2] * lp.y);
    const ty = 2 * (gq[pq + 2] * lp.x - gq[pq] * lp.z);
    const tz = 2 * (gq[pq] * lp.y - gq[pq + 1] * lp.x);
    gp[o] = gp[po] + lp.x + gq[pq + 3] * tx + (gq[pq + 1] * tz - gq[pq + 2] * ty);
    gp[o + 1] = gp[po + 1] + lp.y + gq[pq + 3] * ty + (gq[pq + 2] * tx - gq[pq] * tz);
    gp[o + 2] = gp[po + 2] + lp.z + gq[pq + 3] * tz + (gq[pq] * ty - gq[pq + 1] * tx);
    const ax = gq[pq], ay = gq[pq + 1], az = gq[pq + 2], aw = gq[pq + 3];
    const bx = lq.x, by = lq.y, bz = lq.z, bw = lq.w;
    gq[q] = aw * bx + ax * bw + ay * bz - az * by;
    gq[q + 1] = aw * by - ax * bz + ay * bw + az * bx;
    gq[q + 2] = aw * bz + ax * by - ay * bx + az * bw;
    gq[q + 3] = aw * bw - ax * bx - ay * by - az * bz;
  }

  /** 骨骼全局矩阵 × 偏移 → 刚体姿态，写到 _tq[0..6]（位置 + 四元数）。 */
  _poseFromBone(i) {
    const o = i * 7, tq = this._tq;
    const bone = this.boneOf[i];
    if (bone < 0) {
      for (let k = 0; k < 7; k++) tq[k] = this.offset[o + k];
      return;
    }
    const go = bone * 3, gq = bone * 4;
    const gpx = this.gPos[go], gpy = this.gPos[go + 1], gpz = this.gPos[go + 2];
    const ax = this.gQuat[gq], ay = this.gQuat[gq + 1], az = this.gQuat[gq + 2], aw = this.gQuat[gq + 3];
    const ox = this.offset[o], oy = this.offset[o + 1], oz = this.offset[o + 2];
    const tx = 2 * (ay * oz - az * oy), ty = 2 * (az * ox - ax * oz), tz = 2 * (ax * oy - ay * ox);
    tq[0] = gpx + ox + aw * tx + (ay * tz - az * ty);
    tq[1] = gpy + oy + aw * ty + (az * tx - ax * tz);
    tq[2] = gpz + oz + aw * tz + (ax * ty - ay * tx);
    // q = gq * offsetQ
    const bx = this.offset[o + 3], by = this.offset[o + 4], bz = this.offset[o + 5], bw = this.offset[o + 6];
    tq[3] = aw * bx + ax * bw + ay * bz - az * by;
    tq[4] = aw * by - ax * bz + ay * bw + az * bx;
    tq[5] = aw * bz + ax * by - ay * bx + az * bw;
    tq[6] = aw * bw - ax * bx - ay * by - az * bz;
  }

  requestReset() { this.needsReset = true; }
  setEnabled(on) { this.enabled = !!on; if (!on) this.needsReset = true; }

  /** 在「物理前」的骨骼更新（动作 + IK）之后调用：同步运动学刚体 → 模拟 → 写回骨骼。 */
  update(dt) {
    if (!this.count) return 0;
    if (!this.enabled) { this.needsReset = true; return 0; }
    this.computeGlobals();
    if (this.needsReset) {
      this.needsReset = false;
      for (let i = 0; i < this.count; i++) {
        this._poseFromBone(i);
        const b = this.bodies[i];
        b.setPose(this._tq[0], this._tq[1], this._tq[2], this._tq[3], this._tq[4], this._tq[5], this._tq[6]);
      }
      this.world.resetVelocities();
    } else {
      for (let i = 0; i < this.count; i++) {
        if (this.mode[i] !== MODE_STATIC) continue;
        this._poseFromBone(i);
        this.world.setKinematicTarget(this.bodies[i], this._tq[0], this._tq[1], this._tq[2], this._tq[3], this._tq[4], this._tq[5], this._tq[6]);
      }
      this.world.step(dt);
    }
    this._writeBackToBones();
    return this.world.lastContactCount;
  }

  _writeBackToBones() {
    const tq = this._tq;
    for (const i of this.writeBack) {
      const b = this.bodies[i];
      const bone = this.boneOf[i];
      const o = i * 7;
      // boneGlobal = bodyWorld · offset⁻¹
      const bqx = b.qx, bqy = b.qy, bqz = b.qz, bqw = b.qw;
      // q = b.q * invOffset.q（invOffset.q 已经是 offset.q 的共轭）
      const ix = this.invOffset[o + 3], iy = this.invOffset[o + 4], iz = this.invOffset[o + 5], iw = this.invOffset[o + 6];
      let nx = bqw * ix + bqx * iw + bqy * iz - bqz * iy;
      let ny = bqw * iy - bqx * iz + bqy * iw + bqz * ix;
      let nz = bqw * iz + bqx * iy - bqy * ix + bqz * iw;
      let nw = bqw * iw - bqx * ix - bqy * iy - bqz * iz;
      const l = Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw);
      if (l < 1e-6 || l !== l) continue;
      nx /= l; ny /= l; nz /= l; nw /= l;
      // 位置：b.p + b.q * invOffset.pos
      const ipx = this.invOffset[o], ipy = this.invOffset[o + 1], ipz = this.invOffset[o + 2];
      const tx = 2 * (bqy * ipz - bqz * ipy), ty = 2 * (bqz * ipx - bqx * ipz), tz = 2 * (bqx * ipy - bqy * ipx);
      let gpx = b.px + ipx + bqw * tx + (bqy * tz - bqz * ty);
      let gpy = b.py + ipy + bqw * ty + (bqz * tx - bqx * tz);
      let gpz = b.pz + ipz + bqw * tz + (bqx * ty - bqy * tx);
      const go = bone * 3, gq = bone * 4;
      if (this.mode[i] === MODE_DYNAMIC_BONE) {
        // 位置仍取骨骼（动画）的位置，只用物理的旋转；随后把刚体的位置对齐回骨骼
        gpx = this.gPos[go]; gpy = this.gPos[go + 1]; gpz = this.gPos[go + 2];
        this._tq[0] = gpx; this._tq[1] = gpy; this._tq[2] = gpz;
        // body pos = boneGlobal + rotate(newQ, offset.pos)
        const ox = this.offset[o], oy = this.offset[o + 1], oz = this.offset[o + 2];
        const ax2 = 2 * (ny * oz - nz * oy), ay2 = 2 * (nz * ox - nx * oz), az2 = 2 * (nx * oy - ny * ox);
        b.px = gpx + ox + nw * ax2 + (ny * az2 - nz * ay2);
        b.py = gpy + oy + nw * ay2 + (nz * ax2 - nx * az2);
        b.pz = gpz + oz + nw * az2 + (nx * ay2 - ny * ax2);
      }
      this._setBoneGlobal(bone, gpx, gpy, gpz, nx, ny, nz, nw);
      this._refreshSubtree(bone);
    }
  }

  /** 把模型空间的全局姿态写回骨骼的 local（相对父骨骼），并同步全局缓存。 */
  _setBoneGlobal(i, gpx, gpy, gpz, qx, qy, qz, qw) {
    const bone = this.model.bones[i];
    const p = bone.parent;
    const pi = p && p.userData ? p.userData.mi : undefined;
    let lx = gpx, ly = gpy, lz = gpz, lqx = qx, lqy = qy, lqz = qz, lqw = qw;
    if (pi !== undefined) {
      const po = pi * 3, pq = pi * 4;
      const ax = -this.gQuat[pq], ay = -this.gQuat[pq + 1], az = -this.gQuat[pq + 2], aw = this.gQuat[pq + 3];
      // local pos = conj(parentQ) * (globalPos - parentPos)
      const dx = gpx - this.gPos[po], dy = gpy - this.gPos[po + 1], dz = gpz - this.gPos[po + 2];
      const tx = 2 * (ay * dz - az * dy), ty = 2 * (az * dx - ax * dz), tz = 2 * (ax * dy - ay * dx);
      lx = dx + aw * tx + (ay * tz - az * ty);
      ly = dy + aw * ty + (az * tx - ax * tz);
      lz = dz + aw * tz + (ax * ty - ay * tx);
      // local q = conj(parentQ) * q
      lqx = aw * qx + ax * qw + ay * qz - az * qy;
      lqy = aw * qy - ax * qz + ay * qw + az * qx;
      lqz = aw * qz + ax * qy - ay * qx + az * qw;
      lqw = aw * qw - ax * qx - ay * qy - az * qz;
      const n = Math.sqrt(lqx * lqx + lqy * lqy + lqz * lqz + lqw * lqw);
      if (n > 1e-9) { lqx /= n; lqy /= n; lqz /= n; lqw /= n; } else { lqx = 0; lqy = 0; lqz = 0; lqw = 1; }
    }
    bone.position.set(lx, ly, lz);
    bone.quaternion.set(lqx, lqy, lqz, lqw);
    const o = i * 3, q = i * 4;
    this.gPos[o] = gpx; this.gPos[o + 1] = gpy; this.gPos[o + 2] = gpz;
    this.gQuat[q] = qx; this.gQuat[q + 1] = qy; this.gQuat[q + 2] = qz; this.gQuat[q + 3] = qw;
  }

  _refreshSubtree(i) {
    const kids = this.model.bones[i].children;
    for (let k = 0; k < kids.length; k++) {
      const c = kids[k];
      const mi = c.userData ? c.userData.mi : undefined;
      if (mi === undefined) continue;
      this._globalFromParent(mi, c);
      this._refreshSubtree(mi);
    }
  }

  applyTuning(t) {
    const world = this.world;
    this.tuning = { ...this.tuning, ...t };
    const tt = this.tuning;
    world.gravityX = tt.gravityX; world.gravityY = -98 * tt.gravity; world.gravityZ = tt.gravityZ;
    world.windX = tt.windX; world.windY = tt.windY; world.windZ = tt.windZ;
    world.windTurbulence = clamp(tt.turbulence, 0, 1);
    world.linDampScale = tt.damping; world.angDampScale = tt.angularDamping;
    world.springScale = tt.stiffness; world.limitScale = tt.limits;
    world.iterations = clamp(Math.round(tt.iterations), 1, 60);
    world.fixedStep = 1 / clamp(Math.round(tt.hz), 30, 240);
    world.maxSubSteps = clamp(Math.round(tt.maxSubSteps), 1, 12);
    world.groundEnabled = !!tt.ground;
    if (tt.mass !== this.massScale) {
      this.massScale = tt.mass;
      const k = 1 / Math.max(tt.mass, 1e-3);
      for (let i = 0; i < this.count; i++) {
        const b = this.bodies[i];
        if (b.kinematic && this.mode[i] === MODE_STATIC) continue;
        b.invMass = this.baseInvMass[i] * k;
        b.invIx = this.baseInvI[i * 3] * k; b.invIy = this.baseInvI[i * 3 + 1] * k; b.invIz = this.baseInvI[i * 3 + 2] * k;
      }
    }
    if (tt.colliderSize !== this.sizeScale) {
      this.sizeScale = tt.colliderSize;
      for (let i = 0; i < this.count; i++) {
        const b = this.bodies[i];
        b.radius = this.baseRadius[i * 4] * tt.colliderSize;
        b.hx = this.baseRadius[i * 4 + 1] * tt.colliderSize;
        b.hy = this.baseRadius[i * 4 + 2] * tt.colliderSize;
        b.hz = this.baseRadius[i * 4 + 3] * tt.colliderSize;
        b.halfHeight = this.baseHalf[i] * tt.colliderSize;
      }
    }
  }

  /** 让模拟空转一小会儿，让头发 / 裙子从初始姿势自然垂落。 */
  settle(seconds = 0.3) {
    if (!this.count || !this.enabled) return;
    const steps = Math.max(1, Math.round(seconds * 60));
    for (let i = 0; i < steps; i++) this.update(1 / 60);
  }
}

export const DEFAULT_PHYSICS_TUNING = {
  gravity: 1, gravityX: 0, gravityZ: 0,
  windX: 0, windY: 0, windZ: 0, turbulence: 0.5,
  mass: 1, damping: 1, angularDamping: 1, stiffness: 1, limits: 1, colliderSize: 1,
  hz: 60, maxSubSteps: 3, iterations: 10, ground: true
};
