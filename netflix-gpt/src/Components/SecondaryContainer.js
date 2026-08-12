import { useSelector } from "react-redux";
import MovieList from "./MovieList";


const SecondaryContainer = ()=>{
    const movies = useSelector((store)=>store.movies);
    console.log(movies );

    return (
        <div className="bg-black">
            <div className="-mt-40 relative z-40 pl-12">
                <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
                <MovieList title={"Trending"} movies={movies.trendingMovies} />
                <MovieList title={"Popular"} movies={movies.popularMovies} />
                <MovieList title={"Upcomming"} movies={movies.upcommingMovies} />
            </div>
        </div>
    )
}
export default SecondaryContainer;