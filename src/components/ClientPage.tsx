import { useEffect, useRef } from "react";

const VENDOR_SCRIPTS = [
  "/assets/js/vendor/jquery.min.js",
  "/assets/js/vendor/popper.min.js",
  "/assets/js/vendor/bootstrap.min.js",
  "/assets/js/vendor/all.min.js",
  "/assets/js/vendor/gsap.min.js",
  "/assets/js/vendor/ScrollTrigger.min.js",
  "/assets/js/vendor/lenis.min.js",
  "/assets/js/vendor/SplitType.min.js",
  "/assets/js/vendor/shuffle.min.js",
  "/assets/js/vendor/gallery.min.js",
  "/assets/js/vendor/slider.min.js",
  "/assets/js/main.js",
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Failed to load " + src));
    document.body.appendChild(s);
  });
}

export default function ClientPage({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = html;

    let cancelled = false;
    (async () => {
      for (const src of VENDOR_SCRIPTS) {
        if (cancelled) return;
        try {
          await loadScript(src);
        } catch (e) {
          console.error(e);
        }
      }
      // Safety: hide preloader if the script didn't
      setTimeout(() => {
        document.querySelectorAll(".preloader").forEach((el) => {
          (el as HTMLElement).style.display = "none";
        });
        document.body.classList.remove("loading");
      }, 1500);
    })();

    return () => {
      cancelled = true;
    };
  }, [html]);

  return <div ref={ref} suppressHydrationWarning />;
}
