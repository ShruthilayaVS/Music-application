import React from 'react'
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./global.css";
import { RouterProvider } from 'react-router-dom';
import myRoutes from './Routes/myRoutes.jsx';
import AuthContextApi from './Context/AuthContextApi';
import FetchUserContext from './Context/FetchUserContext.jsx';
import AudioPlayerContext from './Context/AudioPlayerContext.jsx';



ReactDOM.createRoot(document.getElementById("root")).render(
<>
<AuthContextApi>
    <FetchUserContext>
   <AudioPlayerContext>
   <RouterProvider router={myRoutes}/>
   </AudioPlayerContext>
    </FetchUserContext>
</AuthContextApi>
</>
)