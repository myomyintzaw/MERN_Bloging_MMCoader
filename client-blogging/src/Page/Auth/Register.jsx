import { useContext, useState } from "react";
import Master from "../Layout/Master"
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../Context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const go=useNavigate();
 const {setAuthUser}=useContext(AuthContext);


  const register = () => {
    axios.post("/register", { name, email, password }).then((d) => {
      
      if (d.data.message == "validate_error") {
        d.data.data.map((d) => {
          toast.warning(d.message);   
          // toast.error(d.message, { toastId: d.message });   
        });
        
        return;
      }
      setAuthUser(d.data.data);
      toast.success('Account Created Success');
      go("/");
    });

  };


  return (
    <Master>
      <h5 className="text-white">Register</h5>

      <div className="form-group">
        <label className="text-primary">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="form-control" />
      </div>

      <div className="form-group">
        <label className="text-primary">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" />
      </div>

      <div className="form-group">
        <label className="text-primary">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" />
      </div>

      <button onClick={register} className="btn btn-primary mt-3">Register</button>
    </Master>
  )
}

export default Register
