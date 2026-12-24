import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const App = () => {

  useGSAP(() => {
    gsap.to("#blue-box", {
      x: 500,
      repeat: -1,
      yoyo: true,
      rotate: 360,
      ease: "elastic",
      duration: 2
    });
  }, []);
  return (
    <div className="w-full h-full">

      <div className="w-full h-full p-5 flex justify-center items-center font-extrabold">
        <h1 className="text-2xl">Box Animation GSAP to</h1>
      </div>
      <div id="blue-box" className="w-30 h-30 bg-blue-500"></div>
    </div>
  )
}

export default App