import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";
import { LOGO, USER_AVTAR } from "../utils/constant";
import { addShowGptSearch } from "../utils/gptSlice";

const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const showGptSearch = useSelector((store)=>store.gpt.showGptSearch);

    const HandleSignOut = () => {
        auth.signOut()
            .then(() => {})
            .catch((error) => {
                // An error happened.
            });
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, see docs for a list of available properties
                const { uid, email, displayName, photoURL } = user;
                dispatch(addUser({
                    uid: uid,
                    email: email,
                    displayName: displayName,
                    photoURL: photoURL
                }));
                navigate("/browse");
            } else {
                dispatch(removeUser());
                navigate("/login");
            }
        })

        // unsubscribing when component unmounts to avoid memory leaks
        return ()=> unsubscribe();
    }, []);

    const handleGptSearchClick = () => {
        dispatch(addShowGptSearch());
    }

    return (
        <div className="absolute left-0 z-50 flex w-full items-center justify-between p-4 text-white md:px-8 bg-gradient-to-b">
            <img
                className="h-12 w-32 object-contain"
                src={LOGO}
                alt="Netflix Logo"
            />
            {auth.currentUser &&
                <div className="flex space-x-4">
                    <button
                        className="bg-purple-800 px-2 rounded-lg"
                        onClick={handleGptSearchClick}>
                        {!showGptSearch? "GPT Search":"HomePage"}
                    </button>
                    <img
                        className="w-8 h-8 rounded-full"
                        src={USER_AVTAR}
                        alt="User Profile"
                    />
                    <p className="text-white">{auth.currentUser?.displayName}</p>

                    <button
                        onClick={() => { HandleSignOut() }}
                        className="p-1 px-2 bg-gray-400 rounded hover:bg-gray-700 h-8 text-sm"
                    >Sign Out</button>
                </div>
            }
        </div>
    )
}

export default Header;