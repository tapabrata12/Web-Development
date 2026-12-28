import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// Register plugins once outside the component
gsap.registerPlugin(ScrollTrigger, useGSAP);

const App = () => {

  const references = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(references.current.children);

    cards.forEach((box) => {
      gsap.to(box, {
        x: 150,
        opacity: 0,
        borderRadius: "100%",
        scale: 2,
        rotate: 360,
        scrollTrigger: {
          trigger: box, // Triggers when the parent enters view
          // markers: true,
          scrub: 2,
          start: "top 65%",
          end: "bottom 35%",
        },
        ease: "power1.inOut"
      });
    })
  }, { scope: references });

  return (
    <div className="w-full h-full flex flex-col gap-10">

      <div className="flex flex-col justify-center items-center gap-10">

        <h1 className="font-extrabold text-8xl">GSAP ScrollTrigger</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates eum consectetur dolorem aut quod, exercitationem numquam velit perspiciatis atque error minus molestias, vero ipsam? Cum cupiditate accusamus fugiat laboriosam ducimus corrupti nemo fugit a doloribus saepe corporis neque debitis totam quidem numquam, pariatur similique dignissimos! Eius placeat sequi nobis laborum cumque, reiciendis neque commodi at, necessitatibus deleniti numquam aspernatur expedita fuga quo molestiae dolorum architecto adipisci ipsa perspiciatis. Officia obcaecati officiis consequatur reprehenderit, laborum suscipit, facere illo maiores iste expedita ducimus cupiditate. Deleniti odit nobis nesciunt modi in, mollitia eveniet laboriosam totam dolor id dicta incidunt corporis rerum quia voluptate sint. Nam recusandae totam eveniet quo vero dolorum ex minima eos aspernatur mollitia reprehenderit dolore aliquam aperiam, quibusdam tenetur voluptas sint, minus dolor modi repudiandae rem ducimus consectetur, in tempore. Pariatur quaerat nesciunt eligendi voluptate optio nemo, quam dolorem, provident cupiditate tenetur quibusdam dolor quis delectus unde quae ex doloribus! Eius sunt voluptate quasi saepe accusantium ipsa obcaecati, at tempore voluptas ab assumenda officiis possimus iure maxime et, distinctio itaque suscipit fugit dolor repellat natus beatae animi expedita culpa. Dolorem repellendus aspernatur et, unde saepe aliquam vitae incidunt? Facere veritatis animi adipisci dicta rem consequuntur minima assumenda inventore repellendus libero, eveniet, perferendis recusandae rerum exercitationem quia eaque qui, pariatur deleniti voluptas commodi molestiae fuga eius harum. Harum impedit aliquam quidem commodi corporis vero dolores rem reprehenderit cupiditate mollitia laudantium voluptate expedita iure, aspernatur autem inventore, ducimus nemo velit beatae voluptates! Ullam iusto voluptatum quis maxime voluptatem, exercitationem autem praesentium! Laborum cum cumque magni quo dicta consequatur doloribus cupiditate molestias veritatis minima? Consequuntur quos dignissimos eveniet vel optio numquam? Assumenda laboriosam quis sit a cumque nobis incidunt minima sequi ad ullam tenetur asperiores architecto blanditiis quos, molestiae aliquam id excepturi esse mollitia! Provident, voluptate beatae doloribus iusto, amet esse a molestias cum perferendis unde dolorem expedita recusandae fuga sequi cumque voluptates obcaecati harum sit quo sed vero nobis. Saepe laudantium itaque nisi ea velit aliquam rem odit eligendi quasi voluptates, voluptatibus nesciunt recusandae corporis ratione quibusdam optio officiis omnis aut numquam pariatur. Expedita doloremque, quidem, debitis eius, fugiat voluptates molestias enim minus nobis sapiente ullam? Inventore repellendus dolorum non magnam eaque quaerat sapiente? Voluptates dolores deleniti ut molestias ipsam architecto commodi animi nisi doloremque. Iste doloremque, maiores voluptatibus minima ratione enim fugit labore laudantium vero et, mollitia itaque quod nulla neque aliquid deserunt harum minus eos sequi odio libero expedita? Distinctio, ad maiores sed illo quisquam adipisci dolorum commodi mollitia eius ullam unde labore debitis dolor alias vitae, illum laboriosam tenetur porro totam beatae? Cum, illo, perferendis amet libero iure ab nisi dolor quos asperiores molestiae id harum est eius nemo consequuntur. Sint optio nam doloribus est ex ipsam eaque in quasi! Minima officiis ipsam omnis alias voluptatem eum provident itaque et, culpa, enim voluptatum autem laudantium? Non nulla, molestias nam fugit dolore a beatae recusandae architecto eum nisi, sint suscipit praesentium, ipsum illo possimus accusamus modi eos voluptas! Id ducimus officia architecto impedit est fugiat placeat dolores non sapiente voluptatum.</p>
      </div>

      <div ref={references} className="w-full h-screen flex gap-5 justify-center items-center">
        <div className="w-75 h-60 bg-amber-200"></div>
        <div className="w-75 h-60 bg-amber-200"></div>
        <div className="w-75 h-60 bg-amber-200"></div>
      </div>

    </div>
  )
}

export default App