import './style.css';
import * as THREE from "three";

// scene

const scene = new THREE.Scene();

// 3D obj - Mesh

// geometry
const geometry = new THREE.BoxGeometry(1, 1, 1); // Length depth and width

// mesh
const metirial = new THREE.MeshBasicMaterial({
    color: "#F00"
});

// 3. Combine them into a Mesh (the actual 3D object)

const cube = new THREE.Mesh(geometry, metirial);
cube.scale.set(2, 2, 2);
cube.rotation.set(Math.PI / 4, Math.PI / 3, Math.PI);

// 4. Add the Mesh to your Scene
scene.add(cube);
// 5. Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 3);

// 6. Renderer

const canvas = document.querySelector("#webgl1");
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.render(scene, camera);