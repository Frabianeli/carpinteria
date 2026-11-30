import { Link, NavLink, useLocation } from "react-router";

const NAV_ITEMS = [
    { titulo: "Inicio", ruta: "/" },
    { titulo: "Empleados", ruta: "/empleados" },
    { titulo: "Tienda", ruta: "/tienda" },
]

export const Navbar = () => {

  const location = useLocation()
  const headerBg = location.pathname === '/' ?  'bg-[#0f1d15]/40' : 'bg-[#243029]'

  return (
    <header className={`relative z-20 w-full px-6 lg:px-16 py-6 flex items-center justify-between border-b border-white/10 backdrop-blur-xs ${headerBg}`}>

      <Link to="/" className="flex items-center space-x-3 group">
        <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white text-lg">
          🍃
        </div>
        <span className="text-sm font-extrabold tracking-[0.2em] uppercase text-white">
          LUMBERT
        </span>
      </Link>

      <nav className="hidden md:flex items-center space-x-8 text-[11px] font-bold tracking-[0.15em] text-white/90 uppercase">
        {NAV_ITEMS.map(item => (
          <NavLink key={item.titulo} to={item.ruta} end  className={({ isActive }) =>
             isActive ? "text-[#d97706]" : "transition hover:text-[#d97706]"
            }
          >
            {item.titulo}
          </NavLink>
        ))} 
      </nav> 
    </header>
  );
};
