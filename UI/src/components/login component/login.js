import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"
import { _userapiurl } from "../../app.url";

function Login(){
const[email,setEmail]=useState();
const[password,setPassword]=useState();
const[output,setOutput]=useState();
const[emailRequired,setEmailRequired]=useState();
const[passwordRequired,setPasswordRequired]=useState();

const navigate=useNavigate();
const handleSubmit=()=>{
var userDetails={"email":email,"password":password};
if(!email)
{
    setEmailRequired("please enter email.")
}
else if(!password)
{
  setPasswordRequired("please enter password")  
}
else{
axios.post(_userapiurl+"login",userDetails).then((response)=>{
    var users=response.data.userDetails;
localStorage.setItem("_id",users._id);
localStorage.setItem("name",users.name);
localStorage.setItem("email",users.email);
localStorage.setItem("mobile",users.mobile);
localStorage.setItem("address",users.address);
localStorage.setItem("city",users.city);
localStorage.setItem("gender",users.gender);
localStorage.setItem("role",users.role);
localStorage.setItem("info",users.info);
localStorage.setItem("token",response.data.token);


users.role=="admin"? navigate("/admin"):navigate("/user")
}).catch((error)=>{
setOutput("invalid user, verify your account")
setEmail("");
setPassword("");
})

}
}
return(
<>
<div class="contact-form bg-secondary" style={{padding: "30px"}}>
                        <div id="success"></div>
                        <font color="blue">{output}</font>
<br/>
                        <form>
  <div class="form-group">
    <label for="email">Email address:</label>
    <input type="email" class="form-control" value={email} onChange={ e => setEmail(e.target.value) } />
   <font color="red">{emailRequired}</font>

  </div>
  <div class="form-group">
    <label for="pwd">Password:</label>
    <input type="password" class="form-control" value={password} onChange={ e => setPassword(e.target.value) } />
   <font color="red">{passwordRequired}</font>
  </div>
  <button onClick={handleSubmit} type="button" class="btn btn-primary">Submit</button>
</form>
                    </div>
</>
    )
};
export default Login;