import './style.css';
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Duration delay and ease

gsap.to("#box1", {
    x: 1000,
    y: 500,
    duration: 1, // How much time period it will take complete the animation.
    delay: 2, // After how much time the proccess will start
    rotate: 720,
    scale: 2 // The obeject will take place

});

gsap.to("#box2", {
    x: 100,
    y: 50,
    scale: 1.5,
    rotation: 45
});

// Regular CSS properties
gsap.to(".box3", { backgroundColor: "#ff6b6b", borderRadius: "50%", border: "2px solid yellow" });

// Plain JavaScript objects (not just DOM elements!)
const counter = { value: 0 };
gsap.to(counter, {
    value: 100,
    duration: 2,
    onUpdate: () => console.log(Math.round(counter.value))
});

gsap.to(".box4", { x: "+=100" });   // move 100px further right than current position
gsap.to(".box5", { x: "-=50" });    // move 50px left
gsap.to(".box6", { rotation: "+=360" }); // spin one more full turn from wherever it is
gsap.to(".box7", { scale: "*=2" }); // multiply current scale by 2
gsap.to(".box8", { x: "random(-100, 100)" }); // random value each time

gsap.to(".box9", { width: "50%" });
gsap.to(".box10", { x: "10rem" });