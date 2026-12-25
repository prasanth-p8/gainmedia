// 3D hero: the agency's work climbs a spiral around the arrow from the logo.
// Plain three.js, loaded on demand so the page itself stays light.
import {
  AmbientLight, BackSide, CanvasTexture, DirectionalLight, ExtrudeGeometry, FrontSide, Group, LinearFilter, MathUtils,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Raycaster, Scene,
  Shape, SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const RADIUS = 1.95
const STEP = (Math.PI * 2) / 5 // five panels per turn
const RISE = 0.64 // height gained per panel
const FOV = 42

const smooth = (a, b, v) => MathUtils.smoothstep(v, a, b)

/** Loads an image and draws it with rounded corners, so the panel edges stay soft. */
async function panelTexture(src) {
  const img = new Image()
  img.src = src
  await img.decode()
  const k = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight))
  const c = document.createElement('canvas')
  c.width = Math.round(img.naturalWidth * k)
  c.height = Math.round(img.naturalHeight * k)
  const g = c.getContext('2d')
  g.beginPath()
  g.roundRect(1, 1, c.width - 2, c.height - 2, Math.sqrt(c.width * c.height) * 0.05)
  g.clip()
  g.drawImage(img, 0, 0, c.width, c.height)
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.minFilter = LinearFilter
  t.generateMipmaps = false
  return { texture: t, aspect: c.width / c.height }
}

/** A plane wrapped onto the spiral's cylinder. `flip` mirrors it for the inside face. */
function curvedPlane(w, h, flip) {
  const geo = new PlaneGeometry(w, h, 20, 1)
  const p = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i) / RADIUS
    p.setXYZ(i, Math.sin(a) * RADIUS, p.getY(i), Math.cos(a) * RADIUS)
    if (flip) uv.setX(i, 1 - uv.getX(i))
  }
  return geo
}

function arrowMesh() {
  const s = new Shape()
  const pts = [[1, 1], [-0.35, 1], [-0.35, 0.62], [0.36, 0.62], [-1, -0.74], [-0.74, -1], [0.62, 0.36], [0.62, -0.35], [1, -0.35]]
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  s.closePath()
  const geo = new ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 6 })
  geo.center()
  const mat = new MeshStandardMaterial({ color: '#ffd400', roughness: 0.45, envMapIntensity: 0.05 })
  return new Mesh(geo, mat)
}

