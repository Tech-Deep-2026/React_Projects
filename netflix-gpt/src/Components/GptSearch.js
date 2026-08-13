import GptSearchBar from "./GptSearchBar";
import { BG_LOGIN } from "../utils/constant";
import GptMovieSuggestions from "./GptMovieSuggestions";

const GptSearch = () => {
    return (
        <div className="fixed">
                <img
                    className="h-full w-full"
                    src={BG_LOGIN}
                    alt="Background Login"
                />
            <GptSearchBar />
            <GptMovieSuggestions />
        </div>
    )
}

export default GptSearch;