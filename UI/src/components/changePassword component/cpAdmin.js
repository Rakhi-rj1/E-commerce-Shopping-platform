import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"
import { _userapiurl } from "../../app.url";
import { Link } from "react-router-dom";
function CPAdmin(){
  const[opassword, setOldPassword]=useState();
  const[npassword, setNewPassword]=useState();
  const[cnpassword, setConfirmNewPassword]=useState();
  const[output, setOutput]= useState();

  const navigate=useNavigate();
const handleSubmit=()=>{
axios.get(_userapiurl+"fetch?email="+localStorage.getItem("email")+"&password="+opassword).then((res)=>{
  if(npassword==cnpassword)
  {
   let updateDetails={"condition_obj":{"email":localStorage.getItem("email")},"content_obj":{"password":cnpassword}};
   axios.patch(_userapiurl+"update",updateDetails).then(()=>{
    alert("password changed, please login again...");
    navigate("/logout");
   }).catch((err)=>{
   console.log(err);
   })
  }
  else{
   setOutput("New password and Confirm New password mismatch!");
   setNewPassword("");
   setConfirmNewPassword("");
  }
}).catch((err)=>{
 setOutput("Invalid Old Password!!");
 setOldPassword("");
})

}

return(
<>
<div class="jumbotron jumbotron-fluid mb-5">
        <div class="container text-center py-5">
            <h1 class="text-white display-3">Change Password</h1>
            <div class="d-inline-flex align-items-center text-white">
                <p class="m-0"><a class="text-white"><Link to="/admin" style={{color:"white"}}>Admin Home</Link></a></p>
                
                
            </div>
        </div>
    </div>

    <div class="container-fluid py-5">
<div class="container">
    <div class="row">
       
        <div class="col-lg-12">
            <h6 class="text-primary text-uppercase font-weight-bold">Password</h6>
            <h1 class="mb-4">Change Password</h1>

<div class="contact-form bg-secondary" style={{padding: "30px"}}>
                        <div id="success"></div>
                        <font color="red">{output}</font>
<br/>
                        <form>
  <div class="form-group">
    <label for="opassword">Old Password:</label>
    <input type="password" class="form-control" value={opassword} onChange={ e => setOldPassword(e.target.value) } />
  

  </div>
  <div class="form-group">
    <label for="npassword">New Password:</label>
    <input type="password" class="form-control" value={npassword} onChange={ e => setNewPassword(e.target.value) } />
</div>

<div class="form-group">
    <label for="cnpassword">Confirm New Password:</label>
    <input type="password" class="form-control" value={cnpassword} onChange={ e => setConfirmNewPassword(e.target.value) } />
</div>
  <button onClick={handleSubmit} type="button" class="btn btn-primary">Submit</button>
</form>
                    </div>
                    </div>
                    </div>
                    </div>
                    </div>

</>
)};
export default CPAdmin;