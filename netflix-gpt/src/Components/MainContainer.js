import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = ()=>{
    const movies = useSelector(store=> store.movies?.nowPlayingMovies);
    if (!movies) return;

    const mainMovies = movies[0];

    const { original_title, overview } = mainMovies;
    console.log(original_title);

    return (
        <div className="pt-36 px-12">
            <VideoTitle title={original_title} overview={overview}/>
            <VideoBackground/>
        </div>
    )
}

export default MainContainer;