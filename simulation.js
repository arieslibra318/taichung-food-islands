import * as THREE from 'three';
import { FLOWS, ISLANDS } from './data.js';
import { createCartoonCharacter } from './characters.js';

function findShortestPath(adjacency, startId, endId) {
  const queue = [[startId]];
  const visited = new Set([startId]);
  while (queue.length > 0) {
    const path = queue.shift();
    const last = path[path.length - 1];
    if (last === endId) return path;
    for (const next of adjacency.get(last) || []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [startId, endId];
}

const HAT_TYPES = ['cap', 'beret', 'sunhat', 'sailor', 'glasses', 'baseball', 'sprout'];
const PANTS = ['#3a4659', '#2f4554', '#3f4959', '#4a4340', '#5c4d3c', '#373b4a', '#3c3947'];
const HAIR = ['#3f2e26', '#473329', '#2d2320', '#422f27', '#4a352c', '#322520', '#362721'];
const HAT_COLORS = ['#fcea8b', '#f3d89b', '#2b3d54', '#f5ede2', '#83c26d', '#d8e9f5', '#db6a41'];

// 美食旅人造型：由動線顏色與索引推導，不綁定特定 id
function styleForFlow(flow, idx) {
  return {
    hatType: HAT_TYPES[idx % HAT_TYPES.length],
    shirtColor: flow.color,
    hatColor: HAT_COLORS[(idx * 3) % HAT_COLORS.length],
    pantsColor: PANTS[idx % PANTS.length],
    hairColor: HAIR[(idx * 5) % HAIR.length]
  };
}

// 每座浮島的廣場上都有一位排隊中的食客
const IDLE_SHOPPERS = ISLANDS.map((isl, idx) => ({
  islandId: isl.id,
  offset: [0.62 + ((idx % 3) - 1) * 0.4, 0.3, 0.74 + (idx % 2) * 0.16],
  rotY: -0.5 + (idx % 5) * 0.22,
  hatType: HAT_TYPES[(idx * 2) % HAT_TYPES.length],
  shirtColor: isl.accentColor,
  hatColor: HAT_COLORS[(idx * 4) % HAT_COLORS.length]
}));

function buildPromenadeWalkCurve(pathIds, islandCenters) {
  const pts = [];
  for (let i = 0; i < pathIds.length - 1; i++) {
    const posA = islandCenters.get(pathIds[i]);
    const posB = islandCenters.get(pathIds[i + 1]);
    const dir = posB.clone().sub(posA).normalize();
    const mid = posA.clone().add(posB).multiplyScalar(0.5);

    if (i === 0) {
      // Start near promenade edge facing the first bridge (avoids center buildings)
      const startPt = posA.clone().addScaledVector(dir, 1.18);
      startPt.y = 0.30;
      pts.push(startPt);
    } else {
      // Detour smoothly along intermediate island's promenade rim instead of cutting through center building
      const prevA = islandCenters.get(pathIds[i - 1]);
      const inDir = posA.clone().sub(prevA).normalize();
      let detourDir = dir.clone().sub(inDir);
      if (detourDir.lengthSq() < 0.08) {
        detourDir.set(-dir.z, 0, dir.x);
      } else {
        detourDir.normalize();
      }
      const detourPt = posA.clone().addScaledVector(detourDir, 1.48);
      detourPt.y = 0.30;
      pts.push(detourPt);
    }

    const entryPt = posA.clone().addScaledVector(dir, 1.62);
    entryPt.y = 0.285;
    const bridgePt = mid.clone();
    bridgePt.y = 0.255;
    const exitPt = posB.clone().addScaledVector(dir, -1.62);
    exitPt.y = 0.285;
    pts.push(entryPt, bridgePt, exitPt);

    if (i === pathIds.length - 2) {
      const endPt = posB.clone().addScaledVector(dir, -1.18);
      endPt.y = 0.30;
      pts.push(endPt);
    }
  }
  return new THREE.CatmullRomCurve3(pts);
}

export function createSimulation(scene, world, onLog) {
  const islandMap = new Map(ISLANDS.map((i) => [i.id, i]));
  const flowGroup = new THREE.Group();
  const courierGroup = new THREE.Group();
  scene.add(flowGroup, courierGroup);

  const flowEntries = [];
  const couriers = [];
  const idleCitizens = [];
  let activeFlowId = null;

  const _pos = new THREE.Vector3();
  const _tan = new THREE.Vector3();

  FLOWS.forEach((flow, idx) => {
    const pathIds = findShortestPath(world.adjacency, flow.from, flow.to);
    const waypoints = pathIds.map((id) => {
      const c = world.islandCenters.get(id).clone();
      c.y = 0.30;
      return c;
    });

    const arcPoints = [];
    for (let i = 0; i < waypoints.length; i++) {
      const pt = waypoints[i].clone();
      pt.y += i > 0 && i < waypoints.length - 1 ? 1.05 : 0.42;
      arcPoints.push(pt);
    }
    if (arcPoints.length === 2) {
      const mid = arcPoints[0].clone().add(arcPoints[1]).multiplyScalar(0.5);
      mid.y += 0.95 + (idx % 3) * 0.18;
      arcPoints.splice(1, 0, mid);
    }

    const arcCurve = new THREE.CatmullRomCurve3(arcPoints);
    const tubeGeo = new THREE.TubeGeometry(arcCurve, 36, 0.042, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: flow.color,
      emissive: new THREE.Color(flow.color),
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.78,
      roughness: 0.4
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    flowGroup.add(tubeMesh);

    const walkCurve = buildPromenadeWalkCurve(pathIds, world.islandCenters);
    flowEntries.push({ flow, tubeMesh, tubeMat, walkCurve, arcCurve });

    spawnShopper(flow, walkCurve, idx * 0.11, idx);
  });

  IDLE_SHOPPERS.forEach((cfg, idx) => {
    const center = world.islandCenters.get(cfg.islandId);
    if (!center) return;
    const char = createCartoonCharacter({
      hatType: cfg.hatType,
      shirtColor: cfg.shirtColor,
      hatColor: cfg.hatColor,
      scale: 0.95
    });
    char.group.position.set(
      center.x + cfg.offset[0],
      cfg.offset[1],
      center.z + cfg.offset[2]
    );
    char.group.rotation.y = cfg.rotY;
    courierGroup.add(char.group);
    idleCitizens.push({ char, phase: idx * 0.37 });
  });

  function spawnShopper(flow, walkCurve, initialProgress = 0, flowIndex = 0) {
    const style = styleForFlow(flow, flowIndex);
    const char = createCartoonCharacter({
      ...style,
      cargoColor: flow.color,
      scale: 1.05
    });
    courierGroup.add(char.group);

    couriers.push({
      flow,
      walkCurve,
      char,
      baseScale: 1.05,
      progress: initialProgress % 1,
      phase: initialProgress,
      speed: 0.11 + Math.random() * 0.04
    });
  }

  function emitDispatchLog(flow) {
    if (!onLog) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    onLog({
      time: `${hh}:${mm}:${ss}`,
      flowId: flow.id,
      role: flow.role,
      resource: flow.resource,
      fromName: islandMap.get(flow.from)?.name || flow.from,
      toName: islandMap.get(flow.to)?.name || flow.to
    });
  }

  function highlightFlow(flowId) {
    activeFlowId = flowId;
    for (const entry of flowEntries) {
      const isSelected = flowId === null || entry.flow.id === flowId;
      entry.tubeMat.opacity = isSelected ? 0.94 : 0.16;
      entry.tubeMat.emissiveIntensity = entry.flow.id === flowId ? 0.85 : 0.22;
    }
  }

  function setShowFlows(visible) {
    flowGroup.visible = visible;
  }

  function setShowCouriers(visible) {
    courierGroup.visible = visible;
  }

  emitDispatchLog(FLOWS[0]);
  emitDispatchLog(FLOWS[1]);

  function update(dt, elapsed) {
    for (const c of couriers) {
      c.progress += dt * c.speed;
      if (c.progress >= 1) {
        c.progress -= 1;
        emitDispatchLog(c.flow);
      }

      c.walkCurve.getPointAt(c.progress, _pos);
      c.walkCurve.getTangentAt(c.progress, _tan);

      c.char.group.position.copy(_pos);
      c.char.group.rotation.y = Math.atan2(_tan.x, _tan.z);

      // Soft scale fade-in/out at route ends so shoppers never abruptly teleport
      const fade = c.progress < 0.06 ? c.progress / 0.06 : c.progress > 0.94 ? (1 - c.progress) / 0.06 : 1;
      c.char.group.scale.setScalar(Math.max(0.01, fade) * c.baseScale);
      c.char.animate(elapsed, c.phase, true);
    }

    for (const citizen of idleCitizens) {
      citizen.char.animate(elapsed, citizen.phase, false);
    }

    if (activeFlowId) {
      for (const entry of flowEntries) {
        if (entry.flow.id === activeFlowId) {
          entry.tubeMat.emissiveIntensity = 0.72 + Math.sin(elapsed * 4) * 0.22;
        }
      }
    }
  }

  return {
    setShowFlows,
    setShowCouriers,
    highlightFlow,
    update
  };
}
