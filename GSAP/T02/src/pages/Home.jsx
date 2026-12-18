import HomeHeroText from "../components/home/HomeHeroText"
import Video from "../components/home/Video"

const Home = () => {
    return (
        <div className="w-full h-full overflow-hidden">
            <div className="h-full w-full fixed">
                <Video />
            </div>


            <div className="font-bold font-[font1] w-full h-full relative text-amber-50">
                <HomeHeroText />
            </div>

        </div>
    )
}

export default Home