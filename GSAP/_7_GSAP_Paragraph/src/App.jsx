import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import gsap from 'gsap';

gsap.registerPlugin(SplitText)

const App = () => {

  useGSAP(() => {
    SplitText.create(".split", {
      type: "words, chars",
      mask: "words",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.chars, {
          duration: 1,
          y: 100,
          autoAlpha: 0,
          stagger: 0.05
        });
      }
    });

    SplitText.create(".split-lines", {
      type: "lines, words",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.words, {
          duration: 1,
          y: 100,
          autoAlpha: 0,
          stagger: 0.05
        });
      }
    });

    gsap.fromTo(".lines", {
      opacity: 0,
      y: 50,
    }, {
      opacity: 1,
      y: 0,
      duration: 5,
      stagger: 0.1,
      delay: 1
    });


  }, [])
  return (
    <div className='flex flex-col w-full h-full justify-center items-center gap-10'>
      <h1 className='text-7xl'>GSAP Text</h1>

      <p className='split'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio harum sint fuga architecto officiis, doloremque minima, sunt consequuntur tempore ipsa earum doloribus! Nihil nemo error minus quas, assumenda animi ut distinctio eligendi illo expedita, ipsa commodi eos perferendis asperiores consequatur modi minima ipsam repellat! Dolor dicta eius voluptates ut. Tenetur culpa molestiae pariatur nostrum cum nobis. Voluptate illo earum natus deserunt quos harum culpa quaerat et quo, libero deleniti quis? Saepe sapiente a, similique amet atque quos at vel esse laboriosam, illum necessitatibus perferendis mollitia doloremque sint quisquam, ullam deleniti dolorem explicabo eveniet quasi? Quibusdam velit porro tenetur sit esse.</p>
      <p className='split-lines'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum beatae praesentium amet, nesciunt maiores sunt quod, delectus pariatur doloremque mollitia non a nulla ipsa! Voluptatum totam illo maxime, hic dignissimos adipisci omnis consequatur, nobis ratione error nemo et quisquam quasi illum magni incidunt praesentium. Tempora et atque harum in aut!</p>
      <p className='lines'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus eveniet tenetur quas officiis impedit repudiandae obcaecati blanditiis esse reprehenderit sit?</p>
    </div>
  )
}

export default App