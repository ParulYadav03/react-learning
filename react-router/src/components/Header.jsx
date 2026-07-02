import React from "react";
import {NavLink , Link} from 'react-router-dom'
function Header(){
    return(
        <>
        <h1>hello from header</h1>
        <ul>
        <li>
          <Link to = "/header"> Header </Link>
          <Link to="/footer"> footer </Link>
        </li>
        
      </ul>

        
        </>
    )
}

export default Header