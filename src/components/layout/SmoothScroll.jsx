import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { useOverlayScrollbars } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";
import { useEffect } from "react";

export default function SmoothScroll({ children }) {
  const [initialize] = useOverlayScrollbars({
    options: {
      scrollbars: { theme: "os-theme-police", autoHide: "leave" },
    },
  });

  useEffect(() => {
    initialize(document.body);
  }, [initialize]);

  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
      {children}
    </ReactLenis>
  );
}