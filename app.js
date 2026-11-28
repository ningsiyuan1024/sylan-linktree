import * as THREE from './assets/three.module.js';

const container = document.querySelector('#scene');
const nodes = [...document.querySelectorAll('.branch')];
const dialog = document.querySelector('#contact-dialog');
const motionButton = document.querySelector('#motion');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const inPlayer = document.documentElement.dataset.view === 'x-player';
const defaultRotation = -.10;
const v = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const tips = [v(1.52,3.93,.12), v(-.89,3.44,-.34), v(2.08,3.12,.25),
  v(-1.66,2.80,.19), v(1.40,2.29,.57), v(-1.23,1.91,-.25)];

let seed = 1368;
function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}
const between = (min, max) => min + (max - min) * random();

if (inPlayer) {
  for (const link of document.querySelectorAll('.wordmark, a.branch')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
}

const contactStatus = document.querySelector('#copy-status');
document.querySelector('[data-action=wechat]').addEventListener('click', () => {
  contactStatus.textContent = '';
  dialog.showModal();
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
document.querySelector('#copy-contact').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('#contact-id').textContent);
    contactStatus.textContent = '已复制';
  } catch {
    contactStatus.textContent = '请长按或选中上方文字复制';
  }
});

// Keep taps responsive inside mobile player frames that suppress compatibility clicks.
function enableTouchTap(control) {
  let start;
  control.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive:true });
  control.addEventListener('touchcancel', () => { start = null; });
  control.addEventListener('touchend', event => {
    const end = event.changedTouches[0];
    if (start && !event.touches.length && Math.hypot(end.clientX-start.clientX, end.clientY-start.clientY) < 8) {
      event.preventDefault();
      control.click();
    }
    start = null;
  }, { passive:false });
}
if (inPlayer) [...nodes, document.querySelector('.close')].forEach(enableTouchTap);

function buildWood() {
  const positions = [], colors = [], indices = [];
  const section = new THREE.Vector3();
  const center = new THREE.Vector3();

  function tube(points, startRadius, endRadius, segments, sides) {
    const curve = new THREE.CatmullRomCurve3(points);
    const frames = curve.computeFrenetFrames(segments, false);
    const first = positions.length / 3;
    for (let row = 0; row <= segments; row++) {
      const angleAlong = row / segments;
      const radius = THREE.MathUtils.lerp(startRadius, endRadius, angleAlong ** .76);
      curve.getPointAt(angleAlong, center);
      for (let side = 0; side < sides; side++) {
        const angle = side / sides * Math.PI * 2;
        const grain = 1 + .08 * Math.sin(angle * 3 + angleAlong * 5);
        section.copy(center)
          .addScaledVector(frames.normals[row], Math.cos(angle) * radius * grain)
          .addScaledVector(frames.binormals[row], Math.sin(angle) * radius * grain);
        positions.push(section.x, section.y, section.z);
        const shade = .62 + .11 * Math.sin(angle * 3 + row * .22) + .07 * Math.cos(angle * 5);
        colors.push(shade, shade * .89, shade * .79);
        if (row < segments) {
          const here = first + row * sides + side;
          const next = first + row * sides + (side + 1) % sides;
          indices.push(here, here + sides, next, next, here + sides, next + sides);
        }
      }
    }
    return curve;
  }

  const trunk = tube([v(0,.38),v(-.34,.83,.12),v(-.43,1.38,.14),v(-.16,1.77,.05),
    v(.39,2.08,-.12),v(.52,2.61,-.19),v(.33,3.03,-.12),v(.81,3.55,.02),v(1.20,3.81,.12)],
    .23, .012, 44, 11);
  const clusters = [];
  const joints = [.88, .70, .60, .46, .36, .23];

  tips.forEach((tip, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const start = trunk.getPointAt(joints[index]);
    const main = tube([start, start.clone().add(v(direction * .33, -.05, between(-.20,.10))),
      tip.clone().add(v(direction * -.42, -.19, between(-.24,.26))), tip], .067, .008, 20, 8);

    for (let twig = 0; twig < 10; twig++) {
      const base = main.getPointAt(.15 + twig * .09);
      const depth = between(.19,.47) * (twig % 2 ? 1 : -1);
      const end = base.clone().add(v(direction * between(-.30,.42), between(.12,.56), depth));
      tube([base, base.clone().lerp(end,.52).add(v(0,.072,0)), end], .023, .002, 8, 5);
      if (twig % 3 !== 1) {
        const fork = base.clone().lerp(end,.42);
        const forkEnd = fork.clone().add(v(direction * between(.03,.25), between(.16,.31), -depth * .50));
        tube([fork, forkEnd], .010, .0015, 5, 5);
        clusters.push({ point:forkEnd, radius:between(.09,.16), count:between(3,7) | 0 });
      }
      const count = twig === 3 ? 15 : between(5,11) | 0;
      clusters.push({ point:end, radius:between(.17,.32), count });
    }
    clusters.push({ point:tip, radius:.20, count:13 });
  });

  for (let index = 0; index < 5; index++) {
    const angle = index / 5 * Math.PI * 2;
    tube([v(0,.58), v(Math.cos(angle)*.28,.43,Math.sin(angle)*.19),
      v(Math.cos(angle)*.53,.38,Math.sin(angle)*.38)], .09, .012, 11, 7);
  }
  const wood = new THREE.BufferGeometry();
  wood.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  wood.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  wood.setIndex(indices);
  wood.computeVertexNormals();
  return { wood, clusters };
}

