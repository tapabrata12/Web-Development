import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrambleTextPlugin)

const App = () => {

  return (
    <div className="flex-center h-screen bg-black text-white txt text-4xl">App</div>
  )
}

export default App