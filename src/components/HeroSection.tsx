import { useEffect, useRef, useState } from "react";

const HeroSection = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [photoVisible, setPhotoVisible] = useState(true);

  const basePath =
    typeof window !== "undefined"
      ? window.location.pathname.endsWith("/")
        ? window.location.pathname
        : `${window.location.pathname}/`
      : "/";
  const resumePath = `${basePath}resume/Maha_Aswin_Resume.pdf`;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    const layers = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-depth]")
    );

    const resetParallax = () => {
      layers.forEach((el) => {
        el.style.transform = "";
      });
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        resetParallax();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    const frame = () => {
      if (!reduceMotion) {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;

        layers.forEach((el) => {
          const depth = parseFloat(el.dataset.depth || "0") * 1000;
          el.style.transform = `translate3d(${-cx * depth}px, ${-cy * depth * 0.6}px, 0)`;
        });
      }

      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={stageRef}
      className="hero-root relative min-h-[100dvh] lg:h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-16 md:pt-20 pb-6 md:pb-0 px-6 md:px-12 lg:px-16 transition-[background-color,color] duration-400"
      style={{
        backgroundColor: "var(--hero-bg)",
        color: "var(--hero-ink)",
      }}
    >
      {/* Subtle studio backlight behind the portrait */}
      <div
        aria-hidden="true"
        className="hero-white-aura pointer-events-none absolute left-1/2 top-[48%] w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] lg:w-[620px] lg:h-[620px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--hero-back-glow) 0%, transparent 70%)",
        }}
      />

      {/* Top Centered Serif Name */}
      <div className="relative z-[4] text-center">
        <p
          className="font-serif uppercase text-xs sm:text-sm md:text-base tracking-[0.42em] font-bold"
          style={{ color: "var(--hero-accent)" }}
        >
          Maha Aswin S B
        </p>
      </div>

      {/* Center Stage: Solid DEVELOPER behind + Portrait */}
      <div className="relative flex-1 flex items-end justify-center min-h-[380px] sm:min-h-[440px]">
        {/* Layer 1 (Behind Photo): Theme-aware DEVELOPER (white in dark, black in light) with matching glow */}
        <div
          data-depth="0.015"
          aria-hidden="true"
          className="hero-white-glow absolute left-1/2 top-[42%] z-[1] font-sans font-black uppercase text-[clamp(48px,12.8vw,200px)] leading-none tracking-[0.04em] whitespace-nowrap pointer-events-none select-none will-change-transform"
          style={{
            translate: "-50% -50%",
            backgroundImage:
              "linear-gradient(180deg, var(--hero-dev-top) 0%, var(--hero-dev-bottom) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter:
              "drop-shadow(0 0 18px var(--hero-dev-glow-near)) drop-shadow(0 0 42px var(--hero-dev-glow-far))",
          }}
        >
          DEVELOPER
        </div>

        {/* Layer 2 (Middle): Centered Cutout Portrait */}
        {photoVisible && (
          <div
            data-depth="0.03"
            className="relative z-[2] h-[420px] sm:h-[520px] md:h-[calc(100dvh-110px)] flex items-end justify-center pointer-events-none will-change-transform"
            style={{
              filter:
                "drop-shadow(0 -6px 24px rgba(255, 255, 255, 0.14)) drop-shadow(0 24px 48px rgba(0, 0, 0, 0.7))",
            }}
          >
            <img
              src="./uploads/profile-red-tie.png"
              alt="Maha Aswin S B"
              className="h-full w-auto max-w-none block object-contain object-bottom"
              onError={() => setPhotoVisible(false)}
            />
          </div>
        )}

        {/* Bottom seamless vignette fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[3]"
          style={{
            background:
              "linear-gradient(to top, var(--hero-bg) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Bottom Editorial Row: Overlaid cleanly at bottom on md+ so portrait reaches full bottom edge */}
      <div className="relative md:absolute md:bottom-7 md:inset-x-12 lg:inset-x-16 z-[4] flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4 md:pt-0">
        {/* Bottom-Left: Existing Text Content + Resume CTA */}
        <div className="max-w-[300px] space-y-3">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--hero-accent)" }}
          >
            Full Stack Developer
          </p>

          <p
            className="text-xs sm:text-[13px] leading-relaxed font-normal"
            style={{ color: "var(--hero-muted)" }}
          >
            Full-stack engineer crafting high-performance AI ecosystems and
            immersive digital experiences with precision and passion.
          </p>

          <div
            className="w-8 h-[1px]"
            style={{ backgroundColor: "var(--hero-accent)" }}
          />

          <div className="pt-1">
            <a
              href={resumePath}
              download="Maha_Aswin_Resume.pdf"
              className="inline-flex items-center justify-center h-10 px-6 rounded-full border text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[3px]"
              style={{
                borderColor: "var(--hero-accent)",
                color: "var(--hero-ink)",
                boxShadow: "0 0 20px var(--hero-glow)",
              }}
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Bottom-Right: Availability */}
        <div className="flex flex-col md:items-end text-left md:text-right md:pr-20">
          <div
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em]"
            style={{ color: "var(--hero-accent)" }}
          >
            <i
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#10d48e] shadow-[0_0_10px_#10d48e] shrink-0"
            />
            <span>Available for projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
