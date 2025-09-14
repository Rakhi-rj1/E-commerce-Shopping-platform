import React from "react";
import { Link } from "react-router-dom";

function Success()
{
    return(<>
       <center>
<h4 style={{color:"green"}}>Congratulations! Transaction Completed Successfully.</h4>
<br/>
<a class="nav-item nav-link"><Link to="/vieworder">View Order</Link></a>
    </center>
    </>)
}
export default Success;