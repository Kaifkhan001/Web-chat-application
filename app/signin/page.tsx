"use client";
import InputBox from "@/components/InputBox";
import ProcessingButton from "@/components/ui/buttons/ProcessingButton";
import SigninWithGithub from "@/components/ui/buttons/SigninWithGithub";
import SigninWithGoogle from "@/components/ui/buttons/SigninWithGoogle";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function SignInPage() {
  const [phone, setPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSignin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsProcessing(true);
    try {
      const result = await signIn("credentials", {
        redirect: false,   // handle redirect manually so we can show errors
        phone,
      });

      if (result?.error) {
        // Map the error codes thrown in AuthOptions.authorize to user-friendly messages
        switch (result.error) {
          case "NO_USER_FOUND":
            toast.error("No account found with this phone number.");
            break;
          case "MISSING_CREDENTIALS":
            toast.error("Please enter your phone number.");
            break;
          default:
            toast.error("Sign-in failed. Please try again.");
        }
        return;
      }

      if (result?.ok) {
        toast.success("Signed in successfully!");
        // Small delay so toast is visible before redirect
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 500);
      }
    } catch (error) {
      console.error("Sign-in error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black px-4">
      <div className="bg-neutral-900 text-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-1">Welcome back</h2>
        <p className="text-center text-gray-400 mb-6">Sign in to your account</p>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <SigninWithGoogle />
          <SigninWithGithub />
        </div>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-700" />
          <span className="mx-2 text-gray-500 text-sm">OR CONTINUE WITH PHONE</span>
          <hr className="flex-grow border-gray-700" />
        </div>

        <InputBox
          label="Phone Number :-"
          placeholder="9876543210"
          onchange={(val) => setPhone(val)}
          isPhoneNumber={true}
        />

        {isProcessing ? (
          <ProcessingButton />
        ) : (
          <button
            onClick={handleSignin}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer mb-4"
          >
            Sign In
          </button>
        )}

        <p className="text-center text-gray-400 text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-blue-400 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
