import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HEX_R, HEX_SPACING, ISLANDS } from './data.js';

export function axialToWorld(q, r) {
  const x = HEX_SPACING * Math.sqrt(3) * (q + r / 2);
  const z = HEX_SPACING * 1.5 * r;
  return new THREE.Vector3(x, 0, z);
}

const DECK_Y = 0.3;

// ---------------------------------------------------------------------------
// Shared geometry / material caches (keeps 26 procedural islands cheap)
// ---------------------------------------------------------------------------
const geoCache = new Map();
function geo(key, build) {
  if (!geoCache.has(key)) geoCache.set(key, build());
  return geoCache.get(key);
}

const matCache = new Map();
function mat(color, { roughness = 0.72, metalness = 0.0 } = {}) {
  const key = `${color}|${roughness}|${metalness}`;
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness, envMapIntensity: 0.42 }));
  }
  return matCache.get(key);
}

// Emissive material factory — registered with the environment so windows,
// lanterns and night-market bulbs light up during dusk / night transitions.
function makeEmissiveMats(env) {
  const winWarm = new THREE.MeshStandardMaterial({
    name: 'Mat_WinWarm',
    color: '#f6e7c8',
    emissive: new THREE.Color('#ffbe55'),
    emissiveIntensity: 0,
    roughness: 0.4
  });
  const winCool = new THREE.MeshStandardMaterial({
    name: 'Mat_WinCool',
    color: '#dfeaf2',
    emissive: new THREE.Color('#58c7ff'),
    emissiveIntensity: 0,
    roughness: 0.35
  });
  const lampGlow = new THREE.MeshStandardMaterial({
    name: 'Mat_LampGlow',
    color: '#fff1cd',
    emissive: new THREE.Color('#ffd369'),
    emissiveIntensity: 0,
    roughness: 0.3
  });
  const neonSign = new THREE.MeshStandardMaterial({
    name: 'Mat_Neon',
    color: '#ffd9c7',
    emissive: new THREE.Color('#ff7a45'),
    emissiveIntensity: 0,
    roughness: 0.35
  });
  const glass = new THREE.MeshStandardMaterial({
    name: 'Mat_Glass',
    color: '#cfe3ec',
    transparent: true,
    opacity: 0.72,
    roughness: 0.12,
    metalness: 0.25,
    envMapIntensity: 0.9
  });
  env.registerEmissive(winWarm, 1.9);
  env.registerEmissive(winCool, 1.65);
  env.registerEmissive(lampGlow, 2.3);
  env.registerEmissive(neonSign, 2.1);
  return { winWarm, winCool, lampGlow, neonSign, glass };
}

function add(parent, geometry, material, [x, y, z] = [0, 0, 0], rot = null, scale = null, shadow = true) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  if (scale) m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

