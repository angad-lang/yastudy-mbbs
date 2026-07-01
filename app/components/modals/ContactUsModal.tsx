/* eslint-disable @next/next/no-img-element */
// components/ContactUsModal.tsx
"use client";

import React, { useEffect, useRef, useState, FormEvent } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

import { ClipLoader } from "react-spinners";
import Image from "next/image";
import { X } from "lucide-react";
import Button from "../ui/Button";

interface ContactUsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (response: any) => void;
  heading?: string;
  flag?: string;
  selectedCard?: any; // Pass the selected card data to the modal
}

export default function ContactUsModal({
  isOpen,
  onClose,
  onSubmit,
  heading = "Get in Touch",
  flag,
  selectedCard,
}: ContactUsModalProps) {
  const user: any = null;
  console.log(selectedCard);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpInput, setOtpInput] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    phoneNumber?: string;
  }>({});
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // safe download helper — tries fetch -> blob first, falls back to open new tab
  async function safeDownload(url: string) {
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Failed to open file:", err);
    }
  }

  useEffect(() => {
    if (user?.phoneNumber) {
      setPhoneNumber(user.phoneNumber.replace("+91", ""));
    }
  }, [user]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpSent) {
      setSecondsRemaining(120);
      interval = setInterval(() => {
        setSecondsRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
      }, 1000);
      otpInputRefs.current[0]?.focus();
    }
    return () => clearInterval(interval);
  }, [otpSent]);

  if (!isOpen) return null;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const validateForm = () => {
    const errors: any = {};
    if (!name.trim()) errors.name = "Name is required";
    if (!email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "Enter a valid email";
    if (!user && (!phoneNumber.trim() || !/^\d{10}$/.test(phoneNumber)))
      errors.phoneNumber = "Enter a valid 10-digit phone number";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      setSubmitting(true);
      await axios.post("/api/request-otp", {
        phoneNumber: `+91${phoneNumber}`,
        flag,
      });
      setOtpSent(true);
    } catch {
      setOtpError("Failed to send OTP. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpInputChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otpInput];
    newOtp[index] = value;
    setOtpInput(newOtp);
    if (value && index < 5) otpInputRefs.current[index + 1]?.focus();
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setOtpError(null);

    const code = otpInput.join("");
    if (code.length !== 6) {
      setOtpError("Enter the 6-digit OTP");
      return;
    }

    try {
      setSubmitting(true);

      // 1) verify OTP
      await axios.post("/api/verify-otp", {
        phoneNumber: `+91${phoneNumber}`,
        code,
      });

      // 2) submit lead
      await axios.post("/api/contact", {
        name,
        email,
        phoneNumber: `+91${phoneNumber}`,
        flag,
      });

      // 3) stop OTP UI + reset fields
      setOtpSent(false);
      setSecondsRemaining(0);
      setOtpInput(["", "", "", "", "", ""]);
      setOtpError(null);

      // 4) show success UI
      setShowSuccess(true);
      console.log("url", selectedCard?.file);

      // 5) attempt download (wait a brief moment so UI updates)
      await new Promise((r) => setTimeout(r, 200));
      if (selectedCard?.file) {
        await safeDownload(selectedCard.file);
      }

      // 6) notify parent (if they passed a callback)
      try {
        onSubmit?.({ name, email, phoneNumber: `+91${phoneNumber}`, flag });
      } catch (err) {
        console.warn("onSubmit callback threw:", err);
      }

      // 7) close modal after a short delay to let user see success message
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 650);
    } catch (err) {
      console.error("verify+contact error:", err);
      setOtpError("Invalid OTP or submission failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDirectSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setSubmitting(true);

      await axios.post("/api/contact", {
        name,
        email,
        phoneNumber: phoneNumber.startsWith("+91")
          ? phoneNumber
          : `+91${phoneNumber}`,
        flag,
      });

      // success: show UI, call parent, and close
      setShowSuccess(true);

      // call parent
      try {
        onSubmit?.({ name, email, phoneNumber, flag });
      } catch (err) {
        console.warn("onSubmit callback threw:", err);
      }
      await new Promise((r) => setTimeout(r, 200));
      if (selectedCard?.file) {
        await safeDownload(selectedCard.file);
      }
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 650);
    } catch (err) {
      console.error("Direct submit error:", err);
      setOtpError("Failed to submit. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl bg-white"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* LEFT: Phone Preview */}
            <div className="hidden lg:flex items-center justify-center p-6">
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <div className="relative w-64 h-[460px] bg-black rounded-[2.5rem] shadow-xl p-3">
                  <div className="w-full h-full bg-black rounded-[2.2rem] overflow-hidden ring-6 ring-naranga relative">
                    <video
                      src="https://yastudy-public.s3.ap-southeast-2.amazonaws.com/Website/contacus.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 pointer-events-none rounded-[2.2rem]" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Form */}
            <div className="relative p-6 lg:p-8 bg-white">
              {/* Close */}
              <Button
                as="button"
                onClick={onClose}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
              >
                <X className="w-5 h-5 text-gray-700" />
              </Button>

              <h2 className="text-2xl lg:text-3xl font-black text-deepblue mb-2">
                {heading}
              </h2>
              <p className="text-gray-600 text-sm mb-6">
                We’ll get back to you shortly — fast response guaranteed.
              </p>

              {/* LOGGED IN FLOW */}
              {user ? (
                <form onSubmit={handleDirectSubmit} className="space-y-4">
                  <div className="grid gap-3">
                    {[
                      { label: "Name", value: name, set: setName },
                      { label: "Email", value: email, set: setEmail },
                    ].map((f, i) => (
                      <label key={i} className="block">
                        <span className="text-sm font-semibold text-deepblue">
                          {f.label}
                        </span>
                        <input
                          type="text"
                          value={f.value}
                          onChange={(e) => f.set(e.target.value)}
                          className="mt-2 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-deepblue outline-none"
                        />
                      </label>
                    ))}

                    <label className="block">
                      <span className="text-sm font-semibold text-deepblue">
                        Mobile Number
                      </span>
                      <input
                        type="tel"
                        value={phoneNumber}
                        disabled
                        className="mt-2 w-full px-4 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-gray-600"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${
                      submitting
                        ? "bg-deepblue/80 text-white cursor-wait"
                        : "bg-deepblue text-white hover:bg-naranga"
                    }`}
                  >
                    {submitting ? (
                      <>
                        <ClipLoader size={18} color="#fff" />
                        Submitting…
                      </>
                    ) : (
                      "Submit"
                    )}
                  </button>
                </form>
              ) : (
                <>
                  {/* OTP SEND */}
                  {!otpSent ? (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                      {[
                        { label: "Name", value: name, set: setName },
                        { label: "Email", value: email, set: setEmail },
                        {
                          label: "Mobile Number",
                          value: phoneNumber,
                          set: (v: string) =>
                            setPhoneNumber(v.replace(/\D/g, "")),
                        },
                      ].map((f, i) => (
                        <label key={i} className="block">
                          <span className="text-sm font-semibold text-deepblue">
                            {f.label}
                          </span>
                          <input
                            value={f.value}
                            onChange={(e) => f.set(e.target.value)}
                            className="mt-2 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-deepblue outline-none"
                          />
                        </label>
                      ))}

                      <Button
                        type="submit"
                        disabled={submitting}
                        bg="bg-deepblue"
                        textColor="text-white"
                        className="w-full py-3 rounded-xl font-semibold"
                      >
                        {submitting ? (
                          <ClipLoader size={18} color="#fff" />
                        ) : (
                          "Send OTP"
                        )}
                      </Button>
                    </form>
                  ) : (
                    /* OTP VERIFY */
                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                      <p className="text-sm text-center text-deepblue">
                        Enter OTP sent to <b>+91 {phoneNumber}</b>
                      </p>

                      <div className="flex justify-center gap-2">
                        {otpInput.map((d, i) => (
                          <input
                            key={i}
                            //@ts-ignore
                            ref={(el) => (otpInputRefs.current[i] = el)}
                            value={d}
                            maxLength={1}
                            onChange={(e) =>
                              handleOtpInputChange(i, e.target.value)
                            }
                            className="w-10 h-12 border border-gray-300 rounded-lg text-center text-lg font-semibold focus:ring-2 focus:ring-deepblue outline-none"
                          />
                        ))}
                      </div>

                      {otpError && (
                        <p className="text-red-500 text-center text-sm">
                          {otpError}
                        </p>
                      )}

                      <Button
                        type="submit"
                        bg="bg-gradient-to-r from-deepblue to-naranga"
                        textColor="text-white"
                        className="w-full py-3 rounded-xl font-semibold"
                      >
                        Verify OTP
                      </Button>

                      {secondsRemaining > 0 ? (
                        <p className="text-center text-sm font-semibold text-deepblue">
                          Resend OTP in {formatTime(secondsRemaining)}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          className="w-full text-deepblue underline text-sm"
                        >
                          Resend OTP
                        </button>
                      )}
                    </form>
                  )}
                </>
              )}
            </div>
          </div>
        </motion.div>
      </motion.section>
    </AnimatePresence>
  );
}
