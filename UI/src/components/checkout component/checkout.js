import React from "react";
//import { _orderapiurl } from "../../app.url";
import { _orderapiurl,_shopapiurl  } from "../../app.url";
import axios from "axios";
import { Link,useNavigate } from "react-router-dom";
import { useState , useEffect } from "react";
function Checkout()
{

    var a,b=[],c=0,d;
    
    const navigate=useNavigate();
    const[ ShopDetails, setShopDetails]= useState([]);
    const[ value, setValue]= useState([]);
    const[product, setProduct]= useState([]);
 const[total, setTotal]= useState();
    useEffect(()=>{
       axios.get(_shopapiurl+"fetch").then((response)=>{
        console.log(response)
       setShopDetails(response.data);
       


       ShopDetails.map((r)=>{
    
        a=parseFloat(r.cost);
         b+=(r.product)
        // d=b;
        // console.log(typeof(d))
        
         c+=a;
         setValue(c) 
         setProduct(b)
         setTotal(c)
    })


       
       }).catch((err)=>{
       console.log(err);
       });
    });

    const[name, setName]= useState();
 const[email, setEmail]= useState();
 
 const[mobile, setMobile]= useState();
 const[address, setAddress]= useState();
 const[country, setCountry]= useState();
 const[city, setCity]= useState();
 const[state, setState]= useState();
 const[pincode, setPincode]= useState();
 const[payment, setPayment]= useState();
 const[output, setOutput]= useState();

 

 var handleSubmit=()=>{
var orderDetails={"name":name,"email":email,"mobile":mobile,"address":address,"country":country,"city":city,"state":state,"pincode":pincode,"product":product,"total":total,"payment":payment}
axios.post(_orderapiurl+"save",orderDetails).then((response)=>{
    console.log(response.data)
setOutput("Order successfully")
setName("")
setEmail("")
setCountry("")
setMobile("")
setAddress("")
setCity("")
setState("")
setPincode("")
setProduct("")
setTotal("")
setPayment("")
navigate("/success")
}).catch((err)=>{
  setOutput("order failed!")
  navigate("/failed")
})

 };


    return(<>
        {/* Breadcrumb Start */}
    <div class="container-fluid">
        <div class="row px-xl-5">
            <div class="col-12">
                <nav class="breadcrumb bg-light mb-30">
                    <a class="breadcrumb-item text-dark" href="#">Home</a>
                    <a class="breadcrumb-item text-dark" href="#">Shop</a>
                    <span class="breadcrumb-item active">Checkout</span>
                </nav>
            </div>
        </div>
    </div>
    {/* Breadcrumb End */}


    {/* Checkout Start */}
    <div class="container-fluid">
        <div class="row px-xl-5">
            <div class="col-lg-8">
                <h5 class="section-title position-relative text-uppercase mb-3"><span class="bg-secondary pr-3">Billing Address</span></h5>
                <div class="bg-light p-30 mb-5">
                    <div class="row">
                        <div class="col-md-12 form-group">
                            <label>First Name</label>
                            <input class="form-control" type="text" placeholder="John" value={name} onChange={e=>setName(e.target.value)}/>
                        </div>
                      
                        <div class="col-md-6 form-group">
                            <label>E-mail</label>
                            <input class="form-control" type="text" placeholder="example@email.com" value={email} onChange={e=>setEmail(e.target.value)}/>
                        </div>
                        <div class="col-md-6 form-group">
                            <label>Mobile No</label>
                            <input class="form-control" type="text" placeholder="+123 456 789" value={mobile} onChange={e=>setMobile(e.target.value)}/>
                        </div>
                        <div class="col-md-12 form-group">
                            <label>Address</label>
                            <input class="form-control" type="text" placeholder="123 Street" value={address} onChange={e=>setAddress(e.target.value)}/>
                        </div>
                        \
                        <div class="col-md-6 form-group">
                            <label>Country</label>
                        
                            <input class="form-control" type="text" placeholder="India" value={country} onChange={e=>setCountry(e.target.value)}/>  
                        </div>
                        <div class="col-md-6 form-group">
                            <label>City</label>
                            <input class="form-control" type="text" placeholder="New York" value={city} onChange={e=>setCity(e.target.value)}/>
                        </div>
                        <div class="col-md-6 form-group">
                            <label>State</label>
                            <input class="form-control" type="text" placeholder="New York" value={state} onChange={e=>setState(e.target.value)}/>
                        </div>
                        <div class="col-md-6 form-group">
                            <label>ZIP Code</label>
                            <input class="form-control" type="text" placeholder="123" value={pincode} onChange={e=>setPincode(e.target.value)}/>
                        </div>
                       
                    </div>
                </div>
                <div class="collapse mb-5" id="shipping-address">
                    <h5 class="section-title position-relative text-uppercase mb-3"><span class="bg-secondary pr-3">Shipping Address</span></h5>
                    <div class="bg-light p-30">
                        <div class="row">
                            <div class="col-md-6 form-group">
                                <label>Full Name</label>
                                <input class="form-control" type="text" placeholder="John"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>Last Name</label>
                                <input class="form-control" type="text" placeholder="Doe"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>E-mail</label>
                                <input class="form-control" type="text" placeholder="example@email.com"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>Mobile No</label>
                                <input class="form-control" type="text" placeholder="+123 456 789"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>Address Line 1</label>
                                <input class="form-control" type="text" placeholder="123 Street"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>Address Line 2</label>
                                <input class="form-control" type="text" placeholder="123 Street"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>Country</label>
                                <select class="custom-select">
                                    <option selected>United States</option>
                                    <option>Afghanistan</option>
                                    <option>Albania</option>
                                    <option>Algeria</option>
                                </select>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>City</label>
                                <input class="form-control" type="text" placeholder="New York"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>State</label>
                                <input class="form-control" type="text" placeholder="New York"/>
                            </div>
                            <div class="col-md-6 form-group">
                                <label>ZIP Code</label>
                                <input class="form-control" type="text" placeholder="123"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-4">
                <h5 class="section-title position-relative text-uppercase mb-3"><span class="bg-secondary pr-3">Order Total</span></h5>
                <div class="bg-light p-30 mb-5">
                    <div class="border-bottom">
                        <h6 class="mb-3">Products</h6>
                        {
  ShopDetails.map((row)=>(


                        <div class="d-flex justify-content-between">
                            <p>{row.product}</p>
                            <p>${row.cost}</p>
                        </div>
                        
                       
  ))
  }
                    </div>
                    <div class="border-bottom pt-3 pb-2">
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
                    </div>
                </div>
                <div class="mb-5">
                    <h5 class="section-title position-relative text-uppercase mb-3"><span class="bg-secondary pr-3">Payment</span></h5>
                    <div class="bg-light p-30">
                        <div class="form-group">
                            <div class="custom-control custom-radio">
                                <input type="radio" class="custom-control-input" name="payment" id="paypal" value="paypal" onChange={e=>setPayment(e.target.value)}/>
                                <label class="custom-control-label" for="paypal" >Paypal</label>
                            </div>
                        </div>
                        <div class="form-group">
                            <div class="custom-control custom-radio">
                                <input type="radio" class="custom-control-input" name="payment" id="directcheck" value="direct check" onChange={e=>setPayment(e.target.value)}/>
                                <label class="custom-control-label" for="directcheck" >Direct Check</label>
                            </div>
                        </div>
                        <div class="form-group mb-4">
                            <div class="custom-control custom-radio">
                                <input type="radio" class="custom-control-input" name="payment" id="banktransfer" value="bank transfer" onChange={e=>setPayment(e.target.value)}/>
                                <label class="custom-control-label" for="banktransfer" >Bank Transfer</label>
                            </div>
                        </div>
                        
                        <button class="btn btn-block btn-primary font-weight-bold py-3" onClick={handleSubmit}>Place Order</button>
                
                    </div>
               <h1>{output}</h1>
                </div>
            </div>
        </div>
    </div>
    {/* Checkout End */}

    </>)
}
export default Checkout;