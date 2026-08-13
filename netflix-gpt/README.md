# Getting Started with Create React App
# `npm start`- Runs the app in the development mode.
- Open [http://localhost:3000] to view it in your browser.


### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.


# netflix-gpt Features

- Login/Sign up 
    - Sign in/Sign up form
    - Redirect to browse(movies) page
- Browse (after authentication)
    - Header
    - Main Movie
        - Trailor in background
        - Title & Description
        - Movie Suggestions
            - MovieLists * N
    - NetflixGPT 
        - search Bar
        - Movie Suggestions

# FUnctinalities

- Created React App
- Configured TailwindCSS
- App Routing
- Login Screen/ SignIn/SignUp Form
- Form validataion
    - useRef-> lets you reference a value thats not needed for rendering
- Firebase Configuragions
    - npm install firebase
    - configured firebase
    - could signIn/SignOut sucessfully
- Bux fix- when logged In if customer trying toaccess login screen he is now correctly re-directing to browse screen & Vice versa
- unsubscribed to the onauthstatechanged callback
- Integrated TMDB
    - Go to https://www.themoviedb.org/
    - Log in to the website
    - Go to login & click on the API tab in the side Menu.
    - Click on the " Click here link under the Request an API Key Section
    - Fill in the details(create App) & save.
    - You will get an API Read Access Token & API Key

- OpenAI Integrations - https://www.npmjs.com/package/openai?activeTab=readme 
    - Install Open AI - npm install openai
    - 