// ---------------------------------------------------------------------------
// Hero food props — the signature dish of each island, slightly oversized
// ---------------------------------------------------------------------------
function buildHero(kind, E, accent) {
  const g = new THREE.Group();
  let spin = 0;

  const cream = mat('#fff6ea');
  const bowlMat = mat('#f4efe3', { roughness: 0.5 });
  const woodMat = mat('#b4824f');
  const darkMat = mat('#4a2f22');

  switch (kind) {
    case 'boba': {
      add(g, geo('bobaCup', () => new THREE.CylinderGeometry(0.2, 0.15, 0.46, 20, 1, true)), E.glass, [0, 0.23, 0]);
      add(g, geo('bobaTea', () => new THREE.CylinderGeometry(0.185, 0.142, 0.4, 18)), mat('#c99b6e'), [0, 0.21, 0]);
      add(g, geo('bobaLid', () => new THREE.CylinderGeometry(0.22, 0.21, 0.05, 20)), cream, [0, 0.47, 0]);
      add(g, geo('straw', () => new THREE.CylinderGeometry(0.022, 0.022, 0.42, 8)), mat('#e05b4a'), [0.05, 0.62, 0], [0, 0, 0.17]);
      const pearl = geo('pearl', () => new THREE.SphereGeometry(0.035, 10, 8));
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        add(g, pearl, darkMat, [Math.cos(a) * 0.075, 0.055, Math.sin(a) * 0.075], null, null, false);
      }
      break;
    }
    case 'sunCake': {
      add(g, geo('cakeDisc', () => new THREE.CylinderGeometry(0.34, 0.34, 0.12, 24)), mat('#e8c177'), [0, 0.3, 0]);
      add(g, geo('cakeStamp', () => new THREE.CylinderGeometry(0.11, 0.11, 0.14, 16)), mat('#c2422f'), [0, 0.31, 0]);
      const ray = geo('ray', () => new THREE.BoxGeometry(0.17, 0.035, 0.05));
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        add(g, ray, mat('#f0cf84'), [Math.cos(a) * 0.43, 0.3, Math.sin(a) * 0.43], [0, -a, 0], null, false);
      }
      add(g, geo('heroStand', () => new THREE.CylinderGeometry(0.1, 0.14, 0.2, 10)), woodMat, [0, 0.1, 0]);
      spin = 0.3;
      break;
    }
    case 'riceTube': {
      add(g, geo('tube', () => new THREE.CylinderGeometry(0.19, 0.17, 0.4, 16)), mat('#c9a86b'), [0, 0.2, 0]);
      add(g, geo('tubeRim', () => new THREE.TorusGeometry(0.19, 0.022, 8, 18)), mat('#9c7a45'), [0, 0.39, 0], [Math.PI / 2, 0, 0], null, false);
      add(g, geo('riceDome', () => new THREE.SphereGeometry(0.175, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2)), cream, [0, 0.4, 0]);
      add(g, geo('porkSlab', () => new THREE.BoxGeometry(0.2, 0.05, 0.14)), mat('#8a4a2c'), [0, 0.47, 0], [0, 0.3, 0]);
      break;
    }
    case 'noodleBowl': {
      add(g, geo('bowl', () => new THREE.CylinderGeometry(0.28, 0.14, 0.2, 20)), bowlMat, [0, 0.11, 0]);
      add(g, geo('soup', () => new THREE.CylinderGeometry(0.255, 0.255, 0.03, 20)), mat('#c98f4a'), [0, 0.2, 0], null, null, false);
      add(g, geo('noodleCoil', () => new THREE.TorusGeometry(0.13, 0.038, 8, 20)), mat('#f2dd9d'), [0, 0.22, 0], [Math.PI / 2, 0, 0], null, false);
      add(g, geo('chopstick', () => new THREE.CylinderGeometry(0.014, 0.014, 0.46, 6)), woodMat, [0.05, 0.3, 0.05], [0.5, 0.3, 0.25], null, false);
      add(g, geo('chopstick2', () => new THREE.CylinderGeometry(0.014, 0.014, 0.46, 6)), woodMat, [0.09, 0.3, 0.02], [0.5, 0.3, 0.28], null, false);
      break;
    }
    case 'porkRice': {
      add(g, geo('bowl', () => new THREE.CylinderGeometry(0.28, 0.14, 0.2, 20)), bowlMat, [0, 0.11, 0]);
      add(g, geo('riceBig', () => new THREE.SphereGeometry(0.245, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2)), cream, [0, 0.2, 0]);
      add(g, geo('porkBig', () => new THREE.BoxGeometry(0.28, 0.08, 0.2)), mat('#7e4326'), [0, 0.28, 0], [0, 0.4, 0]);
      add(g, geo('porkFat', () => new THREE.BoxGeometry(0.28, 0.03, 0.2)), mat('#e0c0a0'), [0, 0.33, 0], [0, 0.4, 0], null, false);
      break;
    }
    case 'leafBowl': {
      add(g, geo('bowl', () => new THREE.CylinderGeometry(0.28, 0.14, 0.2, 20)), bowlMat, [0, 0.11, 0]);
      add(g, geo('maweiSoup', () => new THREE.SphereGeometry(0.25, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2)), mat('#4f8c3c'), [0, 0.195, 0], null, [1, 0.42, 1]);
      add(g, geo('sweetPotato', () => new THREE.SphereGeometry(0.06, 10, 8)), mat('#e8a33c'), [0.1, 0.27, 0.05], null, null, false);
      add(g, geo('leaf', () => new THREE.SphereGeometry(0.1, 10, 8)), mat('#6fae4a'), [-0.08, 0.26, -0.06], [0, 0, 0.4], [1.4, 0.18, 0.8], false);
      break;
    }
    case 'meatBall': {
      add(g, geo('mbPlate', () => new THREE.CylinderGeometry(0.3, 0.27, 0.06, 20)), bowlMat, [0, 0.03, 0]);
      add(g, geo('mbDome', () => new THREE.SphereGeometry(0.22, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2)), mat('#e6dcc0', { roughness: 0.35 }), [0, 0.06, 0], null, [1, 0.62, 1]);
      add(g, geo('mbSauce', () => new THREE.TorusGeometry(0.13, 0.035, 8, 18)), mat('#b63a2c'), [0, 0.17, 0], [Math.PI / 2, 0, 0], null, false);
      break;
    }
    case 'steamer': {
      const tier = geo('tier', () => new THREE.CylinderGeometry(0.26, 0.26, 0.11, 20));
      for (let i = 0; i < 3; i++) add(g, tier, mat('#c79a5e'), [0, 0.06 + i * 0.12, 0]);
      add(g, geo('steamLid', () => new THREE.CylinderGeometry(0.27, 0.22, 0.09, 20)), mat('#b08347'), [0, 0.46, 0]);
      const puff = geo('puff', () => new THREE.SphereGeometry(0.07, 10, 8));
      const steamMat = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, roughness: 1 });
      add(g, puff, steamMat, [0.06, 0.6, 0.02], null, null, false);
      add(g, puff, steamMat, [-0.05, 0.7, 0.05], null, [0.8, 0.8, 0.8], false);
      break;
    }
    case 'giftBox': {
      add(g, geo('gbox', () => new RoundedBoxGeometry(0.42, 0.3, 0.42, 2, 0.03)), mat(accent), [0, 0.15, 0]);
      add(g, geo('ribbonA', () => new THREE.BoxGeometry(0.45, 0.32, 0.07)), mat('#f7e3b8'), [0, 0.15, 0], null, null, false);
      add(g, geo('ribbonB', () => new THREE.BoxGeometry(0.07, 0.32, 0.45)), mat('#f7e3b8'), [0, 0.15, 0], null, null, false);
      add(g, geo('bow', () => new THREE.TorusGeometry(0.07, 0.025, 8, 14)), mat('#f7e3b8'), [0, 0.32, 0], [0, 0, Math.PI / 2], null, false);
      add(g, geo('gboxSmall', () => new RoundedBoxGeometry(0.26, 0.18, 0.26, 2, 0.03)), mat('#efd9b0'), [0.34, 0.09, 0.16], [0, 0.4, 0]);
      break;
    }
    case 'lantern': {
      add(g, geo('lanternPole', () => new THREE.CylinderGeometry(0.03, 0.035, 0.9, 8)), mat('#5e4634'), [0, 0.45, 0]);
      add(g, geo('lanternBody', () => new THREE.SphereGeometry(0.2, 18, 12)), E.neonSign, [0, 0.82, 0], null, [1, 0.8, 1]);
      add(g, geo('lanternCap', () => new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12)), mat('#8c2f22'), [0, 0.98, 0], null, null, false);
      add(g, geo('lanternTassel', () => new THREE.ConeGeometry(0.04, 0.12, 8)), mat('#e8c24a'), [0, 0.6, 0], [Math.PI, 0, 0], null, false);
      spin = 0.5;
      break;
    }
    case 'skewer': {
      add(g, geo('skStick', () => new THREE.CylinderGeometry(0.018, 0.018, 0.72, 6)), woodMat, [0, 0.36, 0]);
      const saus = geo('saus', () => new THREE.CapsuleGeometry(0.085, 0.1, 6, 12));
      add(g, saus, mat('#b4472f'), [0, 0.26, 0]);
      add(g, saus, mat('#c25a35'), [0, 0.45, 0]);
      add(g, geo('riceSaus', () => new THREE.CapsuleGeometry(0.095, 0.12, 6, 12)), cream, [0.21, 0.28, 0.02], [0, 0, 0.14]);
      break;
    }
    case 'drinkCup': {
      add(g, geo('dcCup', () => new THREE.CylinderGeometry(0.17, 0.13, 0.42, 18)), mat('#8c4a26', { roughness: 0.35 }), [0, 0.21, 0]);
      add(g, geo('dcBand', () => new THREE.CylinderGeometry(0.175, 0.16, 0.1, 18)), mat('#f4e6cd'), [0, 0.3, 0], null, null, false);
      add(g, geo('dcIce', () => new THREE.SphereGeometry(0.05, 8, 6)), E.glass, [0.04, 0.4, 0.02], null, null, false);
      add(g, geo('straw2', () => new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8)), mat('#e8c24a'), [-0.04, 0.58, 0], [0, 0, -0.14]);
      break;
    }
    case 'iceCream': {
      add(g, geo('icBowl', () => new THREE.CylinderGeometry(0.27, 0.16, 0.19, 20)), bowlMat, [0, 0.1, 0]);
      add(g, geo('icShave', () => new THREE.SphereGeometry(0.235, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2)), cream, [0, 0.19, 0]);
      add(g, geo('icBall', () => new THREE.SphereGeometry(0.1, 14, 10)), mat('#f3ddb0'), [-0.08, 0.4, 0.02]);
      add(g, geo('icBall2', () => new THREE.SphereGeometry(0.09, 14, 10)), mat('#b4462f'), [0.09, 0.38, -0.03]);
      add(g, geo('wafer', () => new THREE.BoxGeometry(0.06, 0.16, 0.02)), mat('#d9a95f'), [0.02, 0.5, 0.06], [0, 0, 0.2], null, false);
      break;
    }
    case 'iceTower': {
      add(g, geo('itCone', () => new THREE.ConeGeometry(0.22, 0.55, 18)), mat('#dca25c'), [0, 0.28, 0], [Math.PI, 0, 0]);
      add(g, geo('itBall', () => new THREE.SphereGeometry(0.17, 16, 12)), cream, [0, 0.64, 0]);
      add(g, geo('itBall2', () => new THREE.SphereGeometry(0.13, 16, 12)), mat('#8fb06a'), [0, 0.86, 0]);
      add(g, geo('itBall3', () => new THREE.SphereGeometry(0.1, 14, 10)), mat('#c96a4a'), [0, 1.02, 0]);
      add(g, geo('itStick', () => new THREE.BoxGeometry(0.05, 0.2, 0.02)), mat('#e8c98a'), [0.1, 1.05, 0], [0, 0, -0.25], null, false);
      spin = 0.35;
      break;
    }
    case 'porkKnuckle': {
      add(g, geo('pkPlate', () => new THREE.CylinderGeometry(0.31, 0.28, 0.06, 20)), bowlMat, [0, 0.03, 0]);
      add(g, geo('pkMeat', () => new THREE.SphereGeometry(0.2, 18, 14)), mat('#7c3f24', { roughness: 0.4 }), [0, 0.2, 0], null, [1.2, 0.95, 1]);
      add(g, geo('pkBone', () => new THREE.CylinderGeometry(0.045, 0.045, 0.3, 10)), cream, [0.25, 0.2, 0], [0, 0, Math.PI / 2], null, false);
      add(g, geo('pkSauce', () => new THREE.TorusGeometry(0.2, 0.03, 8, 18)), mat('#4a2412'), [0, 0.08, 0], [Math.PI / 2, 0, 0], null, false);
      break;
    }
    case 'cake': {
      add(g, geo('ckBase', () => new THREE.CylinderGeometry(0.26, 0.26, 0.22, 22)), mat('#f6e2c0'), [0, 0.11, 0]);
      add(g, geo('ckCream', () => new THREE.CylinderGeometry(0.27, 0.27, 0.06, 22)), cream, [0, 0.24, 0], null, null, false);
      add(g, geo('ckBerry', () => new THREE.SphereGeometry(0.055, 10, 8)), mat('#c23b4a'), [0, 0.3, 0], null, null, false);
      add(g, geo('ckBerry2', () => new THREE.SphereGeometry(0.045, 10, 8)), mat('#c23b4a'), [0.14, 0.29, 0.1], null, null, false);
      add(g, geo('ckStand', () => new THREE.CylinderGeometry(0.2, 0.26, 0.05, 20)), bowlMat, [0, 0.02, 0], null, null, false);
      break;
    }
    default:
      break;
  }
  return { group: g, spin };
}

