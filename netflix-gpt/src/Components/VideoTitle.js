
const VideoTitle = ({title, overview})=>{

    return (
        <div className="w-screen aspect-video pt-[20%] px-12 absolute top-0 left-0 z-20 text-white bg-gradient-to-r">
            <h1 className="font-bold text-3xl">{title}</h1>
            <p className="py-6 text-xs w-1/4">{overview}</p>
            <div className="w-1/4">
                <button className="bg-white text-md text-black p-2 rounded-lg hover:bg-opacity-40 w-1/3">Play ▶️</button>
                <button className="bg-gray-400 text-md text-white p-2 mx-2 rounded-lg w-1/3">More Info</button>
            </div>
        </div>
    )
}

export default VideoTitle;