import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'

import image1 from './assets/li-ming-wu-unk-he-shan-mai-de-feng-jing-zai-ri-chu-shi-you-re-qi-qiu.jpg'
import image2 from './assets/zhuan-ye-she-ying-shi-zai-ri-luo-shi-yong-san-jiao-jia-shang-de-xiang-ji-zai-yan-shi-ding-shang-pai-zhao.jpg'
import dissolveVert from './shaders/dissolve.vert?raw'
import dissolveFrag from './shaders/dissolve.frag?raw'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)

const renderer = new THREE.WebGLRenderer({
  // alpha: true,
  antialias: true,
})
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const loader = new THREE.TextureLoader();
const texture = await loader.loadAsync(image1);
const texture2 = await loader.loadAsync(image2);

const geometry = new THREE.PlaneGeometry(3, 2)
const material = new THREE.ShaderMaterial({
  // side: THREE.DoubleSide,
  uniforms: {
    map: { value: texture },
    map2: { value: texture2 },
    progress: { value: 0 }
  },
  vertexShader: dissolveVert,
  fragmentShader: dissolveFrag,
})

const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

camera.position.z = 1

const control = new OrbitControls(camera, renderer.domElement)

let up = true

function animate() {
  requestAnimationFrame(animate)

  if (up) {
    material.uniforms.progress.value += 0.005;
  } else {
    material.uniforms.progress.value -= 0.005;
  }

  if (material.uniforms.progress.value > 1.5)
    up = false
  if (material.uniforms.progress.value < -0.5)
    up = true

  control.update()
  renderer.render(scene, camera)
}

animate()