// ---------------------------------------------------------------------------
// Landmark builders
// ---------------------------------------------------------------------------
function buildStallRow(g, E, accent) {
  // Night-market entrance arch
  const archMat = mat('#b03a2a');
  add(g, geo('archPost', () => new THREE.BoxGeometry(0.12, 0.95, 0.12)), archMat, [-0.62, 0.48, 0.95]);
  add(g, geo('archPost', () => new THREE.BoxGeometry(0.12, 0.95, 0.12)), archMat, [0.62, 0.48, 0.95]);
  add(g, geo('archBeam', () => new THREE.BoxGeometry(1.46, 0.26, 0.16)), archMat, [0, 1.02, 0.95]);
  add(g, geo('archSign', () => new THREE.BoxGeometry(1.1, 0.17, 0.05)), E.neonSign, [0, 1.02, 1.04], null, null, false);

  // Two rows of stalls facing a central lane
  const counter = geo('stallCounter', () => new RoundedBoxGeometry(0.58, 0.34, 0.42, 2, 0.03));
  const awning = geo('stallAwning', () => new THREE.BoxGeometry(0.66, 0.05, 0.5));
  const pole = geo('stallPole', () => new THREE.CylinderGeometry(0.022, 0.022, 0.62, 6));
  const bulb = geo('bulb', () => new THREE.SphereGeometry(0.035, 8, 6));
  const awnColors = ['#d64b3a', '#f2e0c0', '#e39a2e', '#d64b3a'];

  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 3; i++) {
      const x = side * 0.62;
      const z = 0.42 - i * 0.62;
      add(g, counter, mat('#e4d6c0'), [x, 0.17, z]);
      add(g, geo('stallBase', () => new THREE.BoxGeometry(0.5, 0.1, 0.36)), mat('#8c6b4a'), [x, 0.05, z], null, null, false);
      add(g, awning, mat(awnColors[(i + (side > 0 ? 1 : 0)) % awnColors.length]), [x, 0.68, z], [side * 0.22, 0, 0]);
      add(g, pole, mat('#6b5440'), [x - 0.26, 0.4, z + 0.18], null, null, false);
      add(g, pole, mat('#6b5440'), [x + 0.26, 0.4, z + 0.18], null, null, false);
      add(g, geo('wokPot', () => new THREE.CylinderGeometry(0.1, 0.07, 0.09, 12)), mat('#4b4b50'), [x, 0.38, z], null, null, false);
      add(g, bulb, E.lampGlow, [x, 0.74, z + 0.1], null, null, false);
    }
  }

  // Bulb string across the lane
  for (let i = 0; i < 6; i++) {
    const z = 0.6 - i * 0.26;
    add(g, bulb, E.lampGlow, [0, 0.9 + Math.sin(i * 0.9) * 0.05, z], null, null, false);
  }
  // Plastic stools in the lane
  const stool = geo('stool', () => new THREE.CylinderGeometry(0.075, 0.065, 0.13, 10));
  add(g, stool, mat('#d4452f'), [0.05, 0.07, 0.1], null, null, false);
  add(g, stool, mat('#2f6f8c'), [-0.08, 0.07, -0.2], null, null, false);
  add(g, stool, mat('#d4452f'), [0.1, 0.07, -0.5], null, null, false);
}

