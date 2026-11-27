import { useEffect, useRef } from "react";

/* Fondo vivo del tema azul: la grabación del Abstract Field de
   Resolume, alentada para que fluya sin distraer. Cubre toda la
   ventana (fixed) — también detrás del header y el pie. */
export default function Field({ reduceMotion }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = 0.72;
    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div className="field" aria-hidden="true">
      {reduceMotion ? (
        <img src="assets/covers/azul-claro.jpg" alt="" />
      ) : (
        <video
          ref={videoRef}
          src="assets/azul-field.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}
