
import texturaTejida from "../assets/textura-navbar.webp";

type Props = {
  cantidad?: number;
};

const fondos = [
  "bg-brand-cyan/20",
  "bg-brand-magenta/20",
  "bg-brand-blue/20",
  "bg-brand-red/20",
];

const SkeletonAlfombras = ({ cantidad = 6 }: Props) => {
  return (
    <div
      role="status"
      aria-label="Cargando alfombras"
      className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: cantidad }, (_, index) => (
        <div key={index} aria-hidden="true">
          {/* Imagen provisional */}
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            {/* Textura tejida */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{
                backgroundImage: `url(${texturaTejida})`,
              }}
            />

            {/* Color animado */}
            <div
              className={`absolute inset-0 motion-safe:animate-pulse ${
                fondos[index % fondos.length]
              }`}
            />
          </div>

          {/* Título provisional */}
          <div className="mt-4 h-6 w-3/5 rounded-full bg-brand-blue/10 motion-safe:animate-pulse" />

          {/* Descripción provisional */}
          <div className="mt-3 h-3 w-full rounded-full bg-brand-blue/10 motion-safe:animate-pulse" />

          <div className="mt-2 h-3 w-2/3 rounded-full bg-brand-blue/10 motion-safe:animate-pulse" />
        </div>
      ))}
    </div>
  );
};

export default SkeletonAlfombras;