function buildMarketHall(g, E, accent) {
  const brick = mat('#b9654c');
  const stone = mat('#e8dcc6');
  // Lower hexagonal hall + arcade
  add(g, geo('hallLow', () => new THREE.CylinderGeometry(1.0, 1.02, 0.62, 6)), brick, [0, 0.31, 0], [0, Math.PI / 6, 0]);
  add(g, geo('hallBand', () => new THREE.CylinderGeometry(1.05, 1.05, 0.09, 6)), stone, [0, 0.62, 0], [0, Math.PI / 6, 0]);
  // Upper storey (the "六角樓" lantern tower)
  add(g, geo('hallUp', () => new THREE.CylinderGeometry(0.6, 0.62, 0.46, 6)), brick, [0, 0.9, 0], [0, Math.PI / 6, 0]);
  add(g, geo('hallRoof', () => new THREE.CylinderGeometry(0.03, 0.78, 0.46, 6)), mat('#7c4a39'), [0, 1.33, 0], [0, Math.PI / 6, 0]);
  add(g, geo('hallFinial', () => new THREE.SphereGeometry(0.07, 10, 8)), mat('#e8c24a'), [0, 1.57, 0], null, null, false);

  // Arcade columns + glowing shop windows around the lower hall
  const col = geo('col', () => new THREE.CylinderGeometry(0.055, 0.055, 0.58, 8));
  const win = geo('mkWin', () => new THREE.BoxGeometry(0.34, 0.26, 0.04));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const cx = Math.cos(a) * 0.93;
    const cz = Math.sin(a) * 0.93;
    add(g, col, stone, [cx, 0.29, cz], null, null, false);
    add(g, win, i % 2 === 0 ? E.winWarm : E.lampGlow, [Math.cos(a) * 0.86, 0.33, Math.sin(a) * 0.86], [0, -a + Math.PI / 2, 0], null, false);
    add(g, geo('upWin', () => new THREE.BoxGeometry(0.2, 0.2, 0.04)), E.winWarm, [Math.cos(a) * 0.55, 0.92, Math.sin(a) * 0.55], [0, -a + Math.PI / 2, 0], null, false);
  }

  // Outer market stalls under tarpaulins
  const crate = geo('crate', () => new THREE.BoxGeometry(0.3, 0.16, 0.22));
  const tarp = geo('tarp', () => new THREE.BoxGeometry(0.46, 0.04, 0.36));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.5;
    const cx = Math.cos(a) * 1.42;
    const cz = Math.sin(a) * 1.42;
    add(g, crate, mat('#cf9a4f'), [cx, 0.08, cz], [0, -a, 0], null, false);
    add(g, tarp, mat(i % 2 ? '#3f7f8c' : '#d4452f'), [cx, 0.45, cz], [0, -a, 0.12]);
    add(g, geo('tarpPole', () => new THREE.CylinderGeometry(0.018, 0.018, 0.45, 6)), mat('#7a6148'), [cx, 0.22, cz], null, null, false);
  }
}

