import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ChevronDown, ChevronUp, Compass, Eye, Maximize2, RotateCcw } from 'lucide-react';
import { CHALLENGE_TILES, TOTAL_TILES } from '../../data/challenges';
import { Player } from '../../types/game';
import { buildCharacter3D, Character3DRig } from '../../three/characterMesh3D';
import {
  buildCourtyardPebblesInstanced,
  buildFinishArch,
  buildNusantaraTreeGroup,
  buildPendopoPavilion,
} from '../../three/environmentProps3D';
import {
  createCourtyardSandTexture,
  createGacoTexture,
  createGrassMeadowTexture,
  createStartPadTexture,
  createTileFaceTexture,
} from '../../three/proceduralTextures';
import {
  afterSoftwareDraw,
  applyStudioEnvironment,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../../three/webglUtils';

interface EngklekBoard3DCanvasProps {
  players: Player[];
  currentPlayerIndex: number;
  isThrowing: boolean;
  isHopping: boolean;
  gacoValue: number | null;
  onSelectPoliteTile?: (tileNumber: number) => void;
}

type CameraPreset = 'follow' | 'overview' | 'top' | 'free';

interface TileCoord {
  tileNumber: number;
  x: number;
  z: number;
  isGunung?: boolean;
}

const TILE_COORDS: TileCoord[] = [
  { tileNumber: 0, x: 0, z: 12.7 }, // GARIS MULAI
  { tileNumber: 1, x: 0, z: 10.6 },
  { tileNumber: 2, x: 0, z: 8.9 },
  { tileNumber: 3, x: -1.04, z: 7.2 },
  { tileNumber: 4, x: 1.04, z: 7.2 },
  { tileNumber: 5, x: 0, z: 5.5 },
  { tileNumber: 6, x: -1.04, z: 3.8 },
  { tileNumber: 7, x: 1.04, z: 3.8 },
  { tileNumber: 8, x: 0, z: 2.1 },
  { tileNumber: 9, x: -1.04, z: 0.4 },
  { tileNumber: 10, x: 1.04, z: 0.4 },
  { tileNumber: 11, x: 0, z: -1.3 },
  { tileNumber: 12, x: -1.04, z: -3.0 },
  { tileNumber: 13, x: 1.04, z: -3.0 },
  { tileNumber: 14, x: 0, z: -4.7 },
  { tileNumber: 15, x: 0, z: -6.4 },
  { tileNumber: 16, x: -1.04, z: -8.1 },
  { tileNumber: 17, x: 1.04, z: -8.1 },
  { tileNumber: 18, x: 0, z: -9.8 },
  { tileNumber: 19, x: -1.04, z: -11.5 },
  { tileNumber: 20, x: 1.04, z: -11.5 },
  { tileNumber: 21, x: 0, z: -13.55, isGunung: true },
];

const TILE_COORD_MAP = new Map<number, TileCoord>(
  TILE_COORDS.map((t) => [t.tileNumber, t])
);

const TILE_TOP_Y = 0.18;

// Pre-allocated math helpers (zero GC inside animation loop)
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

function createBeveledTileGeometry(width: number, depth: number, height: number): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hd = depth / 2;
  const r = 0.14;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createGunungTileGeometry(radius: number, height: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-radius, -0.55);
  shape.lineTo(radius, -0.55);
  shape.lineTo(radius, 0.1);
  shape.absarc(0, 0.1, radius, 0, Math.PI, false);
  shape.lineTo(-radius, -0.55);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

interface PlayerAnimState {
  rig: Character3DRig;
  signature: string;
  currentX: number;
  currentZ: number;
  targetX: number;
  targetZ: number;
  hopProgress: number;
  isAnimatingHop: boolean;
  lastTilePos: number;
}

export const EngklekBoard3DCanvas: React.FC<EngklekBoard3DCanvasProps> = ({
  players,
  currentPlayerIndex,
  isThrowing,
  isHopping,
  gacoValue,
  onSelectPoliteTile,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('follow');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [hoveredTile, setHoveredTile] = useState<number | null>(null);

  // Refs synced from React props so WebGL canvas is never torn down on turn/position updates
  const playersRef = useRef(players);
  const currentPlayerIdxRef = useRef(currentPlayerIndex);
  const isThrowingRef = useRef(isThrowing);
  const isHoppingRef = useRef(isHopping);
  const gacoValueRef = useRef(gacoValue);
  const cameraPresetRef = useRef<CameraPreset>(cameraPreset);
  const onSelectPoliteTileRef = useRef(onSelectPoliteTile);

  playersRef.current = players;
  currentPlayerIdxRef.current = currentPlayerIndex;
  isThrowingRef.current = isThrowing;
  isHoppingRef.current = isHopping;
  gacoValueRef.current = gacoValue;
  cameraPresetRef.current = cameraPreset;
  onSelectPoliteTileRef.current = onSelectPoliteTile;

  // Trigger camera reset cleanly via ref
  const forceFollowTriggerRef = useRef(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglReady) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = createStudioRenderer(isSoftwareGl);
    const maxAnisotropy = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const width = Math.max(320, container.clientWidth);
    const height = Math.max(420, container.clientHeight);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color('#cceeff');
    scene.background = skyColor;
    scene.fog = new THREE.Fog(skyColor, 26, 62);

    const envTexture = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(4.5, 6.2, 18.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minPolarAngle = 0.18;
    controls.minDistance = 4.2;
    controls.maxDistance = 28;
    controls.target.set(0, 0.4, 11.2);

    controls.addEventListener('start', () => {
      if (cameraPresetRef.current !== 'free') {
        cameraPresetRef.current = 'free';
        setCameraPreset('free');
      }
    });

    // Studio & Outdoor Warm/Cool 3-Point Lighting
    const hemiLight = new THREE.HemisphereLight('#bae6fd', '#6b8e4e', 0.72);
    hemiLight.position.set(0, 25, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff5db', 1.45);
    sunLight.position.set(11, 18, 12);
    if (!isSoftwareGl) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 2048;
      sunLight.shadow.mapSize.height = 2048;
      sunLight.shadow.camera.near = 1;
      sunLight.shadow.camera.far = 55;
      sunLight.shadow.camera.left = -16;
      sunLight.shadow.camera.right = 16;
      sunLight.shadow.camera.top = 18;
      sunLight.shadow.camera.bottom = -18;
      sunLight.shadow.bias = -0.0005;
      sunLight.shadow.normalBias = 0.02;
    }
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#e0f2fe', 0.45);
    rimLight.position.set(-10, 9, -16);
    scene.add(rimLight);

    // 1. Expansive Grass Meadow & Courtyard Earthen Path
    const meadowTex = createGrassMeadowTexture(maxAnisotropy);
    const meadowMat = new THREE.MeshStandardMaterial({
      map: meadowTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const meadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), meadowMat);
    meadowMesh.rotation.x = -Math.PI / 2;
    meadowMesh.receiveShadow = true;
    scene.add(meadowMesh);

    const sandTex = createCourtyardSandTexture(maxAnisotropy);
    const courtyardMat = new THREE.MeshStandardMaterial({
      map: sandTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const courtyardPad = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.05, 31.0), courtyardMat);
    courtyardPad.position.set(0, 0.02, -0.4);
    courtyardPad.receiveShadow = true;
    scene.add(courtyardPad);

    // Wooden Courtyard Border Curbs
    const curbMat = new THREE.MeshStandardMaterial({ color: '#a16207', roughness: 0.78 });
    [-2.95, 2.95].forEach((x) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 31.2), curbMat);
      curb.position.set(x, 0.07, -0.4);
      curb.castShadow = true;
      curb.receiveShadow = true;
      scene.add(curb);
    });

    // 2. Natural Outdoor Perimeter Props (Trees, Pendopo, Finish Arch, Pebbles)
    const propsGroup = new THREE.Group();
    const treePositions: [number, number, number][] = [
      [-6.5, 11.0, 1.15],
      [6.8, 9.2, 1.05],
      [-7.4, 2.8, 1.25],
      [7.2, 1.0, 1.18],
      [-6.6, -5.5, 1.1],
      [6.9, -7.2, 1.28],
      [-7.8, -13.2, 1.32],
      [7.6, -14.0, 1.15],
    ];
    treePositions.forEach(([tx, tz, sc]) => {
      const tree = buildNusantaraTreeGroup(sc);
      tree.position.set(tx, 0, tz);
      propsGroup.add(tree);
    });

    const pendopo = buildPendopoPavilion(1.2);
    pendopo.position.set(0, 0, -21.5);
    propsGroup.add(pendopo);

    const finishArch = buildFinishArch();
    finishArch.position.set(0, 0, -15.35);
    propsGroup.add(finishArch);

    const pebbles = buildCourtyardPebblesInstanced(48);
    propsGroup.add(pebbles);
    scene.add(propsGroup);

    // 3. GARIS MULAI Pad
    const startTex = createStartPadTexture(maxAnisotropy);
    const startMat = new THREE.MeshStandardMaterial({
      map: startTex,
      roughness: 0.52,
      metalness: 0.05,
    });
    const startGeo = createBeveledTileGeometry(3.7, 1.35, 0.12);
    const startMesh = new THREE.Mesh(startGeo, new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.6 }));
    startMesh.position.set(0, 0.04, 12.7);
    startMesh.receiveShadow = true;
    startMesh.castShadow = true;
    scene.add(startMesh);

    const startTopDecal = new THREE.Mesh(
      new THREE.PlaneGeometry(3.45, 1.18),
      new THREE.MeshStandardMaterial({
        map: startTex,
        roughness: 0.55,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    startTopDecal.rotation.x = -Math.PI / 2;
    startTopDecal.position.set(0, 0.193, 12.7);
    startTopDecal.receiveShadow = true;
    scene.add(startTopDecal);
    // Keep startMat referenced for disposal via decal
    startMat.dispose();

    // 4. 21 Beveled 3D Engklek Tiles + Interactive Raycast Targets
    const rectTileGeo = createBeveledTileGeometry(1.78, 1.48, 0.12);
    const gunungTileGeo = createGunungTileGeometry(1.38, 0.12);
    const tileGroup = new THREE.Group();
    const clickableTiles: THREE.Object3D[] = [];
    const tileHighlightRings = new Map<number, THREE.Mesh>();

    CHALLENGE_TILES.forEach((meta) => {
      const coord = TILE_COORD_MAP.get(meta.tileNumber);
      if (!coord) return;

      const isGunung = Boolean(coord.isGunung);
      const isPolite = meta.tileNumber >= 16;

      const baseMat = new THREE.MeshStandardMaterial({
        color: meta.colorBorder,
        roughness: 0.58,
        metalness: 0.04,
      });
      const tileMesh = new THREE.Mesh(isGunung ? gunungTileGeo : rectTileGeo, baseMat);
      tileMesh.position.set(coord.x, 0.04, coord.z);
      tileMesh.castShadow = true;
      tileMesh.receiveShadow = true;
      tileMesh.userData.tileNumber = meta.tileNumber;
      tileGroup.add(tileMesh);

      const faceTex = createTileFaceTexture(
        meta.tileNumber,
        meta.shortLabel,
        meta.colorBg,
        meta.colorBorder,
        meta.colorText,
        isPolite,
        maxAnisotropy
      );
      const decalMat = new THREE.MeshStandardMaterial({
        map: faceTex,
        roughness: 0.65,
        metalness: 0.0,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });

      const decalPlane = new THREE.Mesh(
        isGunung ? new THREE.CircleGeometry(1.18, 28) : new THREE.PlaneGeometry(1.66, 1.36),
        decalMat
      );
      decalPlane.rotation.x = -Math.PI / 2;
      decalPlane.position.set(coord.x, 0.193, isGunung ? coord.z + 0.08 : coord.z);
      decalPlane.receiveShadow = true;
      decalPlane.userData.tileNumber = meta.tileNumber;
      tileGroup.add(decalPlane);

      if (isPolite) {
        clickableTiles.push(tileMesh, decalPlane);
      }

      // Active-player golden glow ring around tile
      const glowMat = new THREE.MeshBasicMaterial({
        color: '#f59e0b',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
      const ringGeo = isGunung
        ? new THREE.RingGeometry(1.36, 1.5, 32)
        : new THREE.RingGeometry(0.95, 1.07, 4);
      const glowRing = new THREE.Mesh(ringGeo, glowMat);
      glowRing.rotation.x = -Math.PI / 2;
      if (!isGunung) {
        glowRing.rotation.z = Math.PI / 4;
        glowRing.scale.set(1.22, 1.02, 1);
      }
      glowRing.position.set(coord.x, 0.055, coord.z);
      glowRing.visible = false;
      tileGroup.add(glowRing);
      tileHighlightRings.set(meta.tileNumber, glowRing);
    });
    scene.add(tileGroup);

    // 5. 3D Gaco (Beveled Ceramic Disc)
    const gacoGroup = new THREE.Group();
    let currentGacoTex = createGacoTexture(null, maxAnisotropy);
    const gacoTopMat = new THREE.MeshStandardMaterial({
      map: currentGacoTex,
      roughness: 0.35,
      metalness: 0.1,
    });
    const gacoBodyMat = new THREE.MeshStandardMaterial({
      color: '#c2410c',
      roughness: 0.55,
      metalness: 0.08,
    });
    const gacoMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.31, 0.09, 24),
      [gacoBodyMat, gacoTopMat, gacoBodyMat]
    );
    gacoMesh.castShadow = true;
    gacoGroup.add(gacoMesh);
    gacoGroup.visible = false;
    scene.add(gacoGroup);

    let lastRenderedGacoVal: number | null = null;
    let gacoAnimProgress = 0;
    let gacoAnimActive = false;
    let gacoStartPos = new THREE.Vector3(0, 0.25, 12.7);
    let gacoEndPos = new THREE.Vector3(0, 0.25, 10.6);

    // 6. Dynamic 3D Player Avatar Rigs Registry
    const playerStates = new Map<string, PlayerAnimState>();
    const playersGroup = new THREE.Group();
    scene.add(playersGroup);

    function syncPlayersToScene() {
      const activePlayers = playersRef.current;
      const aliveIds = new Set(activePlayers.map((p) => p.id));

      // Remove stale players
      for (const [id, st] of playerStates.entries()) {
        if (!aliveIds.has(id)) {
          playersGroup.remove(st.rig.group);
          st.rig.dispose();
          playerStates.delete(id);
        }
      }

      // Group players by tile so multiple players on the same tile stand side-by-side
      const tileOccupants = new Map<number, Player[]>();
      activePlayers.forEach((p) => {
        const list = tileOccupants.get(p.position) ?? [];
        list.push(p);
        tileOccupants.set(p.position, list);
      });

      activePlayers.forEach((p) => {
        const sig = `${p.id}_${JSON.stringify(p.character)}_${p.markerColor}`;
        let st = playerStates.get(p.id);

        const coord = TILE_COORD_MAP.get(p.position) ?? TILE_COORD_MAP.get(0)!;
        const occupants = tileOccupants.get(p.position) ?? [p];
        const slotIdx = occupants.findIndex((o) => o.id === p.id);
        const spread = occupants.length > 1 ? (slotIdx - (occupants.length - 1) / 2) * 0.56 : 0;

        const goalX = coord.x + spread;
        const goalZ = coord.z + (p.position === 0 ? 0.05 : 0.12);

        if (!st || st.signature !== sig) {
          if (st) {
            playersGroup.remove(st.rig.group);
            st.rig.dispose();
          }
          const rig = buildCharacter3D(p.character, p.markerColor, maxAnisotropy);
          rig.group.position.set(goalX, TILE_TOP_Y, goalZ);
          playersGroup.add(rig.group);
          st = {
            rig,
            signature: sig,
            currentX: goalX,
            currentZ: goalZ,
            targetX: goalX,
            targetZ: goalZ,
            hopProgress: 0,
            isAnimatingHop: false,
            lastTilePos: p.position,
          };
          playerStates.set(p.id, st);
        } else {
          if (st.lastTilePos !== p.position) {
            st.isAnimatingHop = true;
            st.hopProgress = 0;
            st.lastTilePos = p.position;
          }
          st.targetX = goalX;
          st.targetZ = goalZ;
        }
      });
    }

    syncPlayersToScene();

    // Raycasting for clicking/hovering Polite Tiles (16–21)
    const raycaster = new THREE.Raycaster();
    let pointerDownXY = { x: 0, y: 0 };
    let lastMoveCheck = 0;

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownXY = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownXY.x;
      const dy = e.clientY - pointerDownXY.y;
      if (Math.hypot(dx, dy) > 8) return; // Ignore orbit drags

      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableTiles, false);
      if (hits.length > 0) {
        const tileNum = hits[0].object.userData.tileNumber as number | undefined;
        if (tileNum && tileNum >= 16) {
          onSelectPoliteTileRef.current?.(tileNum);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 50) return;
      lastMoveCheck = now;

      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableTiles, false);
      if (hits.length > 0) {
        const tileNum = hits[0].object.userData.tileNumber as number | undefined;
        renderer.domElement.style.cursor = 'pointer';
        setHoveredTile(tileNum ?? null);
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredTile(null);
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // WebGL Context Loss Safety
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // ResizeObserver for responsive container
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(420, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Main Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let timerId = 0;
    let disposed = false;
    let lastFollowTrigger = forceFollowTriggerRef.current;

    const tick = () => {
      if (disposed) return;

      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.elapsedTime;

      syncPlayersToScene();

      const activePlayers = playersRef.current;
      const activePlayer = activePlayers[currentPlayerIdxRef.current] ?? activePlayers[0];

      // Update active tile highlight ring
      tileHighlightRings.forEach((ring, tNum) => {
        const isActiveTile = activePlayer && activePlayer.position === tNum;
        ring.visible = Boolean(isActiveTile);
        if (isActiveTile) {
          const pulseScale = 1 + Math.sin(elapsed * 4.5) * 0.04;
          ring.scale.y = tNum === 21 ? pulseScale : 1.02 * pulseScale;
        }
      });

      // Animate Gaco Throw Arc
      const gacoVal = gacoValueRef.current;
      if (isThrowingRef.current && activePlayer) {
        gacoGroup.visible = true;
        const startC = TILE_COORD_MAP.get(activePlayer.position) ?? TILE_COORD_MAP.get(0)!;
        gacoGroup.position.set(
          startC.x,
          TILE_TOP_Y + 0.9 + Math.abs(Math.sin(elapsed * 11)) * 0.65,
          startC.z - 0.55
        );
        gacoGroup.rotation.y += dt * 12;
        gacoGroup.rotation.x = Math.sin(elapsed * 10) * 0.4;
      } else if (gacoVal !== null && activePlayer) {
        if (lastRenderedGacoVal !== gacoVal) {
          lastRenderedGacoVal = gacoVal;
          const nextTex = createGacoTexture(gacoVal, maxAnisotropy);
          currentGacoTex.dispose();
          currentGacoTex = nextTex;
          gacoTopMat.map = nextTex;
          gacoTopMat.needsUpdate = true;

          const startC = TILE_COORD_MAP.get(activePlayer.position) ?? TILE_COORD_MAP.get(0)!;
          const destTile = Math.min(TOTAL_TILES, activePlayer.position + gacoVal);
          const endC = TILE_COORD_MAP.get(destTile) ?? startC;
          gacoStartPos.set(startC.x, TILE_TOP_Y + 0.6, startC.z);
          gacoEndPos.set(endC.x + 0.42, TILE_TOP_Y + 0.06, endC.z - 0.25);
          gacoAnimProgress = 0;
          gacoAnimActive = true;
        }
        gacoGroup.visible = true;
        if (gacoAnimActive) {
          gacoAnimProgress = Math.min(1, gacoAnimProgress + dt * 2.2);
          const t = gacoAnimProgress;
          gacoGroup.position.lerpVectors(gacoStartPos, gacoEndPos, t);
          gacoGroup.position.y += Math.sin(t * Math.PI) * 1.4;
          gacoGroup.rotation.y += dt * 7 * (1 - t);
          gacoGroup.rotation.x = (1 - t) * 0.5;
          if (t >= 1) gacoAnimActive = false;
        }
      } else {
        gacoGroup.visible = false;
        lastRenderedGacoVal = null;
      }

      // Animate Player Rigs (Smooth Hop & Cheer)
      activePlayers.forEach((p, idx) => {
        const st = playerStates.get(p.id);
        if (!st) return;

        const isCurrent = idx === currentPlayerIdxRef.current;

        st.currentX = THREE.MathUtils.damp(st.currentX, st.targetX, 9, dt);
        st.currentZ = THREE.MathUtils.damp(st.currentZ, st.targetZ, 9, dt);

        let hopY = 0;
        if (st.isAnimatingHop) {
          st.hopProgress = Math.min(1, st.hopProgress + dt * 3.1);
          hopY = Math.sin(st.hopProgress * Math.PI) * 0.72;
          // Raised arms + playful leg tuck mid-hop
          const armRaise = Math.sin(st.hopProgress * Math.PI) * 1.1;
          st.rig.leftArmPivot.rotation.z = 0.2 + armRaise;
          st.rig.rightArmPivot.rotation.z = -0.2 - armRaise;
          st.rig.leftLegPivot.rotation.x = -Math.sin(st.hopProgress * Math.PI) * 0.55;
          st.rig.rightLegPivot.rotation.x = Math.sin(st.hopProgress * Math.PI) * 0.35;

          if (st.hopProgress >= 1) {
            st.isAnimatingHop = false;
          }
        } else if (isCurrent) {
          // Cheerful gentle idle bounce on active player
          hopY = Math.abs(Math.sin(elapsed * 2.8)) * 0.08;
          st.rig.leftArmPivot.rotation.z = 0.25 + Math.sin(elapsed * 2.8) * 0.14;
          st.rig.rightArmPivot.rotation.z = -0.25 - Math.sin(elapsed * 2.8) * 0.14;
          st.rig.leftLegPivot.rotation.x = 0;
          st.rig.rightLegPivot.rotation.x = 0;
        } else {
          st.rig.leftArmPivot.rotation.z = 0.18;
          st.rig.rightArmPivot.rotation.z = -0.18;
          st.rig.leftLegPivot.rotation.x = 0;
          st.rig.rightLegPivot.rotation.x = 0;
        }

        st.rig.group.position.set(st.currentX, TILE_TOP_Y, st.currentZ);
        st.rig.bodyPivot.position.y = hopY;
        st.rig.group.rotation.y = Math.PI; // Face toward Finish (-Z)

        // Subtle pulse on active player's ground marker ring
        st.rig.markerRing.visible = true;
        st.rig.markerRing.scale.setScalar(isCurrent ? 1.15 : 0.92);
      });

      // Smooth Camera Choreography (Follow / Overview / Top)
      if (forceFollowTriggerRef.current !== lastFollowTrigger) {
        lastFollowTrigger = forceFollowTriggerRef.current;
      }

      const preset = cameraPresetRef.current;
      if (preset === 'follow' && activePlayer) {
        const c = TILE_COORD_MAP.get(activePlayer.position) ?? TILE_COORD_MAP.get(0)!;
        _targetGoal.set(c.x * 0.5, 0.75, c.z - 0.8);
        _camGoal.set(4.1, 5.4, c.z + 6.4);
        controls.target.lerp(_targetGoal, 1 - Math.exp(-4.5 * dt));
        camera.position.lerp(_camGoal, 1 - Math.exp(-3.8 * dt));
      } else if (preset === 'overview') {
        _targetGoal.set(0, 0.5, -1.0);
        _camGoal.set(11.5, 11.2, 13.0);
        controls.target.lerp(_targetGoal, 1 - Math.exp(-4.5 * dt));
        camera.position.lerp(_camGoal, 1 - Math.exp(-3.8 * dt));
      } else if (preset === 'top') {
        _targetGoal.set(0, 0, -0.5);
        _camGoal.set(0, 22.5, 6.2);
        controls.target.lerp(_targetGoal, 1 - Math.exp(-4.5 * dt));
        camera.position.lerp(_camGoal, 1 - Math.exp(-3.8 * dt));
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterSoftwareDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      playerStates.forEach((st) => st.rig.dispose());
      playerStates.clear();
      currentGacoTex.dispose();
      disposeObject3D(scene);
      envTexture.dispose();
      renderer.dispose();
    };
  }, [webglReady]);

  if (!webglReady || contextLost) {
    return (
      <div className="w-full h-[520px] rounded-3xl bg-gradient-to-b from-sky-100 to-emerald-100 border-4 border-emerald-300 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <Compass className="w-12 h-12 text-emerald-700" />
        <h3 className="font-display text-xl font-bold text-slate-900">
          Tampilan 3D Sedang Tidak Tersedia
        </h3>
        <p className="text-sm text-slate-700 max-w-md">
          Perangkat belum mendukung WebGL atau konteks 3D sedang dimuat ulang. Kamu tetap bisa menggunakan Papan 2D Klasik di tombol atas.
        </p>
        {contextLost && (
          <button
            type="button"
            onClick={() => {
              setContextLost(false);
              setWebglReady(isWebGLAvailable());
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 text-white font-display font-bold px-5 py-2.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Muat Ulang 3D</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[680px] rounded-3xl overflow-hidden border-4 border-emerald-400 shadow-xl bg-sky-200 select-none">
      {/* Dedicated Empty WebGL Mount Container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top-Left Minimal Interactive Hover Hint (No Backdrop Blur!) */}
      {hoveredTile && hoveredTile >= 16 && (
        <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-xl bg-white/95 border border-pink-300 px-3 py-1.5 text-xs font-bold text-pink-900 shadow-sm">
          Ketuk Petak {hoveredTile} untuk Tantangan Berbahasa Santun
        </div>
      )}

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion, Solid/RGBA Only) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center max-w-[94%]">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-t-xl bg-white/95 hover:bg-white border border-b-0 border-slate-300 px-3.5 py-1 text-xs font-bold text-slate-700 shadow-xs cursor-pointer whitespace-nowrap"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Kontrol Kamera 3D</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Sembunyikan Kontrol</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl rounded-t-lg bg-white/95 border border-slate-300 px-3 py-2 shadow-lg">
            <button
              type="button"
              onClick={() => {
                forceFollowTriggerRef.current += 1;
                setCameraPreset('follow');
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                cameraPreset === 'follow'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Ikuti Pemain</span>
            </button>

            <button
              type="button"
              onClick={() => setCameraPreset('overview')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                cameraPreset === 'overview'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Seluruh Papan</span>
            </button>

            <button
              type="button"
              onClick={() => setCameraPreset('top')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                cameraPreset === 'top'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Tampak Atas</span>
            </button>

            <span className="hidden sm:inline text-[11px] font-semibold text-slate-500 pl-1.5 border-l border-slate-200 whitespace-nowrap">
              Seret untuk putar · Scroll untuk zoom
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
