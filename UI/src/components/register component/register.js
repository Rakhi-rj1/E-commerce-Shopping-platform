import { useState } from "react";
import axios from "axios";
import { _userapiurl } from "../../app.url";

function Register(){
 const[name, setName]= useState();
 const[email, setEmail]= useState();
 const[password, setPassword]= useState();
 const[mobile, setMobile]= useState();
 const[address, setAddress]= useState();
 const[city, setCity]= useState();
 const[gender, setGender]= useState();
 const[output, setOutput]= useState();

 var handleSubmit=()=>{
var userDetails={"name":name,"email":email,"password":password,"mobile":mobile,"address":address,"city":city,"gender":gender}
axios.post(_userapiurl+"save",userDetails).then((response)=>{
setOutput("Registration successfully")
setName("")
setEmail("")
setPassword("")
setMobile("")
setAddress("")
setCity("")
setGender("")
}).catch((err)=>{
  setOutput("Registration failed!")
})

 };
  return(
    <>
    
 <div class="contact-form bg-secondary" style={{padding: "30px"}}>
                        
<font color="red">{output}</font>

    <form>
    <div class="form-group">
    <label for="name">Name</label>
    <input type="text" class="form-control" value={name} onChange={e=>setName(e.target.value)}/>
    </div>

<div className="form-group">
<label for="email">Email</label>
<input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)}/>
</div>

<div className="form-group">
<label for="password">Password</label>
<input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)}/>
</div>

<div className="form-group">
<label for="mobile">Mobile</label>
<input type="text" className="form-control" value={mobile} onChange={e=>setMobile(e.target.value)}/>
</div>

<div className="form-group">
<label for="address">Address</label>
<textarea className="form-control" value={address} rows="3" onChange={e=>setAddress(e.target.value)}></textarea>
</div>

<div className="form-group">
<label for="city">City</label>
<select  className="form-control" value={city} onChange={e=>setCity(e.target.value)}>
<option>select city</option>
<option>indore</option>
<option>bhopal</option>
<option>ujjain</option>
<option>Delhi</option>
  </select>
</div>

<div className="form-group">
<label for="gender">Gender</label>
&nbsp;&nbsp;<br/>
Male <input type="radio" name="gender" value="male" onChange={e=>setGender(e.target.value)}/>
&nbsp;&nbsp;
Female <input type="radio" name="gender" value="female" onChange={e=>setGender(e.target.value)}/>

</div>
<button onClick={handleSubmit} type="button" className="btn btn-primary">Submit</button>
    </form>
    
    </div>
  
    </>
  )

};
export default Register;