import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_Options } from "../utils/constant";
import { addTrailerVideo } from "../utils/movieSlice";

const useMovieTrailer = (movieId)=>{

     const dispatch = useDispatch();

    const getMovieVideos = async ()=>{
        if (!movieId) return;
        console.log("movieId "+movieId);

        const data = await fetch(
            `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
            API_Options
        );
        const json = await data.json();
        const videos = Array.isArray(json?.results) ? json.results : [];
        const filterData = videos.filter((video) => video.type === "Trailer");
        const trailer = filterData.length ? filterData[0] : videos[0] || null;

        if (trailer) {
            dispatch(addTrailerVideo(trailer));
        }
    };

    useEffect(() => {
        getMovieVideos();
    }, [movieId]);
};

export default useMovieTrailer;