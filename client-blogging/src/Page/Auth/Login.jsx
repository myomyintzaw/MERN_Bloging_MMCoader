import { Bounce, toast } from "react-toastify";
import { useContext, useState } from "react";

import Master from "../Layout/Master";
import axios from "axios";
import BtnLoader from "../../Components/BtnLoader";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../Context/AuthContext";

// toast.success("hello login page",);

const Login= () => {
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [loader,setloader]=useState(false);


 //hooks
 const navigate=useNavigate();
 const {setAuthUser}=useContext(AuthContext);

 const login=()=>{
  setloader(true);
  axios.post("/login",{email,password}).then(({data})=>{
    setloader(false);
   if(data.message=='wrong_password'){
    return toast.error("Wrong Password");
   }
   if(data.message=='email_not_found'){
    return toast.error("Email Not Found.");
   }

   setAuthUser(data.data);
   toast.success('Welcome '+ data.data.username);
   navigate("/");
  })
 }
  return (
    <Master>
   <h5 className="text-white">Login</h5>
   
   
        <div className="form-group">
        <label className="text-primary">Email</label>
        <input type="Email" className="form-control" onChange={e=>setEmail(e.target.value)}  />
      </div>

        <div className="form-group">
        <label className="text-primary">Password</label>
        <input type="password" className="form-control" onChange={e=>setPassword(e.target.value)} />
      </div>

      <button disabled={loader} className="btn btn-primary mt-3" onClick={login}>{loader &&<BtnLoader/>} Login</button>
 
    </Master>
  )
}

export default Login;
