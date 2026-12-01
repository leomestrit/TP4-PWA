import { Head, Link, useForm } from '@inertiajs/react'; // Importa Head (título), Link (navegación SPA) y useForm

export default function Login() { // Define el componente de página de inicio de sesión
    // Inicializa estado del formulario, método post, estado de envío y errores de validación de Laravel
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => { // Maneja el envío del formulario
        e.preventDefault(); // Evita la recarga tradicional completa del navegador
        post('/login'); // Envía los datos por POST a la ruta /login mediante Inertia
    };

    return ( // Retorna el JSX de la vista
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-4">
            <Head title="Iniciar sesión - Ascenso Neuquino" /> {/* Define el <title> de la pestaña */}

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
                <h1 className="text-2xl font-bold text-emerald-400 mb-2">
                    Iniciar sesión {/* Título principal del formulario */}
                </h1>
                <p className="text-sm text-slate-400 mb-6">
                    Accedé a tu cuenta para gestionar partidos y eventos. {/* Texto descriptivo */}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4"> {/* Formulario vinculado a handleSubmit */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">
                            Correo electrónico {/* Etiqueta del campo email */}
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email} // Input controlado: lee data.email
                            onChange={(e) => setData('email', e.target.value)} // Actualiza data.email al escribir
                            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                            required
                        />
                        {errors.email && ( // Muestra error de validación del backend si existe para email
                            <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-1">
                            Contraseña {/* Etiqueta del campo contraseña */}
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password} // Input controlado: lee data.password
                            onChange={(e) => setData('password', e.target.value)} // Actualiza data.password al escribir
                            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                            required
                        />
                        {errors.password && ( // Muestra error de validación si existe para password
                            <p className="text-rose-400 text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-sm text-slate-300">
                        <input
                            type="checkbox"
                            checked={data.remember} // Estado booleano del checkbox "recordar sesión"
                            onChange={(e) => setData('remember', e.target.checked)} // Actualiza data.remember
                            className="rounded border-slate-700 bg-slate-800 text-emerald-500"
                        />
                        Recordar sesión
                    </label>

                    <button
                        type="submit"
                        disabled={processing} // Deshabilita el botón mientras se procesa la petición
                        className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 font-semibold text-white transition cursor-pointer"
                    >
                        {processing ? 'Ingresando...' : 'Ingresar'} {/* Cambia texto según processing */}
                    </button>
                </form>

                <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                    <Link href="/" className="hover:text-emerald-400">
                        ← Volver al inicio {/* Enlace público sin recargar página */}
                    </Link>
                    <Link href="/register" className="text-emerald-400 hover:underline">
                        Crear una cuenta {/* Enlace hacia la página de registro */}
                    </Link>
                </div>
            </div>
        </div>
    );
}