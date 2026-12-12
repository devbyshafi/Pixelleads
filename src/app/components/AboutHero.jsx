import { FiDatabase, FiGlobe, FiSearch, FiShield, FiSliders, FiTarget } from "react-icons/fi";
import styles from "./AboutHero.module.css";

const dimensions = [
  ["Region", 16, 34, FiGlobe],
  ["Fields", 50, 16, FiSliders],
  ["Audience", 84, 34, FiTarget],
  ["Privacy", 23, 79, FiShield],
  ["Preview", 77, 79, FiSearch],
];

export default function AboutHero() {
  return (
    <div className={styles.map} aria-hidden="true">
      <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
        {dimensions.map(([label, x, y]) => (
          <path key={label} d={`M50 50 L${x} ${y - 3}`} pathLength="1" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <span className={styles.center}><FiDatabase size="46%" /></span>
      {dimensions.map(([label, x, y, Icon]) => (
        <span key={label} className={styles.node} style={{ left: x + "%", top: y + "%" }}>
          <Icon /><span>{label}</span>
        </span>
      ))}
    </div>
  );
}
