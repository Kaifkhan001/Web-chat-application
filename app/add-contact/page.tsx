"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, User2, Loader2 } from "lucide-react";
import InputBox from "@/components/InputBox";
import axios, { AxiosError } from "axios";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useUserContact } from "@/store/userContactInfo";
import getTime from "@/lib/getTime";

/**
 * AddContactCard
 * - Dark, elegant card that matches a modern auth page
 * - Animated button
 * - Client-side validation
 * - Calls /api/contacts (POST { phone, customName })
 * - Shows success/error states
 */
export default function AddContactCard() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { data: session } = useSession();
  const addContact = useUserContact((state) => state.addContact);
  const contacts = useUserContact((state) => state.contacts);



  const cleanPhone = (v: string) => v.replace(/[^+\d]/g, ""); // keep + and digits only

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);
  try {
    // send only the data you need; axios.post(url, data)
    const res = await axios.post("/api/add-contact", {
      name,
      phone,
      ownerId: session?.user?.id,
    });

    console.log("response object:", res); // debug

    // check HTTP status (axios throws for non-2xx by default)
    if (res.status === 201) {
      const contactFromBackend = res.data.contact;
      // build contact data for client
      const data = {
        avatar: "/public/defaultdp.webp",
        contactId: contactFromBackend.contactId,
        customName: contactFromBackend.customName,
        lastMessage: "Step into Buzz ...",
        ownerId: session?.user?.id as string,
        phone,
        time: getTime(),
        unread: 0,
      };
        console.log("All contacts:- ", contacts);
        addContact(data);
        console.log("All contacts:- ", contacts);
      setSuccess("Contact added");
      toast.success("Contact added successfully");
      setName("");
      setPhone("");
      router.push("/dashboard");
      return;
    }

    // unexpected but safe guard
    setError(res.data?.message ?? `Unexpected status ${res.status}`);
  } catch (err: unknown) {
    console.error("Error from backend:", err);
    // safe access for axios errors
    if (axios.isAxiosError(err)) {
      const axiosErr = err as AxiosError<any>;
      const serverMsg = axiosErr.response?.data?.message;
      const status = axiosErr.response?.status;
      // handle specific statuses if you want:
      if (status === 404) {
        setError(serverMsg ?? "Not found");
      } else if (status === 302) {
        setError(serverMsg ?? "Resource conflict");
      } else {
        setError(serverMsg ?? axiosErr.message ?? "Something went wrong");
      }
    } else {
      // non-axios error
      setError((err as Error)?.message ?? "Unknown error");
    }
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div className="min-h-[calc(100dvh-2rem)] w-full flex items-center justify-center p-4 sm:p-8">
      <div className="relative w-full max-w-md">
        {/* Glow */}
        <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-blue-600/20 via-indigo-500/10 to-cyan-500/20 blur-2xl" />

        <div className="rounded-3xl border border-white/10 bg-[#0b0e14]/80 backdrop-blur-lg shadow-2xl p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Add new contact</h1>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Phone */}
            {/* <label className="block">
              <span className="mb-2 block text-sm text-white/70">Phone number</span>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="e.g. +919876543210"
                  value={phone}
                  onChange={(e) => setPhone(cleanPhone(e.target.value))}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-11 pr-4 py-3 outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 placeholder:text-white/30"
                />
              </div>
            </label> */}
            <InputBox label="Phone number :- " placeholder="9876543210" EyeIcon={false} onchange={(val) => setPhone(val)} isPhoneNumber={true}/>

            {/* Name */}
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">Name :- </span>
              <div className="relative">
                <User2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <input
                  type="text"
                  placeholder="Contact name or nickname"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-11 pr-4 py-3 outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 placeholder:text-white/30"
                />
              </div>
            </label>

            {/* Alerts */}
            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 text-red-200 px-3 py-2 text-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 px-3 py-2 text-sm">
                {success}
              </div>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: submitting ? 1 : 1.02 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
              className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-xl bg-blue-600 px-5 py-3 text-base font-medium shadow-lg shadow-blue-600/20 transition focus:outline-none disabled:opacity-70"
            >
              {/* shine */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              <span className="flex items-center gap-2">
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>Add contact</>
                )}
              </span>
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  );
}
