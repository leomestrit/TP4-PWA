import { Head, Link, useForm } from '@inertiajs/react'; // Importa utilidades de Inertia para React

export default function Register() { // Define el componente de página de registro
    // Inicializa campos del formulario y helpers de Inertia (incluyendo password_confirmation para "confirmed")
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => { // Envía el formulario de registro
        e.preventDefault(); // Evita recarga completa de la página
        post('/register'); // Envía los datos por POST a RegisterController@store
    };

    return ( // Retorna la interfaz de registro
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-4">
            <Head title="Registro - Ascenso Neuquino" /> {/* Título de la pestaña del navegador */}

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
                <h1 className="text-2xl font-bold text-emerald-400 mb-2">
                    Crear cuenta {/* Encabezado de registro */}
                </h1>
                <p className="text-sm text-slate-400 mb-6">
                    Registrate para publicar y administrar eventos en la plataforma. {/* Descripción */}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4"> {/* Formulario de registro */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-1">
                            Nombre completo {/* Etiqueta del nombre */}
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={data.name} // Valor vinculado a data.name
                            onChange={(e) => setData('name', e.target.value)} // Guarda lo que escribe el usuario
                            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                            required
                        />
                        {errors.name && ( // Muestra error de validación de name si Laravel lo devuelve
                            <p className="text-rose-400 text-xs mt-1">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">
                            Correo electrónico {/* Etiqueta del correo */}
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email} // Valor vinculado a data.email
                            onChange={(e) => setData('email', e.target.value)} // Actualiza data.email
                            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                            required
                        />
                        {errors.email && ( // Muestra error si el email ya existe o no es válido
                            <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-1">
                            Contraseña {/* Etiqueta de contraseña */}
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password} // Valor vinculado a data.password
                            onChange={(e) => setData('password', e.target.value)} // Actualiza data.password
                            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                            required
                        />
                        {errors.password && ( // Muestra error si es corta o no coincide con confirmación
                            <p className="text-rose-400 text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password_confirmation" className="block text-sm font-medium mb-1">
                            Confirmar contraseña {/* Etiqueta de confirmación de contraseña */}
                        </label>
                        <input
                            id="password_confirmation"
                            type="password"
                            value={data.password_confirmation} // Valor vinculado a password_confirmation
                            onChange={(e) => setData('password_confirmation', e.target.value)} // Actualiza confirmación
                            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing} // Bloquea envíos duplicados mientras se envía
                        className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 font-semibold text-white transition cursor-pointer"
                    >
                        {processing ? 'Registrando...' : 'Registrarse'} {/* Texto dinámico del botón */}
                    </button>
                </form>

                <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                    <Link href="/" className="hover:text-emerald-400">
                        ← Volver al inicio {/* Vuelve a la portada pública */}
                    </Link>
                    <Link href="/login" className="text-emerald-400 hover:underline">
                        Ya tengo cuenta {/* Ir al formulario de login */}
                    </Link>
                </div>
            </div>
        </div>
    );
}