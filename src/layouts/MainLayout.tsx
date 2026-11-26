
import { useEffect } from "react";
import {
  useLocation,
  useNavigationType,
  useOutlet,
} from "react-router";
import { motion, useReducedMotion } from "motion/react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  const { pathname } = useLocation();
  const tipoNavegacion = useNavigationType();
  const reducirMovimiento = useReducedMotion();

  const contenido = useOutlet();

  // Controlamos el scroll al navegar
  useEffect(() => {
    if (tipoNavegacion !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, tipoNavegacion]);

  return (
    <>
      <Navbar />

      <main className="pt-6">
        <motion.div
          key={pathname}
          initial={
            reducirMovimiento
              ? false
              : {
                  opacity: 0,
                  y: 12,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducirMovimiento ? 0 : 0.3,
            ease: "easeOut",
          }}
        >
          {contenido}
        </motion.div>
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;