function buildShopHouse(g, E, accent) {
  const wall = mat('#f0e4d0');
  // Two-storey street house
  add(g, geo('shBody', () => new RoundedBoxGeometry(1.15, 1.2, 0.95, 2, 0.04)), wall, [0, 0.6, -0.15]);
  add(g, geo('shRoof', () => new THREE.BoxGeometry(1.26, 0.1, 1.06)), mat('#8c5742'), [0, 1.24, -0.15]);
  add(g, geo('shParapet', () => new THREE.BoxGeometry(1.26, 0.22, 0.08)), mat('#d9c7ab'), [0, 1.33, 0.29]);
  // Vertical shop sign
  add(g, geo('shSign', () => new THREE.BoxGeometry(0.22, 0.78, 0.07)), mat(accent), [-0.62, 0.78, 0.3]);
  add(g, geo('shSignGlow', () => new THREE.BoxGeometry(0.15, 0.62, 0.03)), E.neonSign, [-0.62, 0.78, 0.35], null, null, false);
  // Banner above the door
  add(g, geo('shBanner', () => new THREE.BoxGeometry(0.92, 0.2, 0.04)), mat('#c2422f'), [0.08, 0.86, 0.34], null, null, false);
  // Canopy + glowing counter
  add(g, geo('shCanopy', () => new THREE.BoxGeometry(1.2, 0.05, 0.56)), mat('#cf8a3c'), [0, 0.68, 0.46], [0.2, 0, 0]);
  add(g, geo('shCounter', () => new THREE.BoxGeometry(0.9, 0.3, 0.26)), mat('#b4824f'), [0.05, 0.15, 0.4]);
  add(g, geo('shWinWarm', () => new THREE.BoxGeometry(0.72, 0.3, 0.04)), E.winWarm, [0.05, 0.34, 0.33], null, null, false);
  add(g, geo('shWinUp', () => new THREE.BoxGeometry(0.28, 0.3, 0.04)), E.winWarm, [-0.2, 1.0, 0.33], null, null, false);
  add(g, geo('shWinUp2', () => new THREE.BoxGeometry(0.28, 0.3, 0.04)), E.winCool, [0.25, 1.0, 0.33], null, null, false);
  // Street seating
  const table = geo('table', () => new THREE.CylinderGeometry(0.17, 0.17, 0.04, 14));
  const leg = geo('tLeg', () => new THREE.CylinderGeometry(0.02, 0.02, 0.22, 6));
  const stool = geo('stool', () => new THREE.CylinderGeometry(0.075, 0.065, 0.13, 10));
  for (const tx of [-0.55, 0.45]) {
    const tz = tx < 0 ? 0.95 : 1.05;
    add(g, table, mat('#e3d2b4'), [tx, 0.24, tz], null, null, false);
    add(g, leg, mat('#8c7050'), [tx, 0.12, tz], null, null, false);
    add(g, stool, mat('#d4452f'), [tx - 0.26, 0.07, tz], null, null, false);
    add(g, stool, mat('#2f6f8c'), [tx + 0.26, 0.07, tz + 0.06], null, null, false);
  }
  add(g, geo('potPlant', () => new THREE.CylinderGeometry(0.1, 0.08, 0.14, 10)), mat('#b4674a'), [0.78, 0.07, 0.42], null, null, false);
  add(g, geo('potLeaf', () => new THREE.SphereGeometry(0.14, 10, 8)), mat('#5f9b57'), [0.78, 0.22, 0.42], null, null, false);
}

function buildBakery(g, E, accent) {
  const brick = mat('#c06a4e');
  const trim = mat('#f4e8d2');
  // Red-brick colonial shop front
  add(g, geo('bkBody', () => new RoundedBoxGeometry(1.5, 1.3, 1.05, 2, 0.04)), brick, [0, 0.65, -0.1]);
  add(g, geo('bkBand', () => new THREE.BoxGeometry(1.58, 0.11, 1.12)), trim, [0, 0.74, -0.1]);
  add(g, geo('bkParapet', () => new THREE.BoxGeometry(1.58, 0.3, 0.12)), trim, [0, 1.42, 0.37]);
  add(g, geo('bkCrest', () => new THREE.BoxGeometry(0.42, 0.22, 0.1)), mat('#e0b154'), [0, 1.62, 0.37]);
  add(g, geo('bkRoof', () => new THREE.BoxGeometry(1.56, 0.1, 1.1)), mat('#8a5240'), [0, 1.3, -0.1]);

  // Ground-floor arcade: three arches with glowing display windows
  const colGeo = geo('bkCol', () => new THREE.CylinderGeometry(0.07, 0.07, 0.72, 10));
  const archGeo = geo('bkArch', () => new THREE.TorusGeometry(0.19, 0.055, 8, 14, Math.PI));
  for (const ax of [-0.48, 0, 0.48]) {
    add(g, colGeo, trim, [ax - 0.24, 0.36, 0.42], null, null, false);
    add(g, colGeo, trim, [ax + 0.24, 0.36, 0.42], null, null, false);
    add(g, archGeo, trim, [ax, 0.72, 0.42], null, null, false);
    add(g, geo('bkWin', () => new THREE.BoxGeometry(0.34, 0.5, 0.04)), E.winWarm, [ax, 0.4, 0.4], null, null, false);
  }
  // Upper windows
  for (const ax of [-0.48, 0, 0.48]) {
    add(g, geo('bkWinUp', () => new THREE.BoxGeometry(0.26, 0.36, 0.04)), E.winWarm, [ax, 1.08, 0.4], null, null, false);
  }
  // Striped awning + gift stack outside
  add(g, geo('bkAwn', () => new THREE.BoxGeometry(1.46, 0.05, 0.4)), mat('#e0d1b0'), [0, 0.86, 0.56], [0.22, 0, 0]);
  add(g, geo('bkCrate', () => new RoundedBoxGeometry(0.3, 0.2, 0.3, 2, 0.03)), mat(accent), [0.82, 0.1, 0.72], [0, 0.3, 0]);
  add(g, geo('bkCrate2', () => new RoundedBoxGeometry(0.26, 0.18, 0.26, 2, 0.03)), mat('#efd9b0'), [0.82, 0.29, 0.72], [0, -0.2, 0]);
  add(g, geo('lampPost', () => new THREE.CylinderGeometry(0.03, 0.04, 0.8, 8)), mat('#4f4a44'), [-0.9, 0.4, 0.66], null, null, false);
  add(g, geo('lampHead', () => new THREE.SphereGeometry(0.08, 10, 8)), E.lampGlow, [-0.9, 0.85, 0.66], null, null, false);
}

