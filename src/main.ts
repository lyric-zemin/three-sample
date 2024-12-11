import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)
camera.position.z = 30

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-10, 0, 10),
  new THREE.Vector3(-5, 5, 5),
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(5, -5, 5),
  new THREE.Vector3(10, 0, 10),
])
const geometry = new THREE.TubeGeometry(curve, 20, 2, 8, false)
const material = new THREE.MeshBasicMaterial({
  color: 0x00ff00,
  wireframe: true,
})
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

// pipe line
const curveLen = curve.getLength()
const pointNum = Math.round(curveLen) * 50
const points = curve.getSpacedPoints(pointNum)
const pointLens = points.length

const pipeGeometry = new THREE.BufferGeometry().setFromPoints(points)
const percentAttr = new Float32Array(pointLens)
for (let v = 0; v < pointLens; v++) percentAttr[v] = v / pointLens
pipeGeometry.setAttribute('percent', new THREE.BufferAttribute(percentAttr, 1))

const pipeMaterial = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    color: { value: new THREE.Color('red') },

    // 数量
    number: { value: 5 },
    // 长度
    len: { value: 0.2 },
    // 直径
    size: { value: 60 },

    speed: { value: 0.5 },
  },
  vertexShader: `
  uniform float uTime;
  uniform float number;
  uniform float speed;
  uniform float len;
  uniform float size;
  
  attribute float percent;

  varying float vSize;
  
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );

    // 间隔
    float l = 1.0 - len;

    gl_Position = projectionMatrix * mvPosition;
  
    gl_PointSize = clamp(
      fract(percent * number + l - uTime * number * speed) - l ,
      0.0, 1.0
    ) 
     * size * (1.0 / len) * (1.0 / -mvPosition.z);

    vSize = gl_PointSize;
  }
`,
  fragmentShader: `
  uniform vec3 color;
  
  varying float vSize;

  void main(){
    if(vSize <= 0.1){
      discard;
    }
    gl_FragColor = vec4(color, 1.0);
  }
 `,
})

const pipeMesh = new THREE.Points(pipeGeometry, pipeMaterial)
scene.add(pipeMesh)

// help
const axesHelper = new THREE.AxesHelper(10)
scene.add(axesHelper)
const control = new OrbitControls(camera, renderer.domElement)

function animate(time: number) {
  requestAnimationFrame(animate)

  pipeMaterial.uniforms.uTime.value = time * 0.0004

  control.update()
  renderer.render(scene, camera)
}

requestAnimationFrame(animate)
