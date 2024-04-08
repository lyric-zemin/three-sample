import './style.css'
import * as THREE from 'three'
import {
  FontLoader,
  OrbitControls,
  TextGeometry,
} from 'three/examples/jsm/Addons.js'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

camera.position.set(0, 0.5, 3)

const control = new OrbitControls(camera, renderer.domElement)

const ambientLight = new THREE.AmbientLight(0x404040, 10)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 2)
scene.add(directionalLight)
const light = new THREE.SpotLight(0xffffff, 10)
light.position.set(0, 0, 2)
scene.add(light)

const loader = new FontLoader()
loader.load('/optimer_regular.typeface.json', font => {
  const textGeo = new TextGeometry('lyric', {
    font,
    size: 1,
    depth: 0.5,
    curveSegments: 50,
  })
  const material = new THREE.MeshStandardMaterial({
    color: 0x049ef4,
    metalness: 0,
    roughness: 0,
  })
  const textMesh = new THREE.Mesh(textGeo, material)

  textGeo.computeBoundingBox()
  const centerOffset =
    -0.5 * (textGeo.boundingBox!.max.x - textGeo.boundingBox!.min.x)
  textMesh.position.x = centerOffset

  scene.add(textMesh)
})

function animate() {
  requestAnimationFrame(animate)

  control.update()
  renderer.render(scene, camera)
}

animate()
