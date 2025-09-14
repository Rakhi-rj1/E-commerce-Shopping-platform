import {useState, useEffect} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"
import { _userapiurl } from "../../app.url";
import { Link } from "react-router-dom";
function EPAdmin(){
  
 const[email, setEmail]= useState();
 const [name, setName]= useState();
 const[mobile, setMobile]= useState();
 const[address, setAddress]= useState();
 const[city, setCity]= useState();
 const[gender, setGender]= useState();
 const[output, setOutput]= useState();
  const navigate=useNavigate();
 const[ userDetails, setUserDetails]= useState([]);
 useEffect(()=>{
    axios.get(_userapiurl+"fetch?email="+localStorage.getItem("email")).then((response)=>{
    setUserDetails(response.data);
    setName(response.data[0].name)
    setEmail(response.data[0].email)
    setMobile(response.data[0].mobile)
    setAddress(response.data[0].address)
    setCity(response.data[0].city)
    setGender(response.data[0].gender)
    }).catch((err)=>{
    console.log(err);
    });
 },[]);
 
 


 function editDetails()
 {
    let updateDetails={"condition_obj":{"email":email},"content_obj":{"name":name,"email":email,"mobile":mobile,"address":address,"city":city,"gender":gender}};
    axios.patch(_userapiurl+"update",updateDetails).then((response)=>{
      setOutput("Profile Updated")
      navigate("/editprofile")
    }).catch((error)=>{
      setOutput("Updation Failed")    
    });
  }
  

  
return(
<>
<div class="jumbotron jumbotron-fluid mb-5">
        <div class="container text-center py-5">
            <h1 class="text-white display-3">Edit Profile</h1>
            <div class="d-inline-flex align-items-center text-white">
                <p class="m-0"><a class="text-white"><Link to="/admin" style={{color:"white"}}>Admin Home</Link></a></p>
                
                
            </div>
        </div>
    </div>


<div class="container-fluid py-5">
<div class="container">
    <div class="row">
       
        <div class="col-lg-12">
            <h6 class="text-primary text-uppercase font-weight-bold">Edit Details</h6>
            <h1 class="mb-4">Edit here</h1>

    <div class="contact-form bg-secondary" style={{padding: "30px"}}>
                        
                        <font color="red">{output}</font>
                        
                            <form>
                            <div class="form-group">
                            <label for="name">Name</label>
                            <input type="text" class="form-control" value={name}  onChange={e=>setName(e.target.value)}/>
                            </div>
                        
                        <div className="form-group">
                        <label for="email">Email</label>
                        <input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)}/>
                        </div>
                        
                       
                        <div className="form-group">
                        <label for="mobile">Mobile</label>
                        <input type="text"  className="form-control" value={mobile} onChange={e=>setMobile(e.target.value)}/>
                        </div>
                        
                        <div className="form-group">
                        <label for="address">Address</label>
                        <textarea className="form-control"  value={address} rows="3" onChange={e=>setAddress(e.target.value)}></textarea>
                        </div>
                        
                        <div className="form-group">
                        <label for="city">City</label>
                        <select  className="form-control"  value={city} onChange={e=>setCity(e.target.value)}>
                        <option >Select City</option>
                        <option>indore</option>
                        <option>bhopal</option>
                        <option>ujjain</option>
                        <option>Delhi</option>
                          </select>
                        </div>
                        
                        <div className="form-group">
                        <label for="gender">Gender</label>
                        &nbsp;&nbsp;<br/>
                        Male <input type="radio" name="gender" checked={gender==="male"} value="male" onChange={e=>setGender(e.target.value)}/>
                        &nbsp;&nbsp;
                        Female <input type="radio" name="gender" checked={gender==="female"} value="female" onChange={e=>setGender(e.target.value)}/>
                        
                        </div>
                        <button onClick={()=>editDetails()} type="button" className="btn btn-primary">Submit</button>
                            </form>
                            
                            </div>
                      </div>
                      </div>
                      </div>
                      </div>


</>
)};
export default EPAdmin;