// src/app/signup/page.js — Server wrapper for SEO metadata
import SignupPage from "./SignupClient";

export const metadata = {
  title: "Sign Up — Create Your Pixelleads Account",
  description: "Create a Pixelleads account to track purchases and access dataset downloads.",
  alternates: {
    canonical: "https://pixelleads.store/signup",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function Page({ searchParams }) {
  const target = (await searchParams)?.callbackUrl;
  const callbackUrl = typeof target === "string" && /^\/account(?:\/|$|\?)/.test(target) ? target : "/account";
  return <SignupPage callbackUrl={callbackUrl} />;
}
