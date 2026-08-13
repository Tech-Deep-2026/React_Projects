import Header from "./Header";
import useNowPlayingMovies from "../Hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import usePopularMovies from "../Hooks/usePopularMovies";
import useTrendingMovies from "../Hooks/useTrendingMovies";
import useUpcommingMovies from "../Hooks/useUpcommingMovies";
import { useSelector } from "react-redux";
import GptSearch from "./GptSearch";

const Browse = () => {
    const showGptSearch = useSelector((store) => store.gpt?.showGptSearch);
    console.log("showGptSearch", showGptSearch);

    useNowPlayingMovies();
    usePopularMovies();
    useTrendingMovies();
    useUpcommingMovies();

    return (
        <div className="relative">  
            <Header />
            {showGptSearch ? <GptSearch /> :
                <>
                    <MainContainer />
                    <SecondaryContainer />
                </>
            }
        </div>
    )
}

export default Browse;