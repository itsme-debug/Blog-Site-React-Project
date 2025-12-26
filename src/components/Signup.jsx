import { useState } from "react";
import authservices from "../appwrite/auth";
import { login } from "../store/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate,Link } from "react-router-dom";
import {Button,Input,Logo} from "./index"
import { useForm } from "react-hook-form";

function Signup(){
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [error,setError] = useState("")
    const {register,handleSubmit} = useForm()

    const signup = async(data) => {
        setError("")
        try {
            const userData = await authservices.createUserAccount(data)
            if(userData) {
                const userData = await authservices.getCurrentUser()
                if(userData) dispatch(login(userData))
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return(
        <div className="flex items-center justify-center">
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
                <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

                <form onSubmit={handleSubmit(signup)}>
                    <div className="space-y-5"> 
                        <Input
                        label = "Full Name: "
                        placeholder = "Enter your Full Name"
                        {...register("name",{
                            required: true,
                        })}
                        />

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
                        label = "Password: "
                        type = "password"
                        placeholder = "Enter your Password"
                        {...register("password",{
                            required : true,
                        })}
                        />

                        <Button
                        type="submit"
                        children="Create Account"
                        />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Signup