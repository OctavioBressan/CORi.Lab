
import { Link } from "react-router";

import estrellaAzul from "../assets/brand/03_estrella_azul.svg";
import circuloMagenta from "../assets/brand/04_circulo_magenta.svg";
import estrellaRoja from "../assets/brand/08_estrella_roja.svg";

type Props = {
  tipo?: "pagina" | "alfombra";
};

const NotFound = ({ tipo = "pagina" }: Props) => {
  const esAlfombra = tipo === "alfombra";

  return (
    <section className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-20">

      {/* Decoraciones del manual de marca */}
      <img
        src={estrellaAzul}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[12%] hidden w-20 opacity-40 md:block"
      />

      <img
        src={circuloMagenta}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[20%] hidden w-14 opacity-40 md:block"
      />

      <img
        src={estrellaRoja}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[18%] hidden w-16 opacity-40 md:block"
      />

      {/* Contenido */}
      <div className="relative z-10 mx-auto max-w-2xl text-center">

        <p className="text-sm font-semibold uppercase tracking-widest text-brand-magenta">
          {esAlfombra
            ? "Ups, perdimos un diseño..."
            : "Uy, algo se nos escapó..."}
        </p>

        <h1 className="mt-6 text-[clamp(7rem,25vw,14rem)] font-black leading-none tracking-tighter text-brand-blue">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          {esAlfombra
            ? "¡Esta alfombra se nos escapó del bastidor!"
            : "Se nos enredaron los hilos."}
        </h2>

        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink/70">
          {esAlfombra
            ? "Buscamos este diseño por todo el taller, pero no lo encontramos. Quizás cambió de lugar, aunque todavía tenemos muchas alfombras para mostrarte."
            : "La página que estás buscando no existe o cambió de lugar. Pero todavía tenemos muchas ideas para mostrarte."}
        </p>

        {/* Navegación */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Link
            to="/"
            className="inline-flex w-full justify-center rounded-full bg-brand-magenta px-7 py-3 font-semibold text-white transition-all hover:-translate-y-1 hover:shadow-lg sm:w-auto"
          >
            Volver al inicio
          </Link>

          <Link
            to="/catalogo"
            className="inline-flex w-full justify-center rounded-full border-2 border-brand-blue px-7 py-3 font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white sm:w-auto"
          >
            Ver el catálogo
          </Link>

        </div>
      </div>
    </section>
  );
};

export default NotFound;
