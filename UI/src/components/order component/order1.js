import React from "react";

import { Link,useNavigate } from "react-router-dom";
import { useState , useEffect } from "react";
import { _orderapiurl } from "../../app.url";
import axios from "axios";
function Order1()
{
    const navigate=useNavigate();
    const[ orderDetails, setOrderDetails]= useState([]);
    
    useEffect(()=>{
       axios.get(_orderapiurl+"fetch").then((response)=>{
        console.log(response)
       setOrderDetails(response.data);
       


       


       
       }).catch((err)=>{
       console.log(err);
       });
    });

   
    return(<>
     <div class="container-fluid">
        <div class="row px-xl-5">
            <div class="col-lg-8 table-responsive mb-5">
                <table class="table table-light table-borderless table-hover text-center mb-0">
                    <thead class="thead-dark">
                        <tr>
                            <th>Name</th>
                            <th>Address</th>
                            <th>Product</th>
                            
                            <th>Total</th>
                            <th>Payment Method</th>
                            
                        </tr>
                    </thead>
                    <tbody class="align-middle">
                        
                        {
  orderDetails.map((row)=>(
    <tr>
     
    
  
                          
                           <td class="align-middle">{row.name}</td>
                            <td class="align-middle">{row.address}</td>
                           
                            <td class="align-middle">{row.product}</td>
                            <td class="align-middle">${row.total}</td>
                            <td class="align-middle">{row.payment}</td>
                            
                        </tr>

))
}
</tbody>
</table>

</div>
</div>
</div>
       


   
    </>)
}
export default Order1;