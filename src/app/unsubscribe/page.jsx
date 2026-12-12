import Link from "next/link";
import { redirect } from "next/navigation";
import { subscriberEmail } from "@/server/mail-links.mjs";
import prisma from "@/server/prisma.mjs";

export const metadata = { title: "Newsletter preferences", robots: { index: false, follow: false }, referrer: "no-referrer" };

async function stopUpdates(formData) {
  "use server";
  const email = subscriberEmail(formData.get("token"));
  if (!email) redirect("/unsubscribe");
  await prisma.newsletterSignup.updateMany({ where: { email, unsubscribedAt: null }, data: { unsubscribedAt: new Date() } });
  redirect("/unsubscribe?done=1");
}

export default async function UnsubscribePage({ searchParams }) {
  const { token, done } = await searchParams;
  const email = subscriberEmail(token);
  return (
    <div className="pl-page max-w-2xl">
      <section className="pl-panel space-y-5">
        <h1>Newsletter preferences</h1>
        {done === "1" ? <p role="status">You’re unsubscribed from catalog emails. You’ll still receive essential order updates.</p> :
          email ? (
            <form action={stopUpdates} className="space-y-5">
              <input type="hidden" name="token" value={token} />
              <p>Stop receiving Pixelleads catalog updates? This won’t affect your orders.</p>
              <button type="submit" className="btn btn-primary">Unsubscribe</button>
            </form>
          ) : <p>Open the unsubscribe link in your email or <Link className="pl-link" href="/contact">contact support</Link>.</p>}
        <Link className="pl-link inline-flex min-h-11 items-center" href="/">Back to Pixelleads</Link>
      </section>
    </div>
  );
}
