"use client"
import {   useEffect, useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle, FaGithub } from "react-icons/fa";
import Link from "next/link";
import SigninWithGoogle from "@/components/ui/buttons/SigninWithGoogle";
import SigninWithGithub from "@/components/ui/buttons/SigninWithGithub";
import InputBox from "@/components/InputBox";
import ProcessingButton from "@/components/ui/buttons/ProcessingButton";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useSession } from "next-auth/react";
import { useWebsocket } from "@/hooks/createWebsocket";
import { useStatusStore } from "@/store/useUserstore";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { data:session } = useSession();
  const { status, setStatus } = useStatusStore();
  const [userData, setUserData] = useState({
    name: "",
    phone: "",
    email: ""
  })

useEffect(() => {
  if(status === "connected") toast.success("Backend connected successfully");
  if(status === "disconnected") toast.error("Backend down. Retrying......");
}, [status]);
  
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(userData);
    if(!userData.name || userData.phone.length != 10 || !userData.email){
      toast.error("Incorrect or Empty Information.");
      return;
    }
    setIsProcessing(true);
    try {
      const res = await axios.post("/api/auth/signup", userData);
      if(res.status === 201){
        toast.success("Signed Up Successfully");
        signIn("credentials", {
          redirect: true,
          phone: userData.phone
        });
      useWebsocket(session?.user.id);
       
      } else{ 
        console.log("Response coming from the backend:- ", res);
        toast.warning("Something went wrongggggggggggggggggggggg.");
        return;
      }
    } catch (error: any) {
      const message =
      error.response?.data?.message || "Signup failed. Please try again.";
      toast.error(message);
      return;
    }finally{
      setIsProcessing(false);
    }

  }
  

  return (
    <div className="flex justify-center items-center min-h-screen bg-black px-4">
      <div className="bg-neutral-900 text-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-1">
          Create your account
        </h2>
        <p className="text-center text-gray-400 mb-6">
          Enter your details to get started
        </p>

        {/* OAuth Buttons */}
        {/* <div className="flex flex-col sm:flex-row gap-3 mb-6">
         <SigninWithGoogle />
          <SigninWithGithub />
        </div> */}

        {/* Divider */}
        {/* <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-700" />
          <span className="mx-2 text-gray-500 text-sm">OR CONTINUE WITH PHONE</span>
          <hr className="flex-grow border-gray-700" />
        </div> */}

        {/*Name input */}
        <InputBox label="Name :-" placeholder="John Doe" onchange={(val) => setUserData({...userData, name: val})} />

        {/* Email */}
        <InputBox label="Email :-" placeholder="name@example.com" EyeIcon={false} onchange={(val) => setUserData({...userData, email: val})}/>

        {/* Phone number*/}
        <InputBox label="Phone Number :-" placeholder="9876543210" onchange={(val) => setUserData({...userData, phone: val})} isPhoneNumber={true}/>


        {/* Password */}
        {/* <InputBox label="Password" placeholder="Enter your password" EyeIcon={true} onchange={(val) => setUserData({...userData, password: val})}/> */}


        {/* Confirm Password */}
        {/* <InputBox label="Confirm Password" placeholder="Confirm your password" EyeIcon={true} onchange={(val) => setUserData({...userData, confirmPass: val})}/> */}

        {/* Sign Up Button */}
        {isProcessing ? (<ProcessingButton />) : (<button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer mb-4">
          Sign Up
        </button>)}

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link href={'/signin'} className="text-blue-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
