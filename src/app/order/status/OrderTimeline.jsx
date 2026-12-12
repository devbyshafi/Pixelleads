import { FiCheck, FiClock, FiX } from "react-icons/fi";

function date(value) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(value) + " UTC";
}

export default function OrderTimeline({ order, state }) {
  const ended = ["cancelled", "rejected", "refunded"].includes(state);
  const steps = [{ title: order.manualPaymentSubmission ? "Proof received" : "Order received", at: order.createdAt }];
  if (order.paidAt || !ended) steps.push({ title: order.paidAt ? "Payment verified" : "Payment review", at: order.paidAt });
  if (order.fulfilledAt || !ended) steps.push({ title: order.fulfilledAt ? "Delivered" : state === "preparing" ? "Preparing delivery" : "Delivery", at: order.fulfilledAt });
  if (ended) steps.push({
    title: { cancelled: "Canceled", refunded: "Refunded", rejected: "Proof rejected" }[state],
    at: state === "rejected" ? order.manualPaymentSubmission?.reviewedAt : null, terminal: true,
  });
  const current = ended ? steps.length - 1 : steps.findIndex((step) => !step.at);
  return (
    <ol className="my-6 grid gap-3 sm:flex sm:gap-0" aria-label="Order timeline">
      {steps.map((step, index) => {
        const Icon = step.terminal ? FiX : step.at ? FiCheck : FiClock;
        const color = step.terminal ? "bg-[color:var(--pl-error)] text-[color:var(--pl-paper)]" :
          step.at ? "bg-[color:var(--pl-button)] text-[color:var(--pl-button-text)]" : "bg-[color:var(--pl-tint)]";
        return (
          <li key={step.title} className="flex min-w-0 flex-1 items-center gap-3 sm:block" aria-current={current === index ? "step" : undefined}>
            <div className="flex items-center">
              <span className={"grid h-8 w-8 shrink-0 place-items-center rounded-full " + color}><Icon aria-hidden="true" /></span>
              {index + 1 < steps.length && <span className="mx-2 hidden h-px flex-1 bg-[color:var(--pl-line)] sm:block" />}
            </div>
            <div className="pr-2 sm:mt-2">
              <span className="block text-sm font-bold">{step.title}</span>
              <span className="block text-xs text-[color:var(--pl-quiet)]">{step.at ? date(step.at) : step.terminal ? "Closed" : index === current ? "In progress" : "Pending"}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
