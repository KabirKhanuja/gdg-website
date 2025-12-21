import GalaxyLayer from "./components/GalaxyLayer";
import bg from "./assets/blueish.jpg";
import type { JSX } from "react";

export default function App(): JSX.Element {
  return (
    <div style={styles.container}>
      {/* Background Image */}
      <div
        style={{
          ...styles.background,
          backgroundImage: `url(${bg})`,
        }}
      />

      {/* Galaxy Effect Layer */}
      <GalaxyLayer 
        focal={[0.5, 0.5]}
        rotation={[1.0, 0.0]}
        starSpeed={0.5}
        density={1.2}
        hueShift={200}
        speed={1.0}
        mouseInteraction={true}
        glowIntensity={0.4}
        saturation={0.6}
        mouseRepulsion={true}
        twinkleIntensity={0.4}
        rotationSpeed={0.05}
        repulsionStrength={2}
        transparent={true}
      />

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
    backgroundColor: "#000",
  },
  background: {
    position: "absolute",
    inset: 0,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "brightness(0.6)",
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
    zIndex: 10,
    pointerEvents: "none",
  },
  text: {
    fontSize: "4rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textShadow: "0 0 20px rgba(255,255,255,0.3)",
  },
  bracket: {
    fontSize: "4rem",
    color: "#fbbc04", // Google yellow
    margin: "0 6px",
    textShadow: "0 0 20px rgba(251,188,4,0.5)",
  },
  sub: {
    marginTop: "12px",
    fontSize: "1rem",
    opacity: 0.85,
    letterSpacing: "0.25em",
    textShadow: "0 0 10px rgba(255,255,255,0.2)",
  },
};