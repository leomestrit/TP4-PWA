//Se limpian los enlaces rotos o sin destino real en Header.jsx

/* export default function Header() {
  return (
    <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">⚽</span>
          <h1 className="text-xl font-bold tracking-wider">ASCENSO NEUQUINO</h1>
        </div>
        <nav className="mt-3 sm:mt-0 flex space-x-6 text-sm font-medium text-slate-300">
          <a href="#categorias" className="hover:text-green-400 transition">
            Categorías
          </a>
          <a href="#eventos" className="hover:text-green-400 transition">
            Eventos
          </a>
        </nav>
      </div>
    </header>
  );
}

*/

import { Link, usePage } from '@inertiajs/react'; // Importa Link para navegar y usePage para leer auth.user

export default function Header() {
  const { auth } = usePage().props; // Lee el usuario autenticado compartido por Inertia si existe

  return (
    <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">⚽</span>
          <h1 className="text-xl font-bold tracking-wider">ASCENSO NEUQUINO</h1>
        </div>

        <nav className="mt-3 sm:mt-0 flex items-center space-x-6 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-green-400 transition">
            Inicio
          </Link>
          <Link href="/events" className="hover:text-green-400 transition">
            Eventos
          </Link>

          {auth?.user ? (
            <Link href="/dashboard" className="hover:text-green-400 transition">
              Dashboard ({auth.user.name})
            </Link>
          ) : (
            <>
              <Link href="/login" className="hover:text-green-400 transition">
                Iniciar Sesión
              </Link>
              <Link
                href="/register"
                className="bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 rounded-lg transition"
              >
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}