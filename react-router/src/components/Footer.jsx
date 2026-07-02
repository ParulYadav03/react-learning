import React from "react";
import {NavLink , Link} from 'react-router-dom'
function Footer(){
    return(
        <>
        <h1>hello from footer</h1>
        <ul>
            <li>
          <Link to="/"> Home </Link>
        </li>
        </ul>
        </>
    )
}

export default Footer