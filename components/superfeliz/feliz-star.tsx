import styles from "./superfeliz-hero.module.css";

export function FelizStar() {
  return (
    <svg viewBox="0 0 76 76" aria-hidden="true">
      <defs>
        <linearGradient id="sf-base">
          <stop stopColor="#0000ff" />
          <stop offset="1" stopColor="#00ffff" />
        </linearGradient>
      </defs>
      {/* Outer contour of /macosdock/superfeliz.svg. The animated face replaces the cutout. */}
      <path
        transform="translate(.69 0) scale(.12272)"
        fill="url(#sf-base)"
        d="M525.2,318.1l79-23.2-80.6-17.2c-66-13.9-103.3-84.3-77.8-146.8l31.1-76.3-63.6,52.4c-52.2,42.9-130.4,28.1-163.4-30.8L209.7,4.4l1.2,82.4c1,67.4-59.2,119.4-125.9,108.6L3.8,182l65.3,50.4c53.4,41.2,56.5,120.8,6.4,166.1l-61.1,55.2,80-19.5c65.6-16,129.7,31.1,133.8,98.5l5.1,82.2,34.6-74.8c28.3-61.3,105.2-82,160.5-43.2l67.4,47.3-36.9-73.7c-30.2-60.4,1.6-133.4,66.3-152.5Z"
      />
      <g className={styles.gaze} fill="white">
        <g className={styles.openEyes}>
          <g className={styles.blink}>
            <ellipse cx="30" cy="36" rx="3.4" ry="5" />
            <ellipse cx="46" cy="36" rx="3.4" ry="5" />
          </g>
        </g>
        <path
          className={styles.joy}
          d="M26 37Q30 31 34 37M42 37Q46 31 50 37"
          stroke="white"
          strokeWidth="4.3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
