import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_Options } from "../utils/constant"
import { addUpcommingMovies } from "../utils/movieSlice";

const useUpcommingMovies = () =>{

    const dispatch = useDispatch();

    const getUpcommingMovies = async () => {
    
        const data = await fetch(
            "https://api.themoviedb.org/3/movie/upcoming?page=1",
            API_Options
        );
        const movies = await data.json();
        dispatch(addUpcommingMovies(movies.results));
    };

    useEffect(() => {
        getUpcommingMovies();
    }, []);
    
};

export default useUpcommingMovies;