function windMaterial(options, time) {
  const material = new THREE.MeshStandardMaterial(options);
  material.onBeforeCompile = shader => {
    shader.uniforms.windTime = time;
    shader.vertexShader = 'uniform float windTime;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>',
      THREE.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', `
        float tipWeight = pow(max(mvPosition.y - .5, 0.0) / 4.4, 1.45);
        mvPosition.x += tipWeight * (.048 * sin(windTime * .92 + mvPosition.y * 1.12)
          + .021 * sin(windTime * 1.53 + mvPosition.z * 3.0));
        mvPosition.z += tipWeight * .035 * sin(windTime * .72 + mvPosition.x * 1.35);
        mvPosition = modelViewMatrix * mvPosition;
      `));
  };
  return material;
}

function buildFlowers(clusters, time) {
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.Float32BufferAttribute([
    0,0,.21, -.32,-.58,0, -.79,-.12,.08, -.62,.60,.24, -.24,.88,.23,
    .04,.76,.26, .38,.86,.22, .72,.52,.15, .74,-.14,.02, .33,-.58,0
  ], 3));
  shape.setIndex([0,1,2, 0,2,3, 0,3,4, 0,4,5, 0,5,6, 0,6,7, 0,7,8, 0,8,9, 0,9,1]);
  shape.computeVertexNormals();
  const material = windMaterial({ color:0xffffff, roughness:.83, side:THREE.DoubleSide }, time);
  const centers = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),
    windMaterial({ color:0xffe9c5, roughness:.82 },time), clusters.reduce((sum, cluster) => sum + cluster.count, 0));
  const flowers = new THREE.InstancedMesh(shape, material, centers.count * 5);
  const pose = new THREE.Object3D();
  const rotation = new THREE.Quaternion();
  const petalRotation = new THREE.Quaternion();
  const axis = v(0,0,1);
  const offset = new THREE.Vector3();
  const color = new THREE.Color();
  let index = 0;
  for (const {point,radius,count} of clusters) {
    for (let blossom = 0; blossom < count; blossom++) {
      const angle = between(0,Math.PI*2);
      const distance = Math.sqrt(random()) * radius;
      const center = point.clone().add(v(Math.cos(angle)*distance, between(-.08,.12), Math.sin(angle)*distance*.88));
      const size = between(.043,.077);
      rotation.setFromEuler(new THREE.Euler(between(-.97,.82),between(-1.15,1.25),angle));
      const hue = between(.954,.991);
      const lightness = between(.62,.85);
      pose.position.copy(center);
      pose.quaternion.copy(rotation);
      pose.scale.setScalar(size * .24);
      pose.updateMatrix();
      centers.setMatrixAt(index,pose.matrix);
      for (let petal = 0; petal < 5; petal++) {
        const direction = petal / 5 * Math.PI * 2 + between(-.10,.10);
        offset.set(-Math.sin(direction)*size*.62, Math.cos(direction)*size*.62, 0).applyQuaternion(rotation);
        pose.position.copy(center).add(offset);
        pose.quaternion.copy(rotation).multiply(petalRotation.setFromAxisAngle(axis,direction));
        pose.scale.set(size * between(.62,.84),size * between(.82,1.10),size);
        pose.updateMatrix();
        flowers.setMatrixAt(index * 5 + petal,pose.matrix);
        flowers.setColorAt(index * 5 + petal,color.setHSL(hue,between(.34,.58),lightness + between(-.04,.04)));
      }
      index++;
    }
  }
  return [flowers,centers];
}

function buildPot() {
  const profile = [[0,0],[.51,0],[.60,.045],[.66,.064],[.78,.23],[.85,.29],[.87,.36],
    [.86,.405],[.82,.425],[.75,.425],[.73,.395],[.79,.36],[.70,.30],[0,.33]];
  const pot = new THREE.Mesh(new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)),48),
    new THREE.MeshStandardMaterial({ color:0x727b65, roughness:.83, metalness:.08 }));
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(.746,.725,.034,42),
    new THREE.MeshStandardMaterial({ color:0x544937, roughness:1 }));
  pot.scale.z = soil.scale.z = .72;
  soil.position.y = .365;

  const moss = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),
    new THREE.MeshStandardMaterial({ roughness:1 }),190);
  const pose = new THREE.Object3D();
  const color = new THREE.Color();
  for (let index = 0; index < moss.count; index++) {
    const angle = between(0,Math.PI*2), radius = Math.sqrt(random()) * .69;
    pose.position.set(Math.cos(angle)*radius,between(.374,.411),Math.sin(angle)*radius*.67);
    pose.rotation.set(random()*3,random()*3,random()*3);
    pose.scale.set(between(.014,.067),between(.011,.035),between(.019,.053));
    pose.updateMatrix();
    moss.setMatrixAt(index,pose.matrix);
    moss.setColorAt(index,color.setHSL(between(.10,.25),between(.14,.38),between(.21,.39)));
  }
  return [pot,soil,moss];
}

function buildDriftingPetals() {
  const flecks = Array.from({ length:12 }, (_, index) => ({
    birth: index * 3.3 + between(-4,0),
    x: between(-1.36,1.37), y: between(3.05,4.67), z: between(-.3,.8),
    speed:between(.20,.34), phase:between(0,Math.PI*2)
  }));
  const data = new THREE.Float32BufferAttribute(new Float32Array(flecks.length * 3),3);
  data.setUsage(THREE.DynamicDrawUsage);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',data);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 32;
  const brush = canvas.getContext('2d');
  brush.fillStyle = '#fff5f7';
  brush.beginPath();
  brush.ellipse(16,16,6,13,.55,0,Math.PI*2);
  brush.fill();
  const texture = new THREE.CanvasTexture(canvas);
  const points = new THREE.Points(geometry,new THREE.PointsMaterial({
    map:texture, color:0xd6939c, size:.075, opacity:.64, transparent:true, depthWrite:false
  }));
  points.frustumCulled = false;
  function move(time) {
    flecks.forEach((petal,index) => {
      const age = (time - petal.birth + 40) % 40;
      const height = petal.y - age * petal.speed;
      data.setXYZ(index,petal.x + age*.062 + Math.sin(age*.78+petal.phase)*.13,
        height > .44 && age > 0 ? height : -9,petal.z + Math.cos(age+petal.phase)*.10);
    });
    data.needsUpdate = true;
  }
  return { points, move };
}

function init() {
  const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, powerPreference:'default' });
  renderer.setClearColor(0x000000,0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(29,1,.1,50);
  camera.position.set(0,3.15,11.8);
  camera.lookAt(0,2.4,0);
  camera.updateMatrixWorld();
  scene.add(new THREE.HemisphereLight(0xfff6ee,0x80705f,2.05));
  const key = new THREE.DirectionalLight(0xffecd9,2.65);
  key.position.set(-3,6,4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd1cf,1.45);
  rim.position.set(3,4,-3);
  scene.add(rim);

  const tree = new THREE.Group();
  tree.rotation.y = defaultRotation;
  scene.add(tree);
  const time = { value: 0 };
  const { wood, clusters } = buildWood();
  tree.add(new THREE.Mesh(wood,windMaterial({ color:0x715a45, roughness:.95, vertexColors:true },time)));
  tree.add(...buildPot(),...buildFlowers(clusters,time));
  const petals = buildDriftingPetals();
  scene.add(petals.points);

  const dimensions = { width:0, height:0, mobile:false };
  const project = new THREE.Vector3();
  const shadow = document.querySelector('.ground-shadow');
  const labels = nodes.map(node => {
    const index = Number(node.dataset.node);
    const right = index % 2 === 0;
    node.dataset.side = right ? 'right' : 'left';
    const line = document.createElement('span');
    line.className = 'branch-line';
    line.setAttribute('aria-hidden','true');
    const dot = document.createElement('span');
    dot.className = 'branch-dot';
    dot.setAttribute('aria-hidden','true');
    node.before(line,dot);
    return { node,line,dot,right,point:tips[index],width:0,x:NaN,y:NaN,tipX:NaN,tipY:NaN };
  });
  let frameId = 0, last = 0, target = defaultRotation, velocity = 0, gesture;
  let paused = motionPreference.matches, visible = true, active = true;

  function paintLabels() {
    tree.updateMatrixWorld();
    const { width,height,mobile } = dimensions;
    for (const label of labels) {
      const { node,line,dot,right,point } = label;
      const strength = ((point.y - .5) / 4.4) ** 1.45;
      const sway = strength * (.048 * Math.sin(time.value * .92 + point.y * 1.12) +
        .021 * Math.sin(time.value * 1.53 + point.z * 3));
      project.set(point.x + sway,point.y,point.z + strength * .035 * Math.sin(time.value*.72+(point.x+sway)*1.35));
      tree.localToWorld(project).project(camera);
      const tipX = (project.x*.5+.5)*width;
      const tipY = (-project.y*.5+.5)*height;
      const edge = mobile ? Math.max(18, width * .052) : 15;
      const gap = mobile ? 18 : 45;
      const x = right
        ? Math.min(tipX+gap,width-label.width-edge)
        : Math.max(tipX-gap,label.width+edge);
      const lift = mobile ? (point.y - 2.9) * Math.min(47, height * .09)
        + (node.dataset.node === '2' ? 14 : 0) : 0;
      const y = THREE.MathUtils.clamp(tipY - lift, 24, height - 24);
      if (Math.abs(x-label.x)<.45 && Math.abs(y-label.y)<.45 &&
          Math.abs(tipX-label.tipX)<.45 && Math.abs(tipY-label.tipY)<.45) continue;
      Object.assign(label,{ x,y,tipX,tipY });
      node.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(${right?'0':'-100%'},-50%)`;
      node.style.setProperty('--tip-x', `${(tipX-x+(right?0:label.width)).toFixed(2)}px`);
      node.style.setProperty('--tip-y', `${(tipY-y).toFixed(2)}px`);
      dot.style.transform = `translate3d(${tipX.toFixed(2)}px,${tipY.toFixed(2)}px,0) translate(-50%,-50%)`;
      const endX = x + (right ? -7 : 7), dx = endX-tipX, dy = y-tipY;
      const length = Math.hypot(dx,dy);
      line.style.transform = `translate3d(${tipX.toFixed(2)}px,${tipY.toFixed(2)}px,0) rotate(${Math.atan2(dy,dx)}rad) scaleX(${length.toFixed(2)})`;
    }
  }

  function requestFrame() {
    if (!frameId && active && visible && !document.hidden) frameId = requestAnimationFrame(frame);
  }

  function frame(now) {
    frameId = 0;
    const elapsed = last ? Math.min((now-last)/1000,.05) : 0;
    last = now;

    if (!paused) {
      time.value += elapsed;
      if (!gesture && Math.abs(velocity) > .018) {
        target = THREE.MathUtils.clamp(target + velocity * elapsed,-.77,.77);
        velocity *= Math.exp(-elapsed * 7.2);
      }
    }

    const distance = target - tree.rotation.y;
    const settling = Math.abs(distance) > .0007;
    tree.rotation.y = paused || !settling ? target :
      tree.rotation.y + distance * (1-Math.exp(-elapsed*(gesture?30:14)));
    petals.points.visible = !paused && !dimensions.mobile;
    if (petals.points.visible) petals.move(time.value);
    paintLabels();
    renderer.render(scene,camera);

    if (!paused) requestFrame();
    else last = 0;
  }

  function resize() {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    const mobile = width <= 650;
    Object.assign(dimensions,{width,height,mobile});
    labels.forEach(label => { label.width = label.node.offsetWidth; });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,mobile?1.20:1.50));
    renderer.setSize(width,height,false);
    camera.aspect = width/height;
    camera.fov = mobile ? 30 : 29;
    const scale = Math.min(1.14, camera.aspect * (mobile ? .88 : 1.27));
    tree.scale.setScalar(scale);
    tree.position.set(-.13 * scale, 2.30 - 2.12 * scale, 0);
    camera.updateProjectionMatrix();
    tree.updateMatrixWorld();
    tree.localToWorld(project.set(0, 0, 0)).project(camera);
    shadow.style.top = ((.5 - project.y * .5) * height - shadow.offsetHeight * .38) + 'px';
    shadow.style.bottom = 'auto';
    requestFrame();
  }

  function setMotion(value) {
    paused = value;
    velocity = 0;
    motionButton.setAttribute('aria-pressed',String(paused));
    motionButton.title = paused ? '开启动效' : '暂停动效';
    document.querySelector('#motion-label').textContent = motionButton.title;
    requestFrame();
  }

  function resumeIfVisible() {
    if (visible && !document.hidden) requestFrame();
    else {
      cancelAnimationFrame(frameId);
      frameId = 0;
      last = 0;
      velocity = 0;
    }
  }

  motionButton.addEventListener('click',() => setMotion(!paused));
  motionPreference.addEventListener('change',event => setMotion(event.matches));
  document.querySelector('#reset').addEventListener('click',() => {
    target = defaultRotation;
    velocity = 0;
    requestFrame();
  });
  container.addEventListener('pointerdown',event => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = { id:event.pointerId, x:event.clientX, when:event.timeStamp };
    velocity = 0;
    container.setPointerCapture(event.pointerId);
  });
  container.addEventListener('pointermove',event => {
    if (gesture?.id !== event.pointerId) return;
    const movement = (event.clientX-gesture.x)*.006;
    const interval = Math.max(8,event.timeStamp-gesture.when)/1000;
    target = THREE.MathUtils.clamp(target+movement,-.77,.77);
    velocity = THREE.MathUtils.lerp(velocity,THREE.MathUtils.clamp(movement/interval,-3.0,3.0),.42);
    gesture.x = event.clientX;
    gesture.when = event.timeStamp;
    requestFrame();
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    container.addEventListener(type,event => {
      if (gesture?.id !== event.pointerId) return;
      if (type !== 'pointerup' || event.timeStamp-gesture.when>100) velocity = 0;
      gesture = null;
      requestFrame();
    });
  }

  const observer = new ResizeObserver(resize);
  observer.observe(container);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resumeIfVisible();
  }).observe(container);
  document.addEventListener('visibilitychange',resumeIfVisible);
  container.addEventListener('webglcontextlost',event => {
    event.preventDefault();
    active = false;
    cancelAnimationFrame(frameId);
    frameId = 0;
    observer.disconnect();
    document.body.classList.add('no-webgl');
  },true);
  setMotion(paused);
  resize();
  document.body.classList.add('ready');
}

try {
  init();
} catch (error) {
  console.error('Tree rendering unavailable',error);
  document.body.classList.add('ready','no-webgl');
}
