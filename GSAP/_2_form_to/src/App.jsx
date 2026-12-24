import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const App = () => {

  useGSAP(() => {
    gsap.fromTo("#blue-box", {
      x: 500,
      repeat: -1,
      rotate: 0
    }, {
      x: 1000,
      y: 200,
      rotate: 0,
      borderRadius: "50%",
      ease: "bounce.out",
      yoyo: true,
      duration: 3,
      repeat: -1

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