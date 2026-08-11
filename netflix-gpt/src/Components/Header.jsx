import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";
import { LOGO } from "../utils/constant";

const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const HandleSignOut = () => {
        auth.signOut()
            .then(() => {})
            .catch((error) => {
                // An error happened.
            });
    }

    useEffect(() => {
        const unsubscribe =onAuthStateChanged(auth, (user) => {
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

    return (
        <div className="absolute left-0 top-0 z-20 flex w-full items-center justify-between p-4 text-white md:px-8">
            <img
                className="h-12 w-32 object-contain"
                src={LOGO}
                alt="Netflix Logo"
            />
            {auth.currentUser &&
                <div className="flex space-x-4">
                    <img
                        className="w-8 h-8 rounded-full"
                        src="https://avatars.githubusercontent.com/u/283101751?v=4&size=64"
                        alt="User Profile"
                    />
                    <p className="text-black">{auth.currentUser?.displayName}</p>

                    <button
                        onClick={() => { HandleSignOut() }}
                        className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700"
                    >Sign Out</button>
                </div>
            }
        </div>
    )
}

export default Header;