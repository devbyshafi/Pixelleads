export async function onRequestError(error, request) {
  if(process.env.NEXT_RUNTIME!=="nodejs" || error?.digest?.startsWith("NEXT_"))return;
  const {reportIssue}=await import("./server/monitor.mjs");
  await reportIssue(request.path, String(error?.code||"").startsWith("P1")?"database":"request");
}