function buildTeahouse(g, E, accent) {
  const wood = mat('#a9794f');
  const plaster = mat('#f2ead8');
  // Single-storey wooden house with deep eaves
  add(g, geo('thBody', () => new RoundedBoxGeometry(1.3, 0.78, 1.0, 2, 0.04)), plaster, [0, 0.39, -0.1]);
  add(g, geo('thEave', () => new THREE.BoxGeometry(1.74, 0.08, 1.42)), mat('#5e4634'), [0, 0.82, -0.08]);
  add(g, geo('thSlope', () => new THREE.BoxGeometry(1.72, 0.07, 0.8)), mat('#6b5240'), [0, 0.99, -0.42], [-0.34, 0, 0]);
  add(g, geo('thSlope', () => new THREE.BoxGeometry(1.72, 0.07, 0.8)), mat('#6b5240'), [0, 0.99, 0.26], [0.34, 0, 0]);
  // Lattice front + warm interior
  add(g, geo('thLattice', () => new THREE.BoxGeometry(1.05, 0.5, 0.04)), E.winWarm, [0, 0.42, 0.41], null, null, false);
  const slat = geo('slat', () => new THREE.BoxGeometry(0.035, 0.52, 0.05));
  for (let i = 0; i < 6; i++) add(g, slat, wood, [-0.44 + i * 0.176, 0.42, 0.44], null, null, false);
  add(g, geo('thNoren', () => new THREE.BoxGeometry(0.85, 0.2, 0.03)), mat(accent), [0, 0.72, 0.45], null, null, false);
  // Lantern by the door
  add(g, geo('thLanternPole', () => new THREE.CylinderGeometry(0.025, 0.03, 0.72, 8)), mat('#5e4634'), [0.74, 0.36, 0.52], null, null, false);
  add(g, geo('thLantern', () => new THREE.CylinderGeometry(0.1, 0.1, 0.2, 12)), E.lampGlow, [0.74, 0.76, 0.52], null, null, false);
  // Garden: stepping stones, shrubs, a small tree
  const stone = geo('stepStone', () => new THREE.CylinderGeometry(0.11, 0.11, 0.03, 10));
  for (let i = 0; i < 4; i++) add(g, stone, mat('#b9b1a2'), [-0.12 + i * 0.05, 0.015, 0.7 + i * 0.26], null, null, false);
  add(g, geo('shrub', () => new THREE.SphereGeometry(0.17, 12, 8)), mat('#5f9b57'), [-0.72, 0.12, 0.6], null, [1, 0.8, 1], false);
  add(g, geo('shrub2', () => new THREE.SphereGeometry(0.13, 12, 8)), mat('#6fae4a'), [-0.95, 0.1, 0.3], null, [1, 0.8, 1], false);
  add(g, geo('treeTrunk', () => new THREE.CylinderGeometry(0.05, 0.07, 0.5, 8)), mat('#7a5b3c'), [0.95, 0.25, -0.55], null, null, false);
  add(g, geo('treeCrown', () => new THREE.SphereGeometry(0.3, 14, 10)), mat('#5f9b57'), [0.95, 0.66, -0.55], null, [1, 0.86, 1]);
}

const LANDMARK_BUILDERS = {
  stall_row: buildStallRow,
  market_hall: buildMarketHall,
  shop_house: buildShopHouse,
  bakery: buildBakery,
  teahouse: buildTeahouse
};

