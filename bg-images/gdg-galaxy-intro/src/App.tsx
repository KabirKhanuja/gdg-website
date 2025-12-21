import GalaxyLayer from "./components/GalaxyLayer";
import bg from "./assets/blueish.jpg";
import type { JSX } from "react";

export default function App(): JSX.Element {
  return (
    <div style={styles.container}>
      {/* Background */}
      <div
        style={{
          ...styles.background,
          backgroundImage: `url(${bg})`,
        }}
      />

      {/* Galaxy Effect */}
      <GalaxyLayer />

      {/* Center Text */}
      <div style={styles.centerText}>
        <div>
          <span style={styles.bracket}>&lt;</span>
          <span style={styles.text}>GDGoC</span>
          <span style={styles.bracket}>&gt;</span>
        </div>
        <div style={styles.sub}>VIT Pune</div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: "relative",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
  },
  background: {
    position: "absolute",
    inset: 0,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "brightness(0.85)",
    zIndex: 0,
  },
  centerText: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    zIndex: 2,
  },
  text: {
    fontSize: "4rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
  },
  bracket: {
    fontSize: "4rem",
    color: "#fbbc04", // Google yellow
    margin: "0 6px",
  },
  sub: {
    marginTop: "12px",
    fontSize: "1rem",
    opacity: 0.85,
    letterSpacing: "0.25em",
  },
};