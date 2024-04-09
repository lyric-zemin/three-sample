import './style.css'
import * as THREE from 'three'
import { DRACOLoader, OrbitControls } from 'three/examples/jsm/Addons.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import gsap from 'gsap'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)
camera.position.set(-1.4, 0.6, -1)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)
control.autoRotate = true
control.enableDamping = true
control.maxPolarAngle = Math.PI / 2
control.minDistance = 1

const cartwheel: THREE.Object3D[] = []

const dracoLoader = new DRACOLoader()
dracoLoader.setDecoderPath('/draco/gltf/')
const loader = new GLTFLoader()
loader.setDRACOLoader(dracoLoader)

loader.load('/ferrari.glb', function (gltf) {
  const car = gltf.scene

  // 车身
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xdd3636,
    metalness: 1.0,
    roughness: 0.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  })
  car.getObjectByName('body')!.material = bodyMaterial

  // 前挡风
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.25,
    roughness: 0,
    transmission: 1,
    ior: 1,
  })
  car.getObjectByName('glass')!.material = glassMaterial

  // 四车轮
  cartwheel.push(
    car.getObjectByName('wheel_fl')!,
    car.getObjectByName('wheel_fr')!,
    car.getObjectByName('wheel_rl')!,
    car.getObjectByName('wheel_rr')!,
  )

  car.scale.set(0.4, 0.4, 0.4)
  scene.add(car)

  cartwheel.forEach(wheel => {
    gsap.fromTo(
      wheel.rotation,
      { x: 0 },
      {
        x: -Math.PI * 2,
        duration: 1.5,
        repeat: -1,
        ease: 'none',
      },
    )
  })
})

const light = new THREE.DirectionalLight(0xffffff, 2)
light.position.set(-20, 20, 0)
scene.add(light)

const pointLight = new THREE.PointLight(0xffffff)
pointLight.position.set(2, 0, 0)
scene.add(pointLight)

animate()

function animate() {
  requestAnimationFrame(animate)
  control.update()
  renderer.render(scene, camera)
}
