import React from "react";
import reactDom from "react-dom/client";
import DashBoard from "./src/component/DashBoard";


function Main(){
    return(
        <>
        <DashBoard></DashBoard>
        </>
    )
}

reactDom.createRoot(document.getElementById('root')).render(<Main></Main>);