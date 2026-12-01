import { Head, Link, useForm, usePage } from '@inertiajs/react'; // Importa Head (título), Link (navegación SPA), useForm (envío de formularios) y usePage (props de Inertia)

export default function Dashboard() { // Define y exporta el componente de la página privada Dashboard
    const { auth } = usePage().props; // Extrae el objeto auth desde las props compartidas por Laravel/Inertia
    const { post, processing } = useForm(); // Inicializa el helper post y el estado processing para el cierre de sesión

    const handleLogout = (e) => { // Función que se ejecuta al enviar el formulario de logout
        e.preventDefault(); // Evita la recarga tradicional completa del navegador
        post('/logout'); // Envía una petición POST a /logout para cerrar la sesión en Laravel
    };

    return ( // Retorna el JSX que renderiza la vista del dashboard
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8"> {/* Contenedor principal a pantalla completa con fondo oscuro */}
            <Head title="Dashboard - Ascenso Neuquino" /> {/* Define el título de la pestaña del navegador */}

            <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between"> {/* Tarjeta centrada con encabezado y acciones */}
                <div> {/* Bloque izquierdo con título y datos del usuario */}
                    <h1 className="text-2xl font-bold text-emerald-400">Panel privado</h1> {/* Título principal del panel privado */}
                    <p className="text-sm text-slate-400 mt-1"> {/* Párrafo que informa quién tiene la sesión iniciada */}
                        Sesión iniciada como:{' '} {/* Texto fijo seguido de un espacio */}
                        <span className="text-white">{auth?.user?.name}</span>{' '} {/* Muestra el nombre del usuario autenticado en blanco */}
                        ({auth?.user?.email}) {/* Muestra el correo electrónico del usuario entre paréntesis */}
                    </p>
                </div>

                <div className="flex items-center gap-3"> {/* Contenedor de botones de navegación y cierre de sesión */}
                    <Link
                        href="/" // Navega hacia la ruta principal / usando Inertia sin recargar toda la página
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm" // Estilos del botón secundario
                    >
                        Ver eventos {/* Texto del botón para volver al listado de eventos */}
                    </Link>

                    <form onSubmit={handleLogout}> {/* Formulario que dispara handleLogout al enviarse */}
                        <button
                            type="submit" // Envía el formulario al hacer clic
                            disabled={processing} // Deshabilita el botón mientras se procesa el cierre de sesión
                            className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-sm font-medium cursor-pointer" // Estilos del botón de cerrar sesión
                        >
                            Cerrar sesión {/* Texto del botón para cerrar sesión */}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}