
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom"
import AuthContext from "../../Context/AuthContext";
import axios from "axios";

const AuthComponent = () => {
    const { authUser, setAuthUser } = useContext(AuthContext);
    const go = useNavigate();
    const logout = () => {
        axios.post("/logout").then((d) => {
            if (d.data == 'success') {
                setAuthUser(false);
                go("/login");
            }
        });
    };
    return (
        <div className="bg-card p-3">
            <Link className="btn btn-primary  m-1" to={'/'}>Home</Link>
            <Link className="btn btn-primary  m-1" to={'/articles'}>All</Link>
            {!authUser && (
                <>
                    <Link to="/login" className="btn btn-primary m-1">
                        Login
                    </Link>
                    <Link to="/register" className="btn btn-primary m-1">
                        Register
                    </Link>
                </>
            )}

            {authUser && (
                <>
                    <Link to="/profile" className="btn btn-primary m-1">
                        Profile({authUser.username})
                    </Link>
                    <button onClick={logout} className="btn btn-primary m-1">
                        Logout
                    </button>
                </>
            )}
        </div>
    );
};

export default AuthComponent;