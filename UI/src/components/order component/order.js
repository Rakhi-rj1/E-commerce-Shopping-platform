import React from "react";
import { Link,useNavigate } from "react-router-dom";
import { useState , useEffect } from "react";
import { _shopapiurl } from "../../app.url";
import axios from "axios";
function Order()
{
    var a,b,c=0,d;
    const navigate=useNavigate();
    const[ ShopDetails, setShopDetails]= useState([]);
    const[ value, setValue]= useState([]);
    useEffect(()=>{
       axios.get(_shopapiurl+"fetch").then((response)=>{
        console.log(response)
       setShopDetails(response.data);
       


       ShopDetails.map((r)=>{
    
        a=parseFloat(r.cost);
       //  b=parseInt(a)
         //d=parseInt(c)
         c+=a;
         setValue(c) 
    })


       
       }).catch((err)=>{
       console.log(err);
       });
    });

   
    function changeStatus(_id)
    {
   /*  if(status=="verify")
     {
       let updateDetails={"condition_obj":{"_id":_id},"content_obj":{"status":1}};
       axios.patch(_userapiurl+"update",updateDetails).then((response)=>{
         navigate("/manageusers")
       }).catch((error)=>{
         console.log(error);    
       });
     }
    
  /* else if(status=="block")
       {
         let updateDetails={"condition_obj":{"_id":_id},"content_obj":{"status":0}};      
         axios.patch(_userapiurl+"update",updateDetails).then((response)=>{
           navigate("/manageusers")  
         }).catch((error)=>{
           console.log(error);    
         });
       }*/
       
       
         let deleteDetails={"data":{"_id":_id}};      
         
         axios.delete(_shopapiurl+"delete",deleteDetails).then((response)=>{
            
           navigate("/order")  
         }).catch((error)=>{
           console.log(error);    
         });
       }

       function plus(){
  var v;
  for(let i=1;i<=5;i++)
  {}
       }
       function minus(){
       

       }
     
    return(<>
     {/* Breadcrumb Start */}
    <div class="container-fluid">
        <div class="row px-xl-5">
            <div class="col-12">
                <nav class="breadcrumb bg-light mb-30">
                    <a class="breadcrumb-item text-dark" href="#">Home</a>
                    <a class="breadcrumb-item text-dark" href="#">Shop</a>
                    <span class="breadcrumb-item active">Shopping Cart</span>
                </nav>
            </div>
        </div>
    </div>
    {/* Breadcrumb End */}

  {/*  <center>              
<table class="table table-bordered" >

<tr>
<th>ID</th>
<th>Name</th>
<th>Cost</th>
<th>Image</th>
<th>Remove</th>
 
</tr>

{
  ShopDetails.map((row)=>(
    <tr>
      <td>{row._id}</td>
      <td>{row.product}</td>
      <td>{row.cost}</td>
      
      <td><img src={row.image} height="40px" width="40px"></img></td>
      
      
      <td>
     
       <font onClick={()=>{changeStatus(row._id)}} color="red">Delete</font>
      </td>
    </tr>  
  ))
}
</table>              
</center> */}



    {/* Cart Start */}
    <div class="container-fluid">
        <div class="row px-xl-5">
            <div class="col-lg-8 table-responsive mb-5">
                <table class="table table-light table-borderless table-hover text-center mb-0">
                    <thead class="thead-dark">
                        <tr>
                            <th>Image</th>
                            <th>Product</th>
                            <th>Cost</th>
                            
                            <th>Total</th>
                            <th>Remove</th>
                        </tr>
                    </thead>
                    <tbody class="align-middle">
                        
                        {
  ShopDetails.map((row)=>(
    <tr>
     
    
  
                           <td class="align-middle"><img src={row.image} alt="" style={{width: "50px"}}/></td>
                           <td class="align-middle">{row.product}</td>
                            <td class="align-middle">${row.cost}</td>
                           
                            <td class="align-middle">${row.cost}</td>
                            <td class="align-middle"><button onClick={()=>{changeStatus(row._id,'delete')}} class="btn btn-sm btn-danger"><i class="fa fa-times"></i></button></td>
                        </tr>

))
}
</tbody>
</table>

</div>
       


                       {/*  <tr>
                            <td class="align-middle"><img src="assets/img/product-2.jpg" alt="" style={{width: "50px"}}/> Product Name</td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle">
                                <div class="input-group quantity mx-auto" style={{width: "100px"}}>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-minus" >
                                        <i class="fa fa-minus"></i>
                                        </button>
                                    </div>
                                    <input type="text" class="form-control form-control-sm bg-secondary border-0 text-center" value="1"/>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-plus">
                                            <i class="fa fa-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle"><button class="btn btn-sm btn-danger"><i class="fa fa-times"></i></button></td>
                        </tr>
                        <tr>
                            <td class="align-middle"><img src="assets/img/product-3.jpg" alt="" style={{width: "50px"}}/> Product Name</td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle">
                                <div class="input-group quantity mx-auto" style={{width: "100px"}}>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-minus" >
                                        <i class="fa fa-minus"></i>
                                        </button>
                                    </div>
                                    <input type="text" class="form-control form-control-sm bg-secondary border-0 text-center" value="1"/>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-plus">
                                            <i class="fa fa-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle"><button class="btn btn-sm btn-danger"><i class="fa fa-times"></i></button></td>
                        </tr>
                        <tr>
                            <td class="align-middle"><img src="assets/img/product-4.jpg" alt="" style={{width: "50px"}}/> Product Name</td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle">
                                <div class="input-group quantity mx-auto" style={{width: "100px"}}>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-minus" >
                                        <i class="fa fa-minus"></i>
                                        </button>
                                    </div>
                                    <input type="text" class="form-control form-control-sm bg-secondary border-0 text-center" value="1"/>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-plus">
                                            <i class="fa fa-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle"><button class="btn btn-sm btn-danger"><i class="fa fa-times"></i></button></td>
                        </tr>
                        <tr>
                            <td class="align-middle"><img src="assets/img/product-5.jpg" alt="" style={{width: "50px"}}/> Product Name</td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle">
                                <div class="input-group quantity mx-auto" style={{width: "100px"}}>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-minus" >
                                        <i class="fa fa-minus"></i>
                                        </button>
                                    </div>
                                    <input type="text" class="form-control form-control-sm bg-secondary border-0 text-center" value="1"/>
                                    <div class="input-group-btn">
                                        <button class="btn btn-sm btn-primary btn-plus">
                                            <i class="fa fa-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </td>
                            <td class="align-middle">$150</td>
                            <td class="align-middle"><button class="btn btn-sm btn-danger"><i class="fa fa-times"></i></button></td>
                        </tr>
                    </tbody>
                </table>
            </div>  */}
            <div class="col-lg-4">
                <form class="mb-30" action="">
                    <div class="input-group">
                        <input type="text" class="form-control border-0 p-4" placeholder="Coupon Code"/>
                        <div class="input-group-append">
                            <button class="btn btn-primary">Apply Coupon</button>
                        </div>
                    </div>
                </form>
                <h5 class="section-title position-relative text-uppercase mb-3"><span class="bg-secondary pr-3">Cart Summary</span></h5>
                <div class="bg-light p-30 mb-5">
                    <div class="border-bottom pb-2">
                        <div class="d-flex justify-content-between mb-3">
                            <h6>Subtotal</h6>
                            <h6>${value}</h6>
                        </div>
                        <div class="d-flex justify-content-between">
                            <h6 class="font-weight-medium">Shipping</h6>
                            <h6 class="font-weight-medium">$10</h6>
                        </div>
                    </div>
                    <div class="pt-2">
                        <div class="d-flex justify-content-between mt-2">
                            <h5>Total</h5>
                            <h5>${value+10}</h5>
                        </div>
                       
                        <div class="btn-group">
                    <a class="nav-item nav-link btn btn-block  font-weight-bold my-3 py-3" style={{backgroundColor:"black",color:"black"}}><Link to="/checkout" >Processed to Checkout</Link></a>
                      
                    </div>
                    </div>
                </div>  
           </div>
    

           </div>
           </div>
    </>)
}
export default Order;