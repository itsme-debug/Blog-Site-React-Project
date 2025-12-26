import { useState,useEffect } from "react";
import { useSelector,useDispatch} from "react-redux";
import {  useNavigate } from "react-router-dom";

 
export default function Protected({children,authentication = true}){

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [loder,setLoder] = useState(true)
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {

        if(authentication && authStatus !== authentication){
            navigate("/login")
        } else if(!authentication && authStatus!==authentication){
            navigate('/')
        }
        setLoder(false)
    },[authStatus,authentication,navigate])

    return loder ? <h1>Loading...</h1> : <>{children}</>
}