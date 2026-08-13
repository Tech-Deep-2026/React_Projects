import { useRef } from "react";
import openAi from "../utils/openAi";
import { API_Options } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
    const searchText = useRef(null);
    const dispatch = useDispatch();

    // Search movie in TMDB
    const searchMovieTMDB = async (movie) => {
        const data = await fetch(
            "https://api.themoviedb.org/3/search/movie?query="+movie+"&include_adult=false&language=en-US&page=1",
            API_Options
        );
        const json = await data.json();
        return json.results;
    };

    const handleGptSearchClick = async () => {

        const gptQuery = "Act as a movie recommendation system & suggest some movies for the query"+ searchText.current +". only give me names of 5 movies, comma seperated like the example reason given ahead.Example Result: Gadar, Golmal, Don, Sholay, Koi Mil Gaya.";
        // make an API call to OpenAi - to get the movie results
        const gptResults = await openAi.chat.completions.create({
            model: 'gpt-5.6',
            messages: [{ role: 'user', content: gptQuery },],
        });

        if(!gptResults){

            //TODO: Write Error Handling
        }

        console.log(gptResults.choices?.[0]?.message?.content);
        const gptMovies = gptResults.choices?.[0]?.message?.content.split(",");

        // For each Movie I will search TMDB API
        const promiseArray = gptMovies.map((movie)=>searchMovieTMDB(movie));
        //[Promise, promise, promise, promise, promise]

        const tmdbResults = await Promise.all(promiseArray);
        console.log(tmdbResults);
        dispatch(addGptMovieResult({movieNames:gptMovies, movieResults:tmdbResults}));
    };

    return (
        <div className="-top-[600px] absolute -inset-10 flex items-center justify-center">
            <form className="w-1/2 bg-black bg-opacity-80 grid grid-cols-12 p-4 rounded" onSubmit={(e)=>e.preventDefault()}>
                <input
                    type="text"
                    className="p-3 col-span-9 bg-white bg-opacity-90 text-black rounded"
                    placeholder="What would you like to watch today?"
                />
                <button
                    className="p-3 bg-red-700 text-white col-span-3 ml-3 rounded"
                    onClick={handleGptSearchClick}
                >Search</button>
            </form>
        </div>
    );
};

export default GptSearchBar;
