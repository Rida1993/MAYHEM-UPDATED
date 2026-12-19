"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js"
import { RotateCw, Sparkles, ZoomIn, Info } from "lucide-react"

interface ModelViewer3DProps {
  modelUrl?: string
  tint?: string
  selectedColorHex?: string
  selectedColorName?: string
  onColorSelect?: (colorName: string, hex: string) => void
  colors?: { name: string; hex: string }[]
}

export default function ModelViewer3D({
  modelUrl = "https://jjbtfokltvjrgrziemne.supabase.co/storage/v1/object/public/3dmodels/wukong/wukong.glb",
  tint,
  selectedColorHex = "#E8B4B8",
  selectedColorName = "Light Pink",
  onColorSelect,
  colors = [
    { name: "Light Pink", hex: "#E8B4B8" },
    { name: "Awesome Navy", hex: "#1E293B" },
    { name: "Awesome Iceblue", hex: "#93C5FD" },
    { name: "Phantom Black", hex: "#18181B" },
  ],
}: ModelViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadedGltf, setIsLoadedGltf] = useState(false)
  const phoneBodyMeshRef = useRef<THREE.Mesh | null>(null)
  const originals = useRef(new Map<THREE.Color, THREE.Color>())
  const controlsRef = useRef<OrbitControls | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 7)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.innerHTML = ""
    container.appendChild(renderer.domElement)

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.autoRotate = autoRotate
    controls.autoRotateSpeed = 1.5
    controls.minDistance = 3.5
    controls.maxDistance = 12
    controls.maxPolarAngle = Math.PI / 1.7
    controlsRef.current = controls

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5)
    keyLight.position.set(5, 8, 5)
    keyLight.castShadow = true
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.5)
    fillLight.position.set(-5, 3, -2)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.8)
    rimLight.position.set(0, -4, -5)
    scene.add(rimLight)

    // Group for the model
    const modelGroup = new THREE.Group()
    scene.add(modelGroup)

    // Helper to build realistic 3D flagship smartphone representation
    const buildPhoneModel = (colorHex: string) => {
      const phoneGroup = new THREE.Group()

      // Phone Body
      const bodyGeometry = new THREE.BoxGeometry(2.3, 4.8, 0.22, 10, 10, 10)
      const bodyMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorHex),
        metalness: 0.25,
        roughness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9,
      })
      const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMaterial)
      bodyMesh.castShadow = true
      phoneBodyMeshRef.current = bodyMesh
      phoneGroup.add(bodyMesh)

      // Screen Glass (Front)
      const screenGeometry = new THREE.PlaneGeometry(2.18, 4.65)
      const screenMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x050505,
        roughness: 0.05,
        metalness: 0.9,
        clearcoat: 1.0,
      })
      const screenMesh = new THREE.Mesh(screenGeometry, screenMaterial)
      screenMesh.position.z = 0.111
      phoneGroup.add(screenMesh)

      // Screen Display Graphic Glow
      const displayGeometry = new THREE.PlaneGeometry(2.1, 4.5)
      const canvas = document.createElement("canvas")
      canvas.width = 512
      canvas.height = 1024
      const ctx = canvas.getContext("2d")
      if (ctx) {
        const gradient = ctx.createLinearGradient(0, 0, 512, 1024)
        gradient.addColorStop(0, "#1e1b4b")
        gradient.addColorStop(0.5, "#312e81")
        gradient.addColorStop(1, "#0f172a")
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, 512, 1024)

        // Time / UI
        ctx.fillStyle = "#ffffff"
        ctx.font = "bold 70px system-ui"
        ctx.textAlign = "center"
        ctx.fillText("12:45", 256, 180)
        ctx.font = "30px system-ui"
        ctx.fillStyle = "#94a3b8"
        ctx.fillText("5G · Galaxy A27", 256, 230)

        // Wallpaper artistic swirl
        ctx.strokeStyle = colorHex
        ctx.lineWidth = 14
        ctx.beginPath()
        ctx.arc(256, 600, 160, 0, Math.PI * 2)
        ctx.stroke()
      }
      const displayTexture = new THREE.CanvasTexture(canvas)
      const displayMaterial = new THREE.MeshBasicMaterial({
        map: displayTexture,
      })
      const displayMesh = new THREE.Mesh(displayGeometry, displayMaterial)
      displayMesh.position.z = 0.112
      phoneGroup.add(displayMesh)

      // Camera Island (Back)
      const camIslandGeom = new THREE.BoxGeometry(0.8, 2.2, 0.08)
      const camIslandMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorHex).multiplyScalar(0.9),
        metalness: 0.5,
        roughness: 0.2,
      })
      const camIsland = new THREE.Mesh(camIslandGeom, camIslandMat)
      camIsland.position.set(-0.6, 1.0, -0.13)
      phoneGroup.add(camIsland)

      // 3 Triple Camera Lenses
      for (let i = 0; i < 3; i++) {
        const lensGeom = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 32)
        const lensMat = new THREE.MeshPhysicalMaterial({
          color: 0x111827,
          metalness: 0.9,
          roughness: 0.1,
          clearcoat: 1.0,
        })
        const lens = new THREE.Mesh(lensGeom, lensMat)
        lens.rotation.x = Math.PI / 2
        lens.position.set(-0.6, 1.6 - i * 0.6, -0.16)
        phoneGroup.add(lens)

        // Inner glass reflection
        const glassGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.105, 32)
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0x1e3a8a,
          roughness: 0.0,
          metalness: 0.1,
          transmission: 0.9,
          ior: 1.5,
        })
        const glass = new THREE.Mesh(glassGeom, glassMat)
        glass.rotation.x = Math.PI / 2
        glass.position.set(-0.6, 1.6 - i * 0.6, -0.162)
        phoneGroup.add(glass)
      }

      // Aluminum Frame Bezel
      const frameGeom = new THREE.BoxGeometry(2.34, 4.84, 0.224)
      const frameMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex).multiplyScalar(1.1),
        metalness: 0.9,
        roughness: 0.2,
        wireframe: false,
      })
      const frameMesh = new THREE.Mesh(frameGeom, frameMat)
      phoneGroup.add(frameMesh)

      return phoneGroup
    }

    // Try loading GLTF/GLB model from URL
    const loader = new GLTFLoader()
    const dracoLoader = new DRACOLoader()
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/")
    loader.setDRACOLoader(dracoLoader)

    loader.load(
      modelUrl,
      (gltf) => {
        setIsLoadedGltf(true)
        setIsLoading(false)
        const object = gltf.scene

        // Auto center and scale reliably
        object.updateMatrixWorld(true)
        const box = new THREE.Box3().setFromObject(object)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const scale = 3.6 / maxDim

        object.scale.setScalar(scale)
        object.position.set(-center.x * scale, -center.y * scale, -center.z * scale)

        object.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true
            child.receiveShadow = true
            const mat = (child as THREE.Mesh).material as any
            if (mat) {
              mat.side = THREE.DoubleSide
              // Prevent pitch black rendering if metalness is 1 without an environment map
              if (mat.metalness !== undefined && mat.metalness > 0.5) {
                mat.metalness = 0.2
              }
              if (mat.roughness !== undefined && mat.roughness < 0.2) {
                mat.roughness = 0.5
              }
              if ((child as THREE.Mesh).geometry?.attributes?.color || (child as THREE.Mesh).geometry?.attributes?.COLOR_0) {
                mat.vertexColors = true
                if (mat.color) mat.color.setRGB(1, 1, 1)
              }
              mat.needsUpdate = true
            }
          }
        })

        object.traverse(child => {
          if (!(child instanceof THREE.Mesh)) return
          for (const material of [child.material].flat()) {
            if (material.color) originals.current.set(material.color, material.color.clone())
          }
        })
        modelGroup.add(object)
      },
      undefined,
      (error: any) => {
        // Fallback gracefully to procedural 3D model
        console.log("Using procedural 3D model viewer:", error?.message || error)
        setIsLoadedGltf(false)
        setIsLoading(false)
        const phone = buildPhoneModel(selectedColorHex)
        modelGroup.add(phone)
      }
    )

    // Render loop
    let animationFrameId: number
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationFrameId)
      originals.current.clear()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [modelUrl])

  useEffect(() => {
    const multiplier = new THREE.Color(tint || "#ffffff")
    originals.current.forEach((original, color) => color.copy(original).multiply(multiplier))
  }, [tint, isLoadedGltf])

  // Update color dynamically
  useEffect(() => {
    if (phoneBodyMeshRef.current && !isLoadedGltf) {
      const mat = phoneBodyMeshRef.current.material as THREE.MeshPhysicalMaterial
      if (mat && mat.color) {
        mat.color.set(new THREE.Color(selectedColorHex))
      }
    }
  }, [selectedColorHex, isLoadedGltf])

  const toggleAutoRotate = () => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = !autoRotate
    }
    setAutoRotate(!autoRotate)
  }

  const resetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset()
    }
  }

  return (
    <div className="relative w-full h-[550px] md:h-[650px] bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
      {/* 3D Canvas Container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-neutral-900/90 backdrop-blur-sm flex flex-col items-center justify-center text-white">
          <div className="w-12 h-12 border-4 border-neutral-700 border-t-white rounded-full animate-spin mb-4" />
          <p className="text-sm font-medium text-neutral-400">Loading 3D Experience...</p>
        </div>
      )}

      {/* Top Floating Badge */}
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <span className="bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Sparkles size={13} className="text-amber-400" /> Interactive 3D Orbit
        </span>
        <span className="hidden sm:inline-block text-neutral-400 text-xs">
          Drag to rotate 360° · Scroll to zoom
        </span>
      </div>

      {/* Controls Overlay (Top Right) */}
      <div className="absolute top-6 right-6 flex items-center gap-2">
        <button
          onClick={toggleAutoRotate}
          className={`p-2.5 rounded-full backdrop-blur-md border transition text-xs flex items-center gap-1.5 ${
            autoRotate
              ? "bg-white text-neutral-900 border-white font-medium"
              : "bg-white/10 text-white border-white/10 hover:bg-white/20"
          }`}
          title="Toggle Auto-Rotation"
        >
          <RotateCw size={14} className={autoRotate ? "animate-spin" : ""} />
          <span className="hidden md:inline">{autoRotate ? "Rotating" : "Paused"}</span>
        </button>

        <button
          onClick={resetView}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white transition text-xs"
          title="Reset Camera View"
        >
          <ZoomIn size={14} />
        </button>
      </div>

      {/* Bottom Color Swatches Bar */}
      {colors.length > 0 && <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-sm px-6">
        <div className="bg-black/60 backdrop-blur-xl border border-white/15 rounded-2xl p-3 flex items-center justify-between shadow-2xl">
          <div className="text-left pl-1">
            <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">
              Finish
            </span>
            <span className="text-xs font-semibold text-white truncate max-w-[120px] block">
              {selectedColorName}
            </span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto p-2">
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => onColorSelect && onColorSelect(c.name, c.hex)}
                className={`shrink-0 w-7 h-7 rounded-full transition-transform border-2 relative ${
                  selectedColorName === c.name
                    ? "scale-125 border-white shadow-lg"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>
      </div>}
    </div>
  )
}
