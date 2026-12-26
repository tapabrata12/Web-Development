import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const App = () => {

  const timeLine = gsap.timeline({
    repeat: -1,
    repeatDelay: 3,
    // yoyo: true
  });

  useGSAP(() => {

    timeLine.to("#blue-box", {
      x: 1000,
      backgroundColor: "#FFDF00",
      duration: 5,
      ease: "power1.out"
    });

    timeLine.to("#blue-box", {
      x: -100,
      backgroundColor: "black",
      duration: 5,
      ease: "power1.out"
    });


  }, []);



  return (
    <div className="w-full h-full">

      <div className="w-full h-full p-5 flex justify-center items-center font-extrabold">
        <h1 className="text-2xl">Box Animation GSAP FROM-TO function</h1>
      </div>
      <div id="blue-box" className="w-30 h-30 bg-blue-500"></div>
    </div>
  )
}

export default App