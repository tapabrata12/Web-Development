import './style.css';
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.to(["#box1", "#box2"], {
  x: 1000,
  duration: 3,
  delay: 1,
  rotate: 360
});

gsap.from(["#box3", "#box4"], {
  x: 1000,
  duration: 3,
  delay: 1,
  rotate: 360
});

gsap.fromTo(["#box5", "#box6"], {
  opacity: 0,
  x: 300,
  duration: 3,
  delay: 1,
  rotate: 0
}, {
  x: 1000,
  duration: 3,
  delay: 1,
  rotate: 720,
  opacity: 1
});

gsap.set("#box7", {
  backgroundColor:"blue",
  width: "100px",
  height: "100px"
});