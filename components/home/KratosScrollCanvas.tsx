"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js"

interface WukongScrollCanvasProps {
  scrollProgress: number // 0 = fully rendered, 1 = wireframe grid
}

export default function KratosScrollCanvas({ scrollProgress }: WukongScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const clockRef = useRef(new THREE.Clock())
  const modelGroupRef = useRef<THREE.Group | null>(null)

  // Cloned mesh groups for 3 stages
  const renderedGroupRef = useRef<THREE.Group | null>(null)
  const clayGroupRef = useRef<THREE.Group | null>(null)
  const wireGroupRef = useRef<THREE.Group | null>(null)

  // Loading state
  const [loadPercent, setLoadPercent] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  // Rune ring & particles refs
  const runeMatRef = useRef<THREE.MeshBasicMaterial | null>(null)
  const runeRingRef = useRef<THREE.Mesh | null>(null)
  const emberGeoRef = useRef<THREE.BufferGeometry | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // 1. Scene
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.set(0, 4, 78)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.4
    container.innerHTML = ""
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // 4. Lights - Cinematic Dark with Neon Red & Warm Studio Bronzes
    scene.add(new THREE.AmbientLight(0xffffff, 1.3))

    const keyNeonRed = new THREE.DirectionalLight(0xff2200, 4.2)
    keyNeonRed.position.set(50, 60, 60)
    scene.add(keyNeonRed)

    const fillBronze = new THREE.DirectionalLight(0xbf8b56, 3.5)
    fillBronze.position.set(-50, 40, 40)
    scene.add(fillBronze)

    const rimLight = new THREE.DirectionalLight(0xff4422, 3.6)
    rimLight.position.set(0, 50, -60)
    scene.add(rimLight)

    const bottomGlow = new THREE.PointLight(0xff1100, 3.2, 160)
    bottomGlow.position.set(0, -25, 20)
    scene.add(bottomGlow)

    // 5. Root Model Group
    const rootModelGroup = new THREE.Group()
    scene.add(rootModelGroup)
    modelGroupRef.current = rootModelGroup

    // 6. Base Rune Ring & Pedestal
    const runeGeo = new THREE.RingGeometry(24, 28, 64)
    const runeMat = new THREE.MeshBasicMaterial({
      color: 0xff1a1a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    })
    runeMatRef.current = runeMat
    const runeRing = new THREE.Mesh(runeGeo, runeMat)
    runeRing.rotation.x = -Math.PI / 2
    runeRing.position.y = -28
    rootModelGroup.add(runeRing)
    runeRingRef.current = runeRing

    // 7. Ember Particles (Neon Red + Gold Sparks)
    const N = 240
    const pos = new Float32Array(N * 3)
    for (let i = 0; i < N * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 120
      pos[i + 1] = (Math.random() - 0.5) * 100
      pos[i + 2] = (Math.random() - 0.5) * 80
    }
    const emberGeo = new THREE.BufferGeometry()
    emberGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3))
    emberGeoRef.current = emberGeo
    const emberMat = new THREE.PointsMaterial({
      color: 0xff3300,
      size: 0.6,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    scene.add(new THREE.Points(emberGeo, emberMat))

    // 8. LOAD ACTUAL REAL HIGH-POLY WUKONG GLB MODEL
    const loader = new GLTFLoader()
    const dracoLoader = new DRACOLoader()
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/")
    loader.setDRACOLoader(dracoLoader)

    const MODEL_PATH = "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/wukong.glb"

    loader.load(
      MODEL_PATH,
      (gltf) => {
        const rawScene = gltf.scene
        rawScene.updateMatrixWorld(true)

        // Calculate Bounding Box & Center
        const box = new THREE.Box3().setFromObject(rawScene)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const targetScale = 52 / maxDim

        // --- Layer A: Fully Rendered Statue (Authentic Dark Brown & Black Resin Shading) ---
        const renderedGroup = rawScene.clone(true)
        renderedGroup.scale.setScalar(targetScale)
        renderedGroup.position.set(
          -center.x * targetScale,
          -box.min.y * targetScale - 28,
          -center.z * targetScale
        )
        renderedGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const m = child as THREE.Mesh
            m.castShadow = true
            m.receiveShadow = true
            // Authentic dark cold-cast resin & weathered bronze brown
            m.material = new THREE.MeshStandardMaterial({
              color: 0x3d2a1d, // Deep Obsidian & Weathered Resin Brown
              roughness: 0.52,
              metalness: 0.38,
              transparent: true,
              opacity: 1.0,
            })
          }
        })
        rootModelGroup.add(renderedGroup)
        renderedGroupRef.current = renderedGroup

        // --- Layer B: Clay Sculpting (Matte Neutral Sculptor's Clay) ---
        const clayGroup = rawScene.clone(true)
        clayGroup.scale.setScalar(targetScale)
        clayGroup.position.set(
          -center.x * targetScale,
          -box.min.y * targetScale - 28,
          -center.z * targetScale
        )
        clayGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const m = child as THREE.Mesh
            m.material = new THREE.MeshStandardMaterial({
              color: 0x786b5e, // Earthy Digital Sculpting Clay
              roughness: 0.88,
              metalness: 0.05,
              transparent: true,
              opacity: 0.0,
            })
          }
        })
        rootModelGroup.add(clayGroup)
        clayGroupRef.current = clayGroup

        // --- Layer C: Neon Red Wireframe Grid ---
        const wireGroup = rawScene.clone(true)
        wireGroup.scale.setScalar(targetScale)
        wireGroup.position.set(
          -center.x * targetScale,
          -box.min.y * targetScale - 28,
          -center.z * targetScale
        )
        wireGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const m = child as THREE.Mesh
            m.material = new THREE.MeshBasicMaterial({
              color: 0xff1a1a, // Glowing Neon Red Wireframe Grid
              wireframe: true,
              transparent: true,
              opacity: 0.0,
            })
          }
        })
        rootModelGroup.add(wireGroup)
        wireGroupRef.current = wireGroup

        setIsLoaded(true)
      },
      (xhr) => {
        const total = xhr.total || 105236412
        const percent = Math.min(100, Math.round((xhr.loaded / total) * 100))
        setLoadPercent(percent)
      },
      (err) => {
        console.warn("GLTF Load note:", err)
      }
    )

    // 9. Animation Loop
    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clockRef.current.getElapsedTime()

      // Idle float breathing
      if (modelGroupRef.current) {
        modelGroupRef.current.position.y = Math.sin(t * 1.2) * 0.8
      }

      // Embers float upwards
      if (emberGeoRef.current) {
        const arr = emberGeoRef.current.attributes.position.array as Float32Array
        for (let i = 1; i < N * 3; i += 3) {
          arr[i] += 0.12
          if (arr[i] > 50) arr[i] = -50
        }
        emberGeoRef.current.attributes.position.needsUpdate = true
      }

      // Spin Rune Ring
      if (runeRingRef.current) {
        runeRingRef.current.rotation.z += 0.004
      }

      renderer.render(scene, camera)
    }
    animate()

    // 10. Window Resize Listener
    const onResize = () => {
      if (!cameraRef.current || !rendererRef.current) return
      cameraRef.current.aspect = window.innerWidth / window.innerHeight
      cameraRef.current.updateProjectionMatrix()
      rendererRef.current.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(animId)
      renderer.dispose()
    }
  }, [])

  // 11. SCROLL CONTROLLER: Left-Right Movement + 3-Stage Deconstruction
  useEffect(() => {
    const p = Math.min(1, Math.max(0, scrollProgress))
    const cam = cameraRef.current
    const modelGrp = modelGroupRef.current
    if (!cam || !modelGrp) return

    // ── Dynamic Left-Right Horizontal Sway & Tilt on Scroll ──
    // Glides right on stage 1, sweeps left on stage 2, re-centers on stage 3
    modelGrp.position.x = Math.sin(p * Math.PI * 2) * 18
    modelGrp.rotation.z = Math.sin(p * Math.PI * 2) * 0.08
    modelGrp.rotation.y = p * Math.PI * 2.8

    // Camera Dolly & Depth on Scroll
    cam.position.z = 78 + p * 22
    cam.position.y = 4 - p * 5
    cam.lookAt(0, -p * 3, 0)

    // Rune ring intensity on scroll
    if (runeMatRef.current) {
      runeMatRef.current.opacity = 0.2 + p * 0.7
    }

    // ── Mathematical Cross-Fade for 3 Layers ──
    // Stage 1 (0 to 0.45): Rendered fades out, Clay fades in
    // Stage 2 (0.45 to 1.0): Clay fades out, Wireframe fades in
    const toClay = Math.min(1, p / 0.45)
    const toWire = Math.max(0, (p - 0.45) / 0.55)

    const renderedOpacity = Math.max(0, 1 - toClay)
    const clayOpacity = Math.max(0, Math.sin(toClay * Math.PI))
    const wireOpacity = Math.min(1, toWire * 1.15)

    if (renderedGroupRef.current) {
      renderedGroupRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material as THREE.Material
          if (mat) mat.opacity = renderedOpacity
        }
      })
    }

    if (clayGroupRef.current) {
      clayGroupRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material as THREE.Material
          if (mat) mat.opacity = clayOpacity
        }
      })
    }

    if (wireGroupRef.current) {
      wireGroupRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material as THREE.Material
          if (mat) mat.opacity = wireOpacity
        }
      })
    }
  }, [scrollProgress])

  return (
    <>
      {/* Background Canvas */}
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at 50% 45%, #220303 0%, #0c0101 55%, #000000 100%)",
        }}
      />

      {/* Loading Progress Pill */}
      {!isLoaded && (
        <div className="fixed bottom-6 left-6 z-40 bg-black/80 border border-red-500/30 px-4 py-2 rounded-full backdrop-blur-md flex items-center gap-3 text-xs text-red-400 font-mono pointer-events-none shadow-[0_0_20px_rgba(255,34,0,0.3)]">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span>Awakening MAYHEM LABO 3D Model... {loadPercent > 0 ? `${loadPercent}%` : ""}</span>
        </div>
      )}
    </>
  )
}
