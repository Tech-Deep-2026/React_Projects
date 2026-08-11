
const VideoTitle = ({title, overview})=>{

    return (
        <div>
            <h1 className="font-bold text-3xl">{title}</h1>
            <p className="py-6 text-sm w-1/4">{overview}</p>
            <div className="">
                <button className="bg-gray-500 text-md text-black p-4 rounded-lg">Play ▶️</button>
                <button className="bg-gray-500 text-md text-black p-4 mx-2 rounded-lg">More Info</button>
            </div>
        </div>
    )
}

export default VideoTitle;