import { useContext } from "react";
import AuthContext from "../../Context/AuthContext";
import { Navigate } from "react-router-dom";


const RedirectIfNotAuth = ({children}) => {
    const {authUser}=useContext(AuthContext);
    if(authUser==false){
        return <Navigate to={"/login"} />;
    }
  return children;
};

export default RedirectIfNotAuth;