// ---------------------------------------------------------------------------
// World
// ---------------------------------------------------------------------------
export function createWorld(scene, env, renderer, { onLoaded, onError } = {}) {
  try {
    const islandMeshes = [];
    const islandCenters = new Map();
    const adjacency = new Map();
    const spinners = [];
    const viaductCars = [];

    const E = makeEmissiveMats(env);

    ISLANDS.forEach((isl) => {
      islandCenters.set(isl.id, axialToWorld(isl.q, isl.r));
      adjacency.set(isl.id, []);
    });

    const bridgePairs = [];
    for (let i = 0; i < ISLANDS.length; i++) {
      for (let j = i + 1; j < ISLANDS.length; j++) {
        const a = ISLANDS[i];
        const b = ISLANDS[j];
        const dq = a.q - b.q;
        const dr = a.r - b.r;
        const dist = (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
        if (dist === 1) {
          adjacency.get(a.id).push(b.id);
          adjacency.get(b.id).push(a.id);
          bridgePairs.push([a.id, b.id]);
        }
      }
    }

    // ---- Islands ----------------------------------------------------------
    const islandHeights = new Map();
    const box = new THREE.Box3();

    ISLANDS.forEach((isl) => {
      const center = islandCenters.get(isl.id);
      const group = new THREE.Group();
      group.name = `Island_${isl.id}`;
      group.position.copy(center);
      // 六角島台與鄰島對齊，只讓建築群略為轉向增加變化

      // Floating rock base (pointy-top hexagon) + soil + deck
      add(group, geo('hexRock', () => new THREE.CylinderGeometry(HEX_R, HEX_R * 0.52, 1.5, 6)), mat('#9c8569'), [0, -0.5, 0], [0, Math.PI / 6, 0]);
      add(group, geo('hexSoil', () => new THREE.CylinderGeometry(HEX_R * 1.002, HEX_R, 0.22, 6)), mat('#7f6648'), [0, 0.14, 0], [0, Math.PI / 6, 0]);
      // 分類色外圈 + 淺色鋪面，從鳥瞰就能分辨四種美食類型
      add(
        group,
        geo('hexKerb', () => new THREE.CylinderGeometry(HEX_R * 0.995, HEX_R * 0.995, 0.1, 6)),
        mat(isl.accentColor, { roughness: 0.62 }),
        [0, 0.255, 0],
        [0, Math.PI / 6, 0],
        null,
        false
      );
      const deck = add(
        group,
        geo('hexDeck', () => new THREE.CylinderGeometry(HEX_R * 0.87, HEX_R * 0.87, 0.1, 6)),
        mat(isl.deckColor, { roughness: 0.8 }),
        [0, 0.275, 0],
        [0, Math.PI / 6, 0]
      );
      deck.castShadow = false;

      // Landmark + hero dish
      const builder = LANDMARK_BUILDERS[isl.landmark] || buildShopHouse;
      const landmarkGroup = new THREE.Group();
      landmarkGroup.position.y = DECK_Y;
      landmarkGroup.rotation.y = (((isl.q * 7 + isl.r * 11) % 5) - 2) * 0.05;
      builder(landmarkGroup, E, isl.accentColor);
      group.add(landmarkGroup);

      const hero = buildHero(isl.hero, E, isl.accentColor);
      hero.group.position.set(-0.52, DECK_Y, 1.2);
      hero.group.scale.setScalar(1.3);
      group.add(hero.group);
      if (hero.spin > 0) spinners.push({ obj: hero.group, speed: hero.spin });

      // Island number plinth by the bridge-side promenade
      add(group, geo('plinth', () => new THREE.CylinderGeometry(0.12, 0.15, 0.3, 10)), mat('#efe3cf'), [1.1, 0.45, 0.62], null, null, false);
      add(group, geo('plinthTop', () => new THREE.SphereGeometry(0.075, 10, 8)), E.lampGlow, [1.1, 0.64, 0.62], null, null, false);

      scene.add(group);
      group.updateMatrixWorld(true);

      group.traverse((obj) => {
        if (obj.isMesh) {
          obj.userData.islandId = isl.id;
          islandMeshes.push(obj);
        }
      });

      box.setFromObject(group);
      islandHeights.set(isl.id, box.max.y);
    });

    // ---- Wooden bridges across the canals ---------------------------------
    const plankGeos = [];
    const railGeos = [];
    const scratch = new THREE.Matrix4();
    const quat = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);

    bridgePairs.forEach(([idA, idB]) => {
      const a = islandCenters.get(idA);
      const b = islandCenters.get(idB);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.y = 0.255;
      const dir = b.clone().sub(a).normalize();
      const angle = Math.atan2(dir.x, dir.z);
      quat.setFromAxisAngle(up, angle);

      const span = 0.92;
      const deckGeo = new THREE.BoxGeometry(0.56, 0.07, span);
      scratch.compose(mid, quat, new THREE.Vector3(1, 1, 1));
      deckGeo.applyMatrix4(scratch);
      plankGeos.push(deckGeo);

      for (const side of [-0.3, 0.3]) {
        const rail = new THREE.BoxGeometry(0.05, 0.16, span);
        const off = new THREE.Vector3(side, 0.1, 0).applyQuaternion(quat);
        scratch.compose(mid.clone().add(off), quat, new THREE.Vector3(1, 1, 1));
        rail.applyMatrix4(scratch);
        railGeos.push(rail);
      }
    });

    const bridgeDeck = new THREE.Mesh(mergeGeometries(plankGeos), mat('#b1834f'));
    bridgeDeck.castShadow = true;
    bridgeDeck.receiveShadow = true;
    const bridgeRail = new THREE.Mesh(mergeGeometries(railGeos), mat('#8e6338'));
    bridgeRail.castShadow = true;
    scene.add(bridgeDeck, bridgeRail);
    plankGeos.forEach((gg) => gg.dispose());
    railGeos.forEach((gg) => gg.dispose());

    // ---- Elevated Taiwan Boulevard viaduct, north of every island ---------
    const viaductCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-19.5, -0.35, -11.8),
      new THREE.Vector3(-15.0, 1.9, -13.6),
      new THREE.Vector3(-7.5, 2.4, -14.1),
      new THREE.Vector3(0.0, 2.45, -14.2),
      new THREE.Vector3(7.5, 2.4, -14.1),
      new THREE.Vector3(15.0, 1.9, -13.6),
      new THREE.Vector3(19.5, -0.35, -11.8)
    ]);

    const roadGeos = [];
    const curbGeos = [];
    const dashGeos = [];
    const pierGeos = [];
    const pts = viaductCurve.getPoints(84);

    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const segLen = p0.distanceTo(p1);
      const mid = p0.clone().add(p1).multiplyScalar(0.5);
      const look = new THREE.Matrix4().lookAt(p0, p1.clone(), up);
      quat.setFromRotationMatrix(look);

      const deckGeo = new THREE.BoxGeometry(0.92, 0.14, segLen + 0.06);
      scratch.compose(mid, quat, new THREE.Vector3(1, 1, 1));
      deckGeo.applyMatrix4(scratch);
      roadGeos.push(deckGeo);

      for (const side of [-0.44, 0.44]) {
        const curb = new THREE.BoxGeometry(0.08, 0.2, segLen + 0.06);
        const off = new THREE.Vector3(side, 0.08, 0).applyQuaternion(quat);
        scratch.compose(mid.clone().add(off), quat, new THREE.Vector3(1, 1, 1));
        curb.applyMatrix4(scratch);
        curbGeos.push(curb);
      }

      if (i % 2 === 0) {
        const dash = new THREE.BoxGeometry(0.05, 0.01, segLen * 0.55);
        const off = new THREE.Vector3(0, 0.075, 0).applyQuaternion(quat);
        scratch.compose(mid.clone().add(off), quat, new THREE.Vector3(1, 1, 1));
        dash.applyMatrix4(scratch);
        dashGeos.push(dash);
      }

      if (i % 10 === 7 && mid.y > 0.7) {
        const pierH = mid.y + 0.26;
        const pier = new THREE.CylinderGeometry(0.14, 0.18, pierH, 8);
        pier.translate(mid.x, mid.y - pierH * 0.5, mid.z);
        pierGeos.push(pier);
      }
    }

    const road = new THREE.Mesh(mergeGeometries(roadGeos), mat('#494d54', { roughness: 0.82 }));
    road.castShadow = true;
    road.receiveShadow = true;
    const curbs = new THREE.Mesh(mergeGeometries(curbGeos), mat('#e6dfd5', { roughness: 0.7 }));
    curbs.castShadow = true;
    const dashes = new THREE.Mesh(mergeGeometries(dashGeos), new THREE.MeshBasicMaterial({ color: '#fcea8b' }));
    scene.add(road, curbs, dashes);
    if (pierGeos.length) {
      const piers = new THREE.Mesh(mergeGeometries(pierGeos), mat('#cfc4b6', { roughness: 0.85 }));
      piers.castShadow = true;
      piers.receiveShadow = true;
      scene.add(piers);
    }
    [...roadGeos, ...curbGeos, ...dashGeos, ...pierGeos].forEach((gg) => gg.dispose());

    // Buses & cars on the boulevard (no shadows: the shadow map is static)
    const carColors = ['#db6a41', '#fcea8b', '#3a9ea5', '#4888b8', '#ffffff'];
    const busBody = geo('busBody', () => new RoundedBoxGeometry(0.2, 0.14, 0.48, 1, 0.02));
    const carBody = geo('carBody', () => new RoundedBoxGeometry(0.2, 0.11, 0.34, 1, 0.02));
    const busCab = geo('busCab', () => new RoundedBoxGeometry(0.16, 0.07, 0.4, 1, 0.02));
    const carCab = geo('carCab', () => new RoundedBoxGeometry(0.16, 0.07, 0.18, 1, 0.02));
    const cabMat = mat('#f8f8f6', { roughness: 0.3 });

    for (let i = 0; i < 14; i++) {
      const isBus = i % 3 === 0;
      const car = new THREE.Group();
      const body = new THREE.Mesh(isBus ? busBody : carBody, mat(carColors[i % carColors.length], { roughness: 0.45 }));
      body.position.y = isBus ? 0.095 : 0.08;
      const cab = new THREE.Mesh(isBus ? busCab : carCab, cabMat);
      cab.position.set(0, isBus ? 0.175 : 0.15, -0.02);
      car.add(body, cab);
      scene.add(car);
      viaductCars.push({
        mesh: car,
        t: (i / 14) % 1,
        dir: i % 2 === 0 ? 1 : -1,
        laneOffset: i % 2 === 0 ? 0.2 : -0.2,
        speed: 0.036 + (i % 3) * 0.006
      });
    }

    if (renderer) renderer.shadowMap.needsUpdate = true;
    if (onLoaded) onLoaded(islandHeights);

    const _pos = new THREE.Vector3();
    const _tan = new THREE.Vector3();
    const _right = new THREE.Vector3();
    const _look = new THREE.Vector3();

    function update(dt) {
      for (const s of spinners) {
        s.obj.rotation.y += dt * s.speed;
      }
      for (const c of viaductCars) {
        c.t = (c.t + dt * c.speed * c.dir + 1) % 1;
        viaductCurve.getPointAt(c.t, _pos);
        viaductCurve.getTangentAt(c.t, _tan);
        _right.set(-_tan.z, 0, _tan.x).normalize();

        c.mesh.position.copy(_pos).addScaledVector(_right, c.laneOffset);
        c.mesh.position.y += 0.075;

        _look.copy(_tan);
        if (c.dir < 0) _look.negate();
        c.mesh.lookAt(
          _pos.x + _right.x * c.laneOffset + _look.x,
          c.mesh.position.y + _look.y,
          _pos.z + _right.z * c.laneOffset + _look.z
        );

        const edge = c.t < 0.05 ? c.t / 0.05 : c.t > 0.95 ? (1 - c.t) / 0.05 : 1;
        c.mesh.scale.setScalar(Math.max(0.01, edge));
      }
    }

    return { islandMeshes, islandCenters, adjacency, update };
  } catch (err) {
    console.error('Failed to build the Taichung food island world:', err);
    if (onError) onError(err);
    return {
      islandMeshes: [],
      islandCenters: new Map(ISLANDS.map((i) => [i.id, axialToWorld(i.q, i.r)])),
      adjacency: new Map(ISLANDS.map((i) => [i.id, []])),
      update() {}
    };
  }
}
