import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Canvas
 */
const canvas = document.querySelector('canvas.webgl')

/**
 * Scene
 */
const scene = new THREE.Scene()

/**
 * Loading Manager
 */
const loadingManager = new THREE.LoadingManager()

loadingManager.onStart = () => console.log('Loading started')
loadingManager.onLoad = () => console.log('Loading finished')
loadingManager.onProgress = () => console.log('Loading progressing')
loadingManager.onError = () => console.log('Loading error')

/**
 * Texture
 */
const textureLoader = new THREE.TextureLoader(loadingManager)

// 🔄 Replace the texture image here
const colorTexture = textureLoader.load('/textures/minecraft.png')

// 🔧 Texture adjustments
colorTexture.wrapS = THREE.RepeatWrapping
colorTexture.wrapT = THREE.RepeatWrapping
colorTexture.repeat.set(2, 2)
colorTexture.rotation = Math.PI * 0.25
colorTexture.center.set(0.5, 0.5)
colorTexture.generateMipmaps = false
colorTexture.minFilter = THREE.NearestFilter
colorTexture.magFilter = THREE.NearestFilter

/**
 * Geometry – Hexagonal prism
 * (topRadius, bottomRadius, height, radialSegments)
 */
const geometry = new THREE.CylinderGeometry(0.6, 0.6, 1.2, 6)
const material = new THREE.MeshBasicMaterial({ map: colorTexture, wireframe: false })

const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 2
scene.add(camera)

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animation
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // ✨ Optional rotation animation
    mesh.rotation.y = elapsedTime * 0.5

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
