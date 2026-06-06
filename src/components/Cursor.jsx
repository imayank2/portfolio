import { useEffect, useRef } from "react";
import "./Cursor.css";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      dotRef.current.style.left = e.clientX - 6 + "px";
      dotRef.current.style.top = e.clientY - 6 + "px";
    };
    window.addEventListener("mousemove", onMove);

    let raf;
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x - 20 + "px";
        ringRef.current.style.top = ring.current.y - 20 + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const grow = () => {
      dotRef.current.style.transform = "scale(2.5)";
      ringRef.current.style.opacity = "0";
    };
    const shrink = () => {
      dotRef.current.style.transform = "scale(1)";
      ringRef.current.style.opacity = "0.5";
    };
    document.querySelectorAll("a, button, .hoverable").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
