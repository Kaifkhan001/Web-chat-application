"use client"
import InputBox from "@/components/InputBox";
import ProcessingButton from "@/components/ui/buttons/ProcessingButton";
import SigninWithGithub from "@/components/ui/buttons/SigninWithGithub";
import SigninWithGoogle from "@/components/ui/buttons/SigninWithGoogle";
import { createWebsocket } from "@/hooks/createWebsocket";
import { useStatusStore } from "@/store/useUserstore";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle, FaGithub } from "react-icons/fa";
import { toast } from "sonner";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [base, setbase] = useState("");
  const { data: session } = useSession();
  const { status } = useStatusStore();
  
  useEffect(() => {
    if(typeof window !== "undefined"){
      setbase(window.location.origin);
    }
  }, []);

   useEffect(() => {
    if(status === "connected") toast.success("Backend connected successfully");
    if(status === "disconnected") toast.error("Backend down. Retrying......");
  }, [status]);
  

  const handleSignin = async (e: React.FormEvent) => {
  e.preventDefault();
  if(phone.length != 10) {
    toast.error("Invalid Phone Number.");
    return;
  }
  try {
    setIsProcessing(true);
    console.log("Redirection url:- ", base);
   console.log("Sigin Button clicked");
   const result = await signIn("credentials", {
    redirect: true,
    phone,
    callbackUrl: `${base}/dashboard`
   });
   toast.success("Logged in Successfully.");
   createWebsocket(session?.user.id as string);
  } catch (error: any) {
    toast.error("Something went wring while signin");
    console.log("Signin Error:- ", error);
    return;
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
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
         <SigninWithGoogle  />
          <SigninWithGithub />
        </div>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-700" />
          <span className="mx-2 text-gray-500 text-sm">OR CONTINUE WITH PHONE</span>
          <hr className="flex-grow border-gray-700" />
        </div>

        {/*Phone number */}
        <InputBox label="Phone Number :-" placeholder="9876543210" onchange={(val) => setPhone(val)} isPhoneNumber={true}/>

        {/* Email */}
        {/* <InputBox label="Email" placeholder="name@example.com" EyeIcon={false} onchange={(val) => setUserData({...userData, email: val})}/> */}

        {/* Password */}
        {/* <InputBox label="Password" placeholder="Enter your password" EyeIcon={true} onchange={(val) => setUserData({...userData, password: val})}/> */}

        {/* Confirm Password */}
        {/* <InputBox label="Confirm Password" placeholder="Confirm your password" EyeIcon={true} onchange={(val) => setUserData({...userData, confirmPass: val})}/> */}

        {/* Sign In Button */}
        {isProcessing ? (<ProcessingButton />) : (<button onClick={handleSignin} className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer mb-4">
          Sign In
        </button>)}

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm">
          Don't have an account? {" "}
          <Link href={'/signup'} className="text-blue-400 hover:underline">
            Sign-up
          </Link>
        </p>
      </div>
    </div>
  );
}
