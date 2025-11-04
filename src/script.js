import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
// initialize the scene
const scene = new THREE.Scene()
// ----------------------------
const vertisece =new Float32Array([
  0,0,0,
  0,2,0,
  2,0,0
]) 
const bufferAtribute =new THREE.BufferAttribute(vertisece,3)
const geometry =new THREE.BufferGeometry()
geometry.setAttribute("position",bufferAtribute);
const angelMesh = new THREE.Mesh(
  geometry,
  new THREE.MeshBasicMaterial({
    color:"red",
    wireframe:true
  })
)
angelMesh.position.set(0,8,-5)
scene.add(angelMesh)
 
// ---------------------------
// const light = new THREE.AmbientLight( 0xffffff,0.2 ); // soft white light
// scene.add( light )
const pointlight = new THREE.PointLight( 0xffffff,6 ); 
pointlight.position.set(3,0,0)
scene.add( pointlight )
// const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
// scene.add(hemiLight);
// ---------------------------
// add objects to the scene
const cubeMesh = new THREE.Mesh(
  new THREE.BoxGeometry(.75,.75,.75,2,5,3),
  new THREE.MeshBasicMaterial(
    {
      color: "blue",
      wireframe:true
    }
  )
)
const capsuleMesh = new THREE.Mesh(
  new THREE.CapsuleGeometry(1,2,5,23),
  new THREE.MeshBasicMaterial(
    {
      color: "yellow",
      wireframe:true
    })
)
const TorusKontMesh = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1,.2,50,10),
  new THREE.MeshBasicMaterial({color: "wight",transparent:true,opacity:0.5})
)

const SpharMesh = new THREE.Mesh(
  new THREE.SphereGeometry(1,32,16),
  new THREE.MeshBasicMaterial({ color: "purple", wireframe: true })
)
const wireCubeMesh =new THREE.Mesh(
 new THREE.BoxGeometry(1.5,1.5,1.5),
 new THREE.MeshBasicMaterial({color:"red",wireframe:true})
)
const wireCubeMesh2 =new THREE.Mesh(
 new THREE.BoxGeometry(3,1,3),
 new THREE.MeshBasicMaterial({color:"green",wireframe:true})
)
const wireCubeMesh3 =new THREE.Mesh(
 new THREE.BoxGeometry(3,3,3),
 new THREE.MeshBasicMaterial({color:"orange",wireframe:true})
)
// ---------------------------------------
const marirailCupeMesh1=new THREE.Mesh(
  new THREE.BoxGeometry(2,2,2),
  new THREE.MeshLambertMaterial({transparent:true,opacity:1}),
)
const mat = new THREE.MeshPhongMaterial({ 
  color: 0x5555ff,       // اللون الأساسي
  specular: 0xffffff,    // لون اللمعة
  shininess: 500         // قوة اللمعة
})
const marirailCupeMesh2=new THREE.Mesh(
  new THREE.TorusKnotGeometry(1,.2,500,500),
  mat,
)


marirailCupeMesh2.position.x=2.5

const marirailCupeMesh3=new THREE.Mesh(
  new THREE.PlaneGeometry(2,2),
  new THREE.MeshBasicMaterial({transparent:true,opacity:1}),
)
marirailCupeMesh3.position.x=-2.5
scene.add(marirailCupeMesh1)
scene.add(marirailCupeMesh2)
scene.add(marirailCupeMesh3)

// ---------------------------------------


wireCubeMesh.rotation.y=THREE.MathUtils.degToRad(0);
wireCubeMesh.rotation.x=THREE.MathUtils.degToRad(0);
cubeMesh.position.set(-5,0,0);
SpharMesh.position.set(-3,5,-5)
wireCubeMesh3.position.set(0,5,-5);
wireCubeMesh2.position.set(5,0,-10);
wireCubeMesh.position.set(5,10,-10);
TorusKontMesh.position.set(5,5,0);
capsuleMesh.position.set(5,5,-10);

const AxesHelper = new THREE.AxesHelper(5)
scene.add(cubeMesh)
scene.add(SpharMesh)
scene.add(wireCubeMesh3)
wireCubeMesh.add(AxesHelper);
scene.add(wireCubeMesh)
scene.add(wireCubeMesh2)
scene.add(capsuleMesh);
scene.add(TorusKontMesh);




const aspictRatio =window.innerWidth/window.innerHeight;
let camera = new THREE.PerspectiveCamera(
  70,
  aspictRatio,
  0.01,
  30
)

//  camera = new THREE.OrthographicCamera(
//   -1*aspictRatio,1*aspictRatio,3,-3,
//   0.1,
//   30)
camera.position.set(0,0,7);

// initialize the renderer
const canvas = document.querySelector('canvas.threejs');
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias :true
});

// initialize the reaction 
const controls = new OrbitControls(camera,canvas);
controls.enableDamping=true;
// controls.autoRotate=true;

// renderer.setClearColor(0x000000, 0);


// intialize the pixel ratio
const maxpixelratio=Math.min(window.devicePixelRatio,2);
renderer.setPixelRatio(maxpixelratio);
///////

// intialize 
renderer.setSize(window.innerWidth, window.innerHeight)

const clock=new THREE.Clock();
let previous =0;

var d=1

scene.fog=new THREE.Fog('green',1,50)
scene.background=new THREE.Color('black')
const renderloop=()=>{
  const currentTime=clock.getElapsedTime();
  const delta = currentTime-previous;
  previous =currentTime;
  wireCubeMesh.rotation.y += THREE.MathUtils.degToRad(1)*delta*40 ; 
  wireCubeMesh.rotation.x += THREE.MathUtils.degToRad(1)*delta*40 ;
  capsuleMesh.rotation.y += THREE.MathUtils.degToRad(1)*delta*40  ;
  capsuleMesh.rotation.z += THREE.MathUtils.degToRad(1)*delta*40  ;
  TorusKontMesh.rotation.y += THREE.MathUtils.degToRad(1)*delta*40  ;
  TorusKontMesh.rotation.z += THREE.MathUtils.degToRad(1)*delta*40  ;
  TorusKontMesh.rotation.x += THREE.MathUtils.degToRad(1)*delta*40  ;
  SpharMesh.rotation.x+=THREE.MathUtils.degToRad(1)*delta*40      ;
  marirailCupeMesh2.rotation.x+=THREE.MathUtils.degToRad(1)*delta*40      ;
  pointlight.position.set(Math.sin(currentTime)*1.5,2,2);
  // if(wireCubeMesh2.scale.x>2 || wireCubeMesh2.scale.x<1){
  //   d=d*-1
  // }
  wireCubeMesh2.scale.x=((Math.sin(currentTime))+1.5)
  wireCubeMesh3.scale.x=Math.sin(currentTime)
  capsuleMesh .position.x=Math.sin(currentTime)*3


  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.render(scene, camera)
  controls.update();
  window.requestAnimationFrame(renderloop)
}

renderloop();




