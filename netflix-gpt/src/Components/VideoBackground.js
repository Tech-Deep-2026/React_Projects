import { useDispatch } from "react-redux";
import { API_Options } from "../utils/constant";
import { useEffect } from "react";

const VideoBackground = ({movieId})=>{
    const dispatch = useDispatch();

    const getMovieVideos = async ()=>{
        const data = await fetch(
            "https://api.themoviedb.org/3/movie/1368337/videos?language=en-US",
            API_Options
        );

        const json = await data.json();
        console.log("movieVideos "+ json);
        const videos = json.result;
        console.log(videos);

    };

    useEffect(()=>{
        getMovieVideos();
    }, []);

    return (
        <div>
            <iframe 
                width="560" 
                height="315" 
                src="https://www.youtube.com/embed/xySbqufkMWs?si=OeApE9dw0Ka6Gu6W" 
                title="YouTube video player"  
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            >
            </iframe>
        </div>
    );
};

export default VideoBackground;