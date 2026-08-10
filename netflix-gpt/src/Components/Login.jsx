import Header from "./Header";
import { useState, useRef} from "react";
import { checkValidateData } from "../utils/validations";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [errMessage, setErrMessage] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    const signupOnclick = () => {
        setIsSignInForm(!isSignInForm);
    }

    const handleSubmitButton = (e) => {
        e.preventDefault();
        const message = checkValidateData(email.current.value, password.current.value);

        if (message) {
            setErrMessage(message.message);
            return;
        }

        setErrMessage("");

        if (!isSignInForm) {
            createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                   
                    updateProfile(user, {
                        displayName: name.current.value, 
                        photoURL: "https://avatars.githubusercontent.com/u/283101751?v=4&size=64"
                    })
                    .then(() => {
                        const { uid, email, displayName, photoURL } = auth.currentUser;
                        dispatch(
                            addUser({
                                uid: uid,
                                email: email,
                                displayName: displayName,
                                photoURL: photoURL
                            })
                        );
                         navigate("/browse");
                    })
                    .catch((error) => {
                        setErrMessage(error.message);
                    });

                    console.log(user);      
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrMessage(errorCode + ": " + errorMessage);
                });
        }
        else {
            // Handle sign-in logic here (not implemented in this snippet)
            signInWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    // Signed in 
                    const user = userCredential.user;
                    console.log(user);
                    navigate("/browse");
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrMessage(errorCode + ": " + errorMessage);
                });
        }
    }

    return (
        <div className="relative w-full h-screen">
            <Header />
            <div className="absolute inset-0 bg-black/60 z-0">
                <img
                    className="w-full h-full object-cover"
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/0ce6c17e-e188-4f13-aaf2-6366e12ba739/web/IN-en-20260803-TRIFECTA-perspective_7730cca2-6324-4104-bf66-1a1f6e1a3e61_large.jpg" alt="Background Login"
                />
            </div>
            <form className="w-3/12 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black p-8 rounded-lg bg-opacity-80">
                <h1 className="text-3xl font-bold mb-4 text-white ">
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </h1>

                {!isSignInForm && (
                    <input
                        ref={name}
                        className="w-full p-2 my-4 bg-gray-800 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        type="text"
                        placeholder="Full Name"
                    />
                )}
                <input
                    ref={email}
                    className="w-full p-2 my-4 bg-gray-800 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="email"
                    placeholder="Email"
                />
                <input
                    ref={password}
                    className="w-full p-2 my-4 bg-gray-800 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="password"
                    placeholder="Password"
                />
                <p className="text-red-500">{errMessage}</p>
                <button
                    className="w-full p-2 my-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
                    onClick={handleSubmitButton}
                >
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-gray-500 mt-4">
                    {isSignInForm ? "New to Netflix?" : "Already have an account?"}
                    <span
                        className="text-white cursor-pointer"
                        onClick={() => { signupOnclick() }}
                    > {isSignInForm ? "Sign up now." : "Sign in."}</span>
                </p>
            </form>
        </div>
    )
}

export default Login;