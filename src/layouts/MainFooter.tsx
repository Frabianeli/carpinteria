import { Link } from "react-router"

export const MainFooter = () => {

  const links = [
    { nombre: "Inicio", vinculo: "/" },
    { nombre: "Empleados", vinculo: "/empleados" },
    { nombre: "Tienda", vinculo: "/tienda" },
  ]

  return (
    <footer className="bg-[#101b15] text-gray-400 py-12 px-6 border-t border-[#1e3227] text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xl font-black text-white">LUMBERT</span>
          <p className="mt-1">© 2026 Rene Izacupe Coello.</p>
        </div>
        <div className="flex space-x-6">
           {links.map(link => (
              <Link key={link.nombre} to={link.vinculo} className="hover:text-[#d97706]">{link.nombre}</Link>
            ))}
        </div>
      </div>
    </footer>
  )
}
