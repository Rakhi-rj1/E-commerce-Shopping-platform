import React from "react";
import { Link } from "react-router-dom";

function Failed()
{
    return(<>
    <center>
<h4 style={{color:"red"}}>Sorry! Transaction failed. please order again!</h4>
<br/>
<h5><a class="nav-item nav-link"><Link to="/checkout">Please order again!</Link></a></h5>
    </center>
    </>)
}
export default Failed;