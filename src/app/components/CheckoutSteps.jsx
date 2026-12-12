import { FiCheck } from "react-icons/fi";
import styles from "./CheckoutSteps.module.css";

export default function CheckoutSteps({ step, labels = ["Review", "Payment", "Proof"] }) {
  return (
    <ol className={styles.track} aria-label="Checkout progress">
      {labels.map((label, index) => (
        <li key={label} aria-current={index === step ? "step" : undefined} data-done={index < step}>
          <span>{index < step ? <FiCheck aria-label="Complete" /> : index + 1}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}
