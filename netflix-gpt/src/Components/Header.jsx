import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();

    const HandleSignOut = () => {
        auth.signOut()
            .then(() => {
                navigate("/login");
            })
            .catch((error) => {
                // An error happened.
            });
    }
    return (
        <div className="absolute left-0 top-0 z-20 flex w-full items-center justify-between p-4 text-white md:px-8">
            <img
                className="h-12 w-32 object-contain"
                src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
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