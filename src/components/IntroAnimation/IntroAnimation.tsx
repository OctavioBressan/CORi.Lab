import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import introDesktop from "../../assets/intro/intro-desktop.webp";
import introPortada from "../../assets/intro/intro-portada.webp";

import introTablet from "../../assets/intro/intro-tablet.webp";
import introPortadaTablet from "../../assets/intro/intro-portada-tablet.webp";

import introMobile from "../../assets/intro/intro-mobile.webp";
import introPortadaMobile from "../../assets/intro/intro-portada-mobile.webp";

const DURACION_DESKTOP_MS = 4635;
const DURACION_TABLET_MS = 5332;
const DURACION_MOBILE_MS = 5332;

type Dispositivo = "desktop" | "tablet" | "mobile";

type IntroAnimationProps = {
  onFinalizar: () => void;
};

const IntroAnimation = ({ onFinalizar }: IntroAnimationProps) => {
  const [animacionLista, setAnimacionLista] = useState(false);

  const [dispositivo] = useState<Dispositivo>(() => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      return "mobile";
    }

    if (
      window.matchMedia(
        "(min-width: 768px) and (max-width: 1366px) and (orientation: portrait)"
      ).matches
    ) {
      return "tablet";
    }

    return "desktop";
  });

  const configuraciones = {
    desktop: {
      animacion: introDesktop,
      portada: introPortada,
      duracion: DURACION_DESKTOP_MS,
    },
    tablet: {
      animacion: introTablet,
      portada: introPortadaTablet,
      duracion: DURACION_TABLET_MS,
    },
    mobile: {
      animacion: introMobile,
      portada: introPortadaMobile,
      duracion: DURACION_MOBILE_MS,
    },
  };

  const { animacion, portada, duracion } =
    configuraciones[dispositivo];

  useEffect(() => {
    let activo = true;

    const imagen = new Image();
    imagen.src = animacion;

    imagen
      .decode()
      .then(() => {
        if (activo) {
          setAnimacionLista(true);
        }
      })
      .catch(() => {
        if (activo) {
          onFinalizar();
        }
      });

    return () => {
      activo = false;
    };
  }, [animacion, onFinalizar]);

  useEffect(() => {
    if (!animacionLista) return;

    const timeout = window.setTimeout(() => {
      onFinalizar();
    }, duracion);

    return () => window.clearTimeout(timeout);
  }, [animacionLista, duracion, onFinalizar]);

  return createPortal(
    <div
      role="status"
      aria-label="Preparando CORi.Lab"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      style={{
        backgroundColor: animacionLista
          ? "transparent"
          : "#F3D4B7",
      }}
    >
      {!animacionLista && (
        <img
          src={portada}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full object-cover"
        />
      )}

      {animacionLista && (
        <img
          src={animacion}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full object-cover"
        />
      )}
    </div>,
    document.body
  );
};

export default IntroAnimation;