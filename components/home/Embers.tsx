import { memo } from "react"
import styles from "./embers.module.css"

// Deterministic positions keep the server and client markup identical.
export default memo(function Embers() {
  return (
    <div aria-hidden className={styles.field}>
      {Array.from({ length: 90 }, (_, i) => (
        <i key={i} style={{
          left: ((i * 61.803) % 100) + "%",
          top: ((i * i * 3.71 + i * 29) % 100) + "%",
          width: 2 + i % 4,
          animationDuration: (7 + i % 9) + "s",
          animationDelay: -(i * 2.37) + "s",
        }} />
      ))}
    </div>
  )
})
