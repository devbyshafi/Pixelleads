import InviteAcceptClient from "./InviteAcceptClient";

export default async function InvitePage({ params }) {
  const resolvedParams = await params;

  return <InviteAcceptClient token={resolvedParams.token} />;
}
