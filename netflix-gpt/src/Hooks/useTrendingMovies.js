import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_Options } from "../utils/constant"
import { addTrendingMovies } from "../utils/movieSlice";

const useTrendingMovies = () =>{

    const dispatch = useDispatch();

    const getTrendingMovies = async () => {
    
        const data = await fetch(
            "https://api.themoviedb.org/3/movie/top_rated?page=1",
            API_Options
        );
        const movies = await data.json();
        dispatch(addTrendingMovies(movies.results));
    };

    useEffect(() => {
        getTrendingMovies();
    }, []);
    
};

export default useTrendingMovies;