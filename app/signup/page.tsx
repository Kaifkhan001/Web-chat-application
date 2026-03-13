"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import InputBox from "@/components/InputBox";
import ProcessingButton from "@/components/ui/buttons/ProcessingButton";
import { toast } from "sonner";
import axios from "axios";
import { signIn } from "next-auth/react";

export default function SignUpPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [userData, setUserData] = useState({ name: "", phone: "", email: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userData.name.trim()) {
      toast.error("Name is required.");
      return;
    }
    if (!userData.email.trim()) {
      toast.error("Email is required.");
      return;
    }
    if (userData.phone.length !== 10) {
      toast.error("Phone number must be 10 digits.");
      return;
    }

    setIsProcessing(true);
    try {
      const res = await axios.post("/api/auth/signup", userData);
      if (res.status === 201) {
        toast.success("Account created! Signing you in...");
        // Auto sign-in after signup
        await signIn("credentials", {
          redirect: true,
          phone: userData.phone,
          callbackUrl: "/dashboard",
        });
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Signup failed. Please try again.";
        toast.error(message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black px-4">
      <div className="bg-neutral-900 text-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-1">Create your account</h2>
        <p className="text-center text-gray-400 mb-6">Enter your details to get started</p>

        <InputBox
          label="Name :-"
          placeholder="John Doe"
          onchange={(val) => setUserData({ ...userData, name: val })}
        />
        <InputBox
          label="Email :-"
          placeholder="name@example.com"
          EyeIcon={false}
          onchange={(val) => setUserData({ ...userData, email: val })}
        />
        <InputBox
          label="Phone Number :-"
          placeholder="9876543210"
          onchange={(val) => setUserData({ ...userData, phone: val })}
          isPhoneNumber={true}
        />

        {isProcessing ? (
          <ProcessingButton />
        ) : (
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer mb-4"
          >
            Sign Up
          </button>
        )}

        <p className="text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link href="/signin" className="text-blue-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
