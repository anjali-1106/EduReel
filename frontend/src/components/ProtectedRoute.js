import { Navigate,useLocation} from "react-router-dom";
import { useState,useEffect } from "react";
function ProtectedRoute({children}){
    const [isAuth,setIsAuth]=useState(!!localStorage.getItem("user"));
    const location =useLocation();
    useEffect(()=>{
    const user =localStorage.getItem("user");
    if(!user || user==="null"){
        setIsAuth(false);
    }else{
        setIsAuth(true);
    }
    },[location]);
    if(!isAuth){
        return <Navigate to="/" replace />;
    }
    return children;
}
export default ProtectedRoute;