import { IMG_CDN_URL } from "../utils/constant";

const MovieCard = ({ posterPath }) => {
 if(!posterPath) return null;

    return (
        <div className="w-48 px-2">
            <img 
                src={IMG_CDN_URL + posterPath} 
                alt="Movie Poster" 
            />
        </div>
    );
};

export default MovieCard;