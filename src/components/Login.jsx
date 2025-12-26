import { useState } from "react";
import { login as authLogin } from "../store/authSlice";
import { useDispatch } from "react-redux";
import authservices from "../appwrite/auth";
import {Button,Input,Logo} from "./index"
import { Link,useNavigate } from "react-router-dom";
import {useForm} from "react-hook-form"

function Login(){
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {register,handleSubmit} = useForm()
    const [error,setError] = useState("")

    const Login = async (data) => {
        setError("")
        try {
           const Session = await authservices.logIn(data)
           if(Session){
            const userData = await authservices.getCurrentUser()
            if(userData) dispatch(authLogin(userData))
            navigate('/')
           }
        } catch (error) {
            setError(error.message)
        }
    }

    return(
        <div className='flex items-center justify-center w-full'>
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
                <div className="mb-2 flex justify-center">
                        <span className="inline-block w-full max-w-[100px]">
                            <Logo width="100%" />
                        </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                        Don&apos;t have any account?&nbsp;
                        <Link
                            to="/signup"
                            className="font-medium text-primary transition-all duration-200 hover:underline"
                        >
                            Sign Up
                        </Link>
                </p>
                {error && <p className="text-red-500 mt-8 text-center"> {error} </p>}
                <form onSubmit={handleSubmit(Login) } className="mt-8">
                    <div className="space-y-5">
                        <Input
                            label = "Email : "
                            placeholder = "Enter Your Email"
                            type = "email"
                            {...register("email",{
                                required: true,
                                validate: {
                                    matchPatern: (value) =>  /^([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}$/igm.
                                    test(value)||
                                    "email addres must be valid"
                                }
                            })}
                        />

                        <Input 
                            label= "Password: "
                            type= "password"
                            placeholder= "Enter your Password"
                            {...register("password",{
                                required: true,
                            })}
                        />

                        <Button 
                            children="SIGN-IN"
                            type="submit"
                        />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login