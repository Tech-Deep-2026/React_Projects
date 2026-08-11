import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_Options } from "../utils/constant"
import { addNowPlayingMovies } from "../utils/movieSlice";

const useNowPlayingMovies = () =>{

    const dispatch = useDispatch();

    const getNowPlayingMovies = async () => {
    
        const data = await fetch(
            "https://api.themoviedb.org/3/movie/now_playing?page=1",
            API_Options
        );
        const movies = await data.json();
        console.log(movies.results);
        dispatch(addNowPlayingMovies(movies.results));
    };

    useEffect(() => {
        getNowPlayingMovies();
    }, []);
    
};

export default useNowPlayingMovies;