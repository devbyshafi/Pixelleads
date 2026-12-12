import LoginForm from "./LoginForm";

export const metadata = {
  title: "Login — Access Your Pixelleads Dashboard",
  description:
    "Sign in to your Pixelleads account to manage datasets, review purchases, and access your intelligence dashboard.",
  alternates: {
    canonical: "https://pixelleads.store/login",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function LoginPage({ searchParams }) {
  const params = (await searchParams) || {};
  const target = params.callbackUrl;
  const callbackUrl = typeof target === "string" && /^\/(?![\\/])/.test(target) ? target : "/account";
  return <LoginForm callbackUrl={callbackUrl} />;
}
