"use client";

import AnimatedLogo from "@/components/AnimatedLogo";
import ImageCarousel from "@/components/ImageCarousel";
import TermsModal from "@/components/TermsModal";
import LoginForm from "@/components/LoginForm";
import Preloader from "@/components/Preloader";
import CookieConsentModal from "@/components/CookieConsentModal";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

const carouselImages = [
  { src: "/images/slide-1.jpg", alt: "Slide 1" },
  { src: "/images/slide-2.jpg", alt: "Slide 2" },
  { src: "/images/slide-3.jpg", alt: "Slide 3" },
];

export default function LoginPage() {
  const [showLoader, setShowLoader] = useState(true);
  const [termsOpen, setTermsOpen] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const { login, microsoftLogin, loading } = useAuth();

  useEffect(() => {
    const t = setTimeout(() => setShowLoader(false), 800);
    return () => clearTimeout(t);
  }, []);

  // small delay so the logo fades in when the button renders
  useEffect(() => {
    const id = setTimeout(() => setLogoVisible(true), 120);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="min-h-screen w-full grid grid-cols-1 md:grid-cols-2 relative">
      {showLoader && <Preloader>{null}</Preloader>}

      {/* Cookie consent modal (full-screen overlay when visible) */}
      <CookieConsentModal />

      {/* Left column */}
      <section className="relative bg-left-pane flex flex-col items-center">
        {/* Top center logo */}
        <div className="w-full flex justify-center pt-8 md:pt-12">
          <AnimatedLogo />
        </div>

        {/* Center form */}
        <div className="w-full flex-1 flex items-center justify-center px-6">
          <div className="w-full max-w-[420px]">
            <div className="mb-6">
              <h1 className="text-h2 leading-h2 font-semibold text-text-primary">
                Login
              </h1>
              <p className="text-small leading-small text-text-secondary">
                Enter your credentials to continue
              </p>
            </div>
            <div className="animate-in fade-in duration-300">

              <LoginForm
                onSubmit={async (data: any) => {
                  // adapt depending on LoginForm shape
                  await login(data.email ?? data.username, data.password ?? "");
                }}
              />

              {/* Microsoft login button */}
              <div className="mt-4">
                <button
                  type="button"
                  aria-label="Sign in with Microsoft"
                  className="flex items-center gap-3 w-full justify-center h-10 px-4 rounded-md bg-white text-text-primary hover:bg-gray-100 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-card transition"
                  onClick={() => microsoftLogin()}
                  disabled={loading}
                >
                  {/* Logo to the left of text, scales responsively, fades in */}
                  <Image
                    src="/images/microsoft-logo.png"
                    alt="Microsoft logo"
                    width={24}
                    height={24}
                    className={`inline-block transition-opacity duration-300 ease-out ${
                      logoVisible ? "opacity-100" : "opacity-0"
                    } w-5 h-5 md:w-6 md:h-6`}
                  />
                  <span className="font-medium">Sign in with Microsoft</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom center plant + terms button */}
        <div className="w-full flex flex-col items-center gap-3 pb-6 md:pb-10">
          <Image
            src="/images/plant.png"
            width={96}
            height={96}
            alt="Plant"
            className="opacity-90"
          />
          <button
            className="h-10 px-4 rounded-md bg-white text-text-primary hover:bg-gray-100 border border-[color:theme(colors.border)] shadow-card transition"
            onClick={() => setTermsOpen(true)}
          >
            Terms & Conditions
          </button>
        </div>
      </section>

      {/* Right column */}
      <section className="relative overflow-hidden">
        <ImageCarousel images={carouselImages} />

        {/* Overlay placeholders (optional frosted card) */}
        <div className="absolute left-6 bottom-10 w-[320px] p-3 rounded-md frosted shadow-card">
          <Image
            src="/images/Stryker_Logo.png"
            width={300}
            height={205}
            alt="Plant"
            className="h-16 rounded-md"
          />
        </div>
      </section>

      <TermsModal open={termsOpen} onClose={() => setTermsOpen(false)} />
    </main>
  );
}