export async function createSpiral(host, items, { onOpen, onSlow }) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  const trash = []
  let loaded
  try {
    loaded = await Promise.all(items.map((it) => panelTexture(it.img)))
  } catch (e) {
    renderer.dispose()
    throw e
  }
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  host.appendChild(canvas)

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 40)
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const env = pmrem.fromScene(room, 0.04)
  scene.environment = env.texture
  pmrem.dispose()
  room.dispose?.()
  const key = new DirectionalLight('#ffffff', 2.3)
  key.position.set(-2.5, 3.5, 5)
  scene.add(key, new AmbientLight('#ffffff', 0.25))

  const rig = new Group()
  scene.add(rig)
  const arrow = arrowMesh()
  rig.add(arrow)
  trash.push(arrow.geometry, arrow.material, env)

  const panels = loaded.map(({ texture, aspect }, i) => {
    const h = aspect > 1 ? 1.36 : 1.72
    const w = Math.min(h * aspect, 2.25)
    const front = new Mesh(curvedPlane(w, w / aspect, false), new MeshBasicMaterial({ map: texture, side: FrontSide, transparent: true, alphaTest: 0.02 }))
    const back = new Mesh(curvedPlane(w, w / aspect, true), new MeshBasicMaterial({ map: texture, side: BackSide, transparent: true, alphaTest: 0.02 }))
    const g = new Group()
    g.add(front, back)
    front.userData.item = items[i]
    rig.add(g)
    trash.push(texture, front.geometry, back.geometry, front.material, back.material)
    return { g, front, back }
  })

  const n = panels.length
  const mouse = new Vector2()
  const look = new Vector2()
  let offset = 0
  let velocity = 0
  let paused = false
  let visible = true
  let raf = 0
  let last = 0
  let intro = 0
  let clock = 0 // stops while paused, so the arrow rests too
  let distance = 8
  // Quality drops in steps when frames take too long; if the lowest is still slow, give up.
  let quality = 1
  let frames = 0
  let spent = 0
  let strikes = 0
  function watchSpeed(ms) {
    if (intro < 1 || ms > 1000) return
    spent += ms
    if (++frames < 40) return
    const average = spent / frames
    frames = spent = 0
    if (average < 26) return void (strikes = 0)
    if (quality > 0.5) {
      quality -= 0.25
      resize()
    } else if (average > 50 && ++strikes === 3) onSlow()
  }

  function resize() {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 500 ? 1.75 : 2) * quality)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const viewHeight = Math.max(6, 5.1 / camera.aspect)
    distance = viewHeight / 2 / Math.tan(MathUtils.degToRad(FOV / 2))
    camera.updateProjectionMatrix()
  }

  function frame(now) {
    raf = requestAnimationFrame(frame)
    watchSpeed(now - last)
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    intro = Math.min(1, intro + dt / 1.6)
    const e = 1 - (1 - intro) ** 4
    if (!paused) clock += dt * 1000

    velocity *= Math.exp(-dt * 2.6)
    offset += (velocity + (paused || dragging ? 0 : 0.2)) * dt
    look.lerp(mouse, 1 - Math.exp(-dt * 5))

    // Leaving the hero: the camera dives in and the spiral tips over.
    const out = MathUtils.clamp(window.scrollY / (host.clientHeight || 1), 0, 1)

    panels.forEach(({ g, front, back }, i) => {
      const place = MathUtils.euclideanModulo(i + offset, n) - n / 2
      const angle = place * STEP + (1 - e) * 3
      const y = place * RISE
      g.position.y = y - (1 - e) * (3 + i * 0.35)
      g.rotation.y = angle
      const facing = Math.cos(angle + rig.rotation.y)
      const fade = 1 - smooth(2.15, 3, Math.abs(y))
      front.material.opacity = back.material.opacity = fade
      front.visible = back.visible = fade > 0.01
      front.material.color.setScalar(0.62 + 0.38 * Math.max(0, facing))
      back.material.color.setRGB(0.38, 0.5, 0.85)
    })

    arrow.rotation.y = Math.sin(clock / 1700) * 0.45 + look.x * 0.5 + (1 - e) * 7
    arrow.rotation.x = -look.y * 0.3
    arrow.position.y = Math.sin(clock / 1300) * 0.08
    arrow.scale.setScalar(0.98 * e + 0.001)

    rig.rotation.set(0.1 - look.y * 0.12 + out * 0.5, look.x * 0.3, -0.13)
    camera.position.set(0, 0, distance * (1 - out * 0.28))
    renderer.render(scene, camera)
  }

  const start = () => {
    if (raf || !visible || document.hidden) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }

  // Drag to spin, click a panel to open it.
  let dragging = false
  let startX = 0
  let lastX = 0
  let moved = 0
  const ray = new Raycaster()
  const pick = (ev) => {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera(new Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, 1 - ((ev.clientY - r.top) / r.height) * 2), camera)
    const hit = ray.intersectObjects(panels.map((p) => p.front).filter((m) => m.visible))[0]
    return hit?.object.userData.item
  }
  const down = (ev) => {
    dragging = true
    startX = lastX = ev.clientX
    moved = 0
    canvas.setPointerCapture(ev.pointerId)
  }
  const move = (ev) => {
    if (dragging) {
      const dx = ev.clientX - lastX
      lastX = ev.clientX
      moved = Math.max(moved, Math.abs(ev.clientX - startX))
      offset += dx * 0.006
      velocity = MathUtils.clamp(dx * 0.22, -5, 5)
    } else if (ev.pointerType === 'mouse') {
      canvas.style.cursor = pick(ev) ? 'pointer' : 'grab'
    }
  }
  const up = (ev) => {
    if (dragging && moved < 6 && ev.type === 'pointerup') {
      const item = pick(ev)
      if (item) onOpen(item)
    }
    dragging = false
  }
  const onMouse = (ev) => {
    if (ev.pointerType === 'mouse') mouse.set((ev.clientX / window.innerWidth) * 2 - 1, 1 - (ev.clientY / window.innerHeight) * 2)
  }
  let scrollY = window.scrollY
  const onScroll = () => {
    if (!paused) velocity = MathUtils.clamp(velocity + (window.scrollY - scrollY) * 0.006, -4, 4)
    scrollY = window.scrollY
  }
  const onHidden = () => (document.hidden ? stop() : start())

  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  window.addEventListener('pointermove', onMouse, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', onHidden)
  const ro = new ResizeObserver(resize)
  ro.observe(host)
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting
    visible ? start() : stop()
  })
  io.observe(host)
  resize()
  start()

  return {
    setPaused: (v) => {
      paused = v
      if (v) velocity = 0
    },
    dispose() {
      stop()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMouse)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onHidden)
      trash.forEach((t) => t.dispose())
      renderer.dispose()
      canvas.remove()
    },
  }
}
