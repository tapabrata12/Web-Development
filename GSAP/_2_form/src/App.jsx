import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const App = () => {

  useGSAP(() => {
    gsap.from("#blue-box", {
      y: 500,
      x: 1000,
      repeat: -1,
      yoyo: true,
      rotate: 360,
      ease: "power1.inOut",
      duration: 3
    });
  }, []);
  return (
    <div className="w-full h-full">

      <div className="w-full h-full p-5 flex justify-center items-center font-extrabold">
        <h1 className="text-2xl">Box Animation GSAP FROM function</h1>
      </div>
      <div id="blue-box" className="w-30 h-30 bg-blue-500"></div>
    </div>
  )
}

export default App