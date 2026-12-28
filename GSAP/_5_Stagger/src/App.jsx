import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const App = () => {

  useGSAP(() => {
    gsap.to(".stagger-box", {
      y: 200,
      yoyo: true,
      repeat: -1,
      rotate: 360,
      duration: 2,
      delay: 1,
      borderRadius: "100%",
      stagger: {
        amount: 1.5,
        ease: "back.inOut",
        grid: [2, 1],
        axis: "y"
      }
    });
    gsap.to(".stagger-box-2", {
      y: 200,
      yoyo: true,
      borderRadius: "100%",
      repeat: -1,
      rotate: 360,
      duration: 2,
      delay: 1,
      stagger: {
        amount: 1.5,
        ease: "back.inOut",
        from: "center"
      }
    });
  }, []);



  return (
    <div className="w-full h-full flex flex-col justify-center">

      <div className="w-full h-full p-5 flex justify-center items-center font-extrabold">
        <h1 className="text-2xl">Box Animation GSAP Stagger</h1>
      </div>
      <div className="flex gap-2 w-full h-screen justify-center items-center">
        <div className="w-30 h-30 bg-red-500 stagger-box rounded-lg"></div>
        <div className="w-30 h-30 bg-blue-500 stagger-box rounded-lg"></div>
        <div className="w-30 h-30 bg-green-500 stagger-box rounded-lg"></div>
        <div className="w-30 h-30 bg-yellow-500 stagger-box rounded-lg"></div>
        <div className="w-30 h-30 bg-black stagger-box rounded-lg"></div>
      </div>

      <div className="bg-amber-200 flex gap-2 w-full h-screen justify-center items-center">
        <div className="w-30 h-30 bg-red-500 stagger-box-2 rounded-lg"></div>
        <div className="w-30 h-30 bg-blue-500 stagger-box-2 rounded-lg"></div>
        <div className="w-30 h-30 bg-green-500 stagger-box-2 rounded-lg"></div>
        <div className="w-30 h-30 bg-yellow-500 stagger-box-2 rounded-lg"></div>
        <div className="w-30 h-30 bg-black stagger-box-2 rounded-lg"></div>
      </div>
    </div>
  )
}

export default App