import PasswordRecovery from "./PasswordRecovery";
import { mailMode } from "@/server/email.mjs";

export const dynamic = "force-dynamic";
export const metadata = { title: "Reset your password", robots: { index: false, follow: false } };

export default function ForgotPasswordPage() {
  return <PasswordRecovery mode={mailMode()} />;
}
