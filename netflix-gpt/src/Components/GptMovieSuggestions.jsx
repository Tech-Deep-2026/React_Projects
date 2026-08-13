import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestions = () => {
const {movieResults, movieNames } = useSelector((store) => store.gpt);
if (!movieNames) return null;

    return (
        <div className="">
            <div>
                {movieNames.map((movieName, i) => (
                    <MovieList 
                        key={movieName}
                        title={movieName}
                        movies={movieResults[i]}
                    />
                ))}
            </div>
        </div>
    );
};

export default GptMovieSuggestions;