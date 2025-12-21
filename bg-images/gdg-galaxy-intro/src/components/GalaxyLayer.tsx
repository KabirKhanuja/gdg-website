import { useEffect, useRef, type JSX } from "react";
import { Renderer, Camera, Transform, Geometry, Program, Mesh } from "ogl";

interface GalaxyProps {
  focal?: [number, number];
  rotation?: [number, number];
  starSpeed?: number;
  density?: number;
  hueShift?: number;
  speed?: number;
  mouseInteraction?: boolean;
  glowIntensity?: number;
  saturation?: number;
  mouseRepulsion?: boolean;
  twinkleIntensity?: number;
  rotationSpeed?: number;
  repulsionStrength?: number;
  transparent?: boolean;
}

export default function GalaxyLayer({
  focal = [0.5, 0.5],
  rotation = [1.0, 0.0],
  starSpeed = 0.5,
  density = 1,
  hueShift = 140,
  speed = 1.0,
  mouseInteraction = true,
  glowIntensity = 0.3,
  saturation = 0.0,
  mouseRepulsion = true,
  twinkleIntensity = 0.3,
  rotationSpeed = 0.1,
  repulsionStrength = 2,
  transparent = true,
}: GalaxyProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (!containerRef.current) return;

    const renderer = new Renderer({ 
      alpha: transparent,
      antialias: true 
    });
    const gl = renderer.gl;
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    containerRef.current.appendChild(gl.canvas);

    const camera = new Camera(gl);
    camera.position.z = 1;

    const scene = new Transform();

    // Create fullscreen quad
    const geometry = new Geometry(gl, {
      position: {
        size: 2,
        data: new Float32Array([
          -1, -1,
           3, -1,
          -1,  3,
        ]),
      },
    });

    let time = 0;

    const program = new Program(gl, {
      vertex: `
        attribute vec2 position;
        varying vec2 vUv;
        void main() {
          vUv = position * 0.5 + 0.5;
          gl_Position = vec4(position, 0.0, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform vec2 uFocal;
        uniform vec2 uRotation;
        uniform float uStarSpeed;
        uniform float uDensity;
        uniform float uHueShift;
        uniform float uSpeed;
        uniform float uGlowIntensity;
        uniform float uSaturation;
        uniform float uTwinkleIntensity;
        uniform float uRotationSpeed;
        uniform float uRepulsionStrength;
        uniform bool uMouseRepulsion;
        
        varying vec2 vUv;
        
        // Noise functions
        float hash(float n) { return fract(sin(n) * 43758.5453123); }
        
        float noise(vec2 x) {
          vec2 p = floor(x);
          vec2 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          float n = p.x + p.y * 57.0;
          return mix(
            mix(hash(n + 0.0), hash(n + 1.0), f.x),
            mix(hash(n + 57.0), hash(n + 58.0), f.x),
            f.y
          );
        }
        
        vec3 hsv2rgb(vec3 c) {
          vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
          vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
          return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
        }
        
        void main() {
          vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.y, uResolution.x);
          
          // Apply focal point offset
          uv -= (uFocal - 0.5) * 2.0;
          
          // Mouse repulsion
          if (uMouseRepulsion) {
            vec2 mousePos = (uMouse - 0.5) * 2.0;
            float dist = length(uv - mousePos);
            float repulsion = uRepulsionStrength / (dist * dist + 1.0);
            uv += normalize(uv - mousePos) * repulsion * 0.1;
          }
          
          // Rotation
          float angle = uTime * uRotationSpeed + uRotation.x * 3.14159;
          mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
          uv = rot * uv;
          
          // Polar coordinates for spiral
          float r = length(uv);
          float a = atan(uv.y, uv.x);
          
          // Create spiral galaxy arms
          float spiral = sin(a * 3.0 - r * 5.0 + uTime * uSpeed * 0.5) * 0.5 + 0.5;
          float arms = sin(a * 4.0 - log(r + 0.1) * 2.0) * 0.5 + 0.5;
          
          // Star field
          vec2 starUv = uv * 10.0 * uDensity + uTime * uStarSpeed * 0.1;
          float stars = 0.0;
          
          for (float i = 0.0; i < 3.0; i++) {
            vec2 offset = vec2(i * 123.456, i * 789.012);
            float n = noise(starUv + offset);
            float twinkle = sin(uTime * (2.0 + i) + n * 10.0) * 0.5 + 0.5;
            stars += pow(n, 20.0 - i * 5.0) * (1.0 + twinkle * uTwinkleIntensity);
          }
          
          // Galaxy core glow
          float core = exp(-r * 3.0) * uGlowIntensity;
          
          // Combine effects
          float brightness = spiral * arms * 0.3 + stars * 0.7 + core;
          brightness *= smoothstep(2.0, 0.0, r); // Fade at edges
          
          // Color with hue shift
          float hue = (a / 6.28318 + uHueShift / 360.0 + r * 0.2);
          vec3 color = hsv2rgb(vec3(hue, uSaturation, brightness));
          
          // Add white core
          color = mix(color, vec3(1.0), core * 0.5);
          
          gl_FragColor = vec4(color, brightness);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [window.innerWidth, window.innerHeight] },
        uMouse: { value: [mouseRef.current.x, mouseRef.current.y] },
        uFocal: { value: focal },
        uRotation: { value: rotation },
        uStarSpeed: { value: starSpeed },
        uDensity: { value: density },
        uHueShift: { value: hueShift },
        uSpeed: { value: speed },
        uGlowIntensity: { value: glowIntensity },
        uSaturation: { value: saturation },
        uTwinkleIntensity: { value: twinkleIntensity },
        uRotationSpeed: { value: rotationSpeed },
        uRepulsionStrength: { value: repulsionStrength },
        uMouseRepulsion: { value: mouseRepulsion },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new Mesh(gl, { geometry, program });
    mesh.setParent(scene);

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.perspective({ aspect: width / height });
      program.uniforms.uResolution.value = [width, height];
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (mouseInteraction) {
        mouseRef.current = {
          x: e.clientX / window.innerWidth,
          y: 1.0 - e.clientY / window.innerHeight,
        };
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      time += 0.016 * speed;
      program.uniforms.uTime.value = time;
      program.uniforms.uMouse.value = [mouseRef.current.x, mouseRef.current.y];
      
      renderer.render({ scene, camera });
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      gl.canvas.remove();
    };
  }, [focal, rotation, starSpeed, density, hueShift, speed, mouseInteraction, glowIntensity, saturation, mouseRepulsion, twinkleIntensity, rotationSpeed, repulsionStrength, transparent]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: mouseInteraction ? "auto" : "none",
        zIndex: 0,
        width: '100%',
        height: '100%',
      }}
    />
  );
}