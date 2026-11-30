import { Link } from "react-router";

export const Pagina404 = () => {

  const links = [
      { nombre: "Volver al Inicio", vinculo: "/" },
      { nombre: "Explorar Nuestra Tienda", vinculo: "/tienda" },
      { nombre: "Eplorar Empleados", vinculo: "/empleados" },
  ]

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#FAF9F5] flex items-center justify-center px-6 py-16">
      <div className="max-w-xl w-full text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#A47E3B] uppercase mb-3">
          ERROR DE NAVEGACIÓN
        </p>
        <h1 className="text-8xl sm:text-9xl font-bold text-[#1C2721] tracking-tight mb-2">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1C2721] uppercase tracking-wide mb-4">
          PÁGINA NO ENCONTRADA
        </h2>
        <p className="text-[#6B726E] text-base leading-relaxed mb-8 max-w-md mx-auto">
          Lo sentimos, la ruta que buscas no existe en nuestra web.
        </p>
        <div className="bg-[#EFECE6] rounded-2xl p-6 mb-8 max-w-md mx-auto text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1C2721] mb-3">
            ¿A dónde te gustaría ir?
          </p>
          <ul className="space-y-2 text-sm">
            {
              links.map((link, index) => (
                <li>
                  <Link
                    key={index} to={link.vinculo}
                    className={`flex items-center gap-2 ${index === 0 ? 'text-[#A47E3B] font-medium hover:underline' 
                      : 'text-[#1C2721] hover:text-[#A47E3B] transition-colors'} `}
                  >
                    <span>›</span> {link.nombre}
                  </Link>
                </li>
              ))
            }
          </ul>
        </div>
        <Link
          to="/tienda"
          className="inline-block bg-[#1C2721] text-white text-xs font-semibold tracking-[0.15em] uppercase px-8 py-4 rounded-xl hover:bg-[#2A3A31] transition-colors"
        >
          Ir a la tienda
        </Link>
      </div>
    </main>
  );
}