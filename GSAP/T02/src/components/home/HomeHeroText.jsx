const HomeHeroText = () => {
    return (
        <div className="w-full h-screen flex justify-between gap-25">
            <div className="w-1/2 h-screen flex flex-col justify-center items-center text-center">
                <p className="uppercase text-[5.5vw] leading-[7vw]">H<span className="text-red-500 text-[5.5vw] leading-[7vw]">i</span></p>
                <p className="uppercase text-[6vw] leading-[7vw]">I am</p>
                <p className="uppercase text-[7vw] leading-[7vw]">Tapabrata</p>
            </div>
            <div className="w-1/2 h-screen flex justify-center items-center">
                <img className="h-[75%] rounded-full overflow-hidden" src="src/assets/Person.png" alt="Tapabrata" />
            </div>
        </div>
    )
}

export default HomeHeroText