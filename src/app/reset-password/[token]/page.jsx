import ResetPasswordClient from "./ResetPasswordClient";

export const metadata = {
  title: "Set a new password",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({ params }) {
  const resolvedParams = await params;

  return <ResetPasswordClient token={resolvedParams.token} />;
}
