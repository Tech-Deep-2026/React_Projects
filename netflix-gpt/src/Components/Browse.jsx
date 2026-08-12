import Header from "./Header";
import useNowPlayingMovies from "../Hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import usePopularMovies from "../Hooks/usePopularMovies";
import useTrendingMovies from "../Hooks/useTrendingMovies";
import useUpcommingMovies from "../Hooks/useUpcommingMovies";

const Browse = () => {
    useNowPlayingMovies();
    usePopularMovies();
    useTrendingMovies();
    useUpcommingMovies();

    return (
        <div className="relative">  
            <Header /> 
            <MainContainer />
            <SecondaryContainer />
        </div>
    )
}

export default Browse;