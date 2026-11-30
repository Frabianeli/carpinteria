import { useState, type ChangeEvent, type FormEvent } from "react"

import { Eye, EyeOff, LockKeyhole, Mail, UserRound, CheckCircle2, ArrowLeft, ShieldCheck, KeyRound, Ticket } from 'lucide-react'
import { Field } from "./Field"
import { useNavigate } from "react-router"


const initialForm = { name: '', email: '', password: '', confirmPassword: '', code: '' }

type FormErrors = {
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
    code?: string
}

type Notice = {
    type: 'success' | 'error'
    text: string
}

const URL = "http://localhost:3000/api"

export const Form = () => {
    const [view, setView] = useState('login')
    const [form, setForm] = useState(initialForm)
    const [showPassword, setShowPassword] = useState(false)
    const [remember, setRemember] = useState(true)
    const [notice, setNotice] = useState<Notice | null>(null)
    const [errors, setErrors] = useState<FormErrors>({})

    const update = (key: string) => (event: ChangeEvent<HTMLInputElement>) => {
        setForm((old) => ({ ...old, [key]: event.target.value }))
        setErrors((old) => ({ ...old, [key]: '' }))
        setNotice(null)
    }
    
    const switchView = (next: string) => {
        setView(next)
        setForm(initialForm)
        setErrors({})
        setNotice(null)
        setShowPassword(false)
    }
    
    const navigate = useNavigate();

    const validEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    const handleLogin = async(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const nextErrors: FormErrors = {}
        if (!validEmail(form.email)) nextErrors.email = 'Ingresa un correo electrónico válido.'
        if (!form.password) nextErrors.password = 'Ingresa tu contraseña.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return

        const newUser = {
            email: form.email.trim(), password: form.password,
        }
        console.log({newUser});
        try {
            const result = await fetch(`${URL}/auth/login`, { 
                method: "POST", 
                credentials: 'include',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newUser),
            })
            const data = await  result.json()
            console.log(result);
            console.log(data);

            if (data.status === "success") {
                setNotice({ type: 'success', text: `¡Bienvenido, ${data.user.name}!` })
                localStorage.setItem('user', JSON.stringify(data.user))
                navigate("/")
            } else {
                setNotice({ type: 'error', text: data.message })
            }
        } catch (error) {
            console.log(error);
            setNotice({ type: 'error', text: 'Error, intente nuevamente.' })
        }

        
    }

    const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const nextErrors: FormErrors = {}
        if (form.name.trim().length < 2) nextErrors.name = 'Escribe tu nombre (mínimo 2 caracteres).'
        if (!validEmail(form.email)) nextErrors.email = 'Ingresa un correo electrónico válido.'
        if (form.password.length < 8) nextErrors.password = 'Usa al menos 8 caracteres.'
        if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Las contraseñas no coinciden.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return

        const newUser = {
            name: form.name.trim(), email: form.email.trim(), password: form.password,
        }
        console.log({newUser});
        try {
            const response = await fetch(`${URL}/auth/register`, { 
                method: "POST", body: JSON.stringify(newUser),
                headers: {
                    "Content-Type": "application/json"
                },
            })
            const data = await response.json()
            console.log({response});
            console.log({data});
            if(data.status === "success"){
                localStorage.setItem('nexcoin-demo-user', JSON.stringify(newUser))
                setNotice({ type: 'success', text: 'Cuenta creada exitosamente.' })
                setView('login')
                setForm({ ...initialForm, email: form.email })
                setErrors({})
            } else {
                setNotice({ type: 'error', text: data.message})
            }

        } catch (error) {
            console.log(error);
            setNotice({ type: 'error', text: 'Error intente nuevamente.' })
        }
    }

    const handleReset = async(event: FormEvent) => {
        event.preventDefault()
        const nextErrors: FormErrors = {}
        if (!validEmail(form.email)) nextErrors.email = 'Ingresa el correo asociado a tu cuenta.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return
        try {
            const response = await fetch(`${URL}/auth/forgot-password`, { 
                method: "POST", 
                body: JSON.stringify(form),
                headers: {
                    "Content-Type": "application/json"
                },
            })
            const data = await response.json()
            console.log({response});
            console.log({data});

            if(data.status === "success"){
                setNotice({ type: 'success', text: 'Se envio el código a tu correo.' })
                setForm({ ...initialForm, email: form.email })
                setErrors({})
                setView('reset-code')
            } else {
                setNotice({ type: 'error', text: 'No se encontró ninguna cuenta.' })
            }
        } catch (error) {
            console.log(error);
            setNotice({ type: 'error', text: 'Error intente nuevamente ' })
        }
    }

    const handleCode = async(event: FormEvent ) => {
        event.preventDefault()
        const nextErrors: FormErrors = {}
        if (!form.code.length) nextErrors.code = 'Ingresa el código.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return
        try {
            const response = await fetch(`${URL}/auth/verify-reset-code`, { 
                method: "POST", 
                body: JSON.stringify(form),
                headers: {
                    "Content-Type": "application/json"
                },
            })
            const data = await response.json()
            console.log({response});
            console.log({data});

            if(data.status === "success"){
                setNotice({ type: 'success', text: 'Se envio el código a tu correo.' })
                setForm({ ...initialForm, email: form.email, code: form.code })
                setErrors({})
                setView('reset-password')
            } else {
                setNotice({ type: 'error', text: 'Error código incorrecto.' })
            }
        } catch (error) {
            console.log(error);
            setNotice({ type: 'error', text: 'Error código incorrecto, intente nuevamente.' })
        }
    }

    const handleForgot = async(event: FormEvent) => {
        event.preventDefault()
        const nextErrors: FormErrors = {}
        if (form.password.length < 8) nextErrors.password = 'Usa al menos 8 caracteres.'
        if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Las contraseñas no coinciden.'
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return
        
        const user = {
            code: form.code,
            email: form.email,
            newPassword: form.password
        }
        try {
            const response = await fetch(`${URL}/auth/reset-password`, { 
                method: "POST", 
                body: JSON.stringify(user),
                headers: {
                    "Content-Type": "application/json"
                },
            })
            const data = await response.json()
            console.log({response});
            console.log({data});

            if(data.status === "success"){
                setNotice({ type: 'success', text: 'Se cambio la contraseña correctamente.' })
                setForm({ ...initialForm, email: form.email })
                setErrors({})
                setView('login')
            } else {
                setNotice({ type: 'error', text: 'Error intente nuevamente' })
            }
        } catch (error) {
            console.log(error);
            setNotice({ type: 'error', text: 'Error intente nuevamente ' })
        }
    }

    const title = view === 'login' ? 'Qué bueno verte' : view === 'register' ? 'Crea tu cuenta'  
        : view === 'reset' ? 'Recupera tu acceso' : view === 'reset-code' ? 'Confirma tu cuenta' 
        : "Contraseñaa"

    const subtitle = view === 'login' ? 'Ingresa tus datos para continuar.'
        : view === 'register' ? 'Empieza a gestionar tus finanzas con NexCoin.'
        : view === 'reset' ? 'Te ayudaremos a recuperar tu contraseña.'
        : view === 'reset-code' ? 'Enviamos un código a tu correo electrónico. Ingrésalo para confirmar tu cuenta.' 
        : "Ingrese su nueva contraseña"



    

type ApiOptions = RequestInit & {
  retryOnUnauthorized?: boolean;
};

const resetJwt = async ( path: string, options: ApiOptions = {}): Promise<Response>  =>{
  const { retryOnUnauthorized = true, ...requestOptions } = options;

  const sendRequest = () =>
    fetch(`${URL}${path}`, {
      ...requestOptions,
      credentials: 'include',
    });

  let response = await sendRequest();

  // No renovar si la petición no falló por autenticación.
  if (response.status !== 401 || !retryOnUnauthorized) {
    return response;
  }

  // Solicitar un nuevo access token usando la cookie refreshToken.
  const refreshResponse = await fetch(`${URL}/auth/refresh-token`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!refreshResponse.ok) {
    return response;
  }

  // Repetir la petición original una sola vez.
  response = await sendRequest();

  return response;
}


// Ejemplo para consultar el usuario autenticado

const getCurrentUser  = async() => {
  const response = await resetJwt('/auth/me');

  if (!response.ok) {
    throw new Error('No hay una sesión válida');
  }

  return response.json();
}





  return (
    <section className="relative flex justify-center items-center p-12 overflow-hidden bg-[#101B15]">
        <div className="w-full max-w-96 relative z-10">
            <h2 className="text-white font-black mb-8" >
                LUMBERT
            </h2>

            <div className="mb-6">
                {view === 'reset' && (
                <button className=" border-0 flex items-center gap-2 mb-4 text-gray-400 hover:text-red-400" type="button" onClick={() => switchView('login')}>
                    <ArrowLeft size={15} /> <p className="text-[11px]">Volver al inicio de sesión</p>
                </button>
                )}
                <h2 className="text-white mb-2 font font-black text-2xl">{title}</h2>
                <p className="text-gray-400 text-[12px] ">{subtitle}</p>
            </div>

            {(view === 'login' || view === 'register') && (
                <div className="flex gap-7 border-b border-b-[#2b2a3a] mb-7">
                    <button className={`relative text-[13px] border-0 pb-3 
                        ${view === 'login' ? `text-[#ff4050] font-bold after:content-[""] after:absolute after:h-0.5 after:rounded-xs
                                after:bg-[#ff4050] after:left-0 after:right-0 after:bottom-px` : 'text-gray-400'}`}
                        onClick={() => switchView('login')}>
                            Iniciar sesión
                    </button>
                    <button className={`relative text-[13px] border-0 pb-3 
                        ${view === 'register' ? `text-[#ff4050] font-bold after:content-[""] after:absolute after:h-0.5 after:rounded-xs
                                after:bg-[#ff4050] after:left-0 after:right-0 after:bottom-px` : 'text-gray-400'}`}
                        onClick={() => switchView('register')}>
                            Registrarse
                    </button>
                </div>  
            )}

            {notice && (
                <div className={`notice ${notice.type}`} role="status">
                    {notice.type === 'success' && <CheckCircle2 size={17} />}
                    <span>{notice.text}</span>
                </div>
            )}

            {view === 'login' && (
                <form onSubmit={handleLogin} className="auth-form" noValidate>
                    <Field label="Correo electrónico" icon={Mail} type="email" value={form.email} onChange={update('email')} placeholder="nombre@correo.com" autoComplete="email" error={errors.email} />
                    <Field label="Contraseña" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="Ingresa tu contraseña" autoComplete="current-password" error={errors.password}
                        right={<button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>} />
                    <div className="form-options">
                        <button className="text-link" type="button" onClick={() => switchView('reset')}>¿Olvidaste tu contraseña?</button>
                    </div>
                    <button className="primary-button mt-2" type="submit">Iniciar sesión <span>→</span></button>
                </form>
            )}

            {view === 'register' && (
                <form onSubmit={handleRegister} className="auth-form" noValidate>
                    <Field label="Nombre completo" icon={UserRound} value={form.name} onChange={update('name')} placeholder="Tu nombre" autoComplete="name" error={errors.name} />
                    <Field label="Correo electrónico" icon={Mail} type="email" value={form.email} onChange={update('email')} placeholder="nombre@correo.com" autoComplete="email" error={errors.email} />
                    <Field label="Contraseña" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="Mínimo 8 caracteres" autoComplete="new-password" error={errors.password}
                        right={<button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar u ocultar contraseña">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>} />
                    <Field label="Confirmar contraseña" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} value={form.confirmPassword} onChange={update('confirmPassword')} placeholder="Repite tu contraseña" autoComplete="new-password" error={errors.confirmPassword} 
                        right={<button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar u ocultar contraseña">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>} />
                    <button className="primary-button register-button mt-4" type="submit">Crear cuenta <span>→</span></button>
                </form>
            )}

            {view === 'reset' && (
                <form onSubmit={handleReset} className="auth-form reset-form" noValidate>
                    <Field label="Correo electrónico registrado" icon={Mail} type="email" value={form.email} onChange={update('email')} placeholder="nombre@correo.com" autoComplete="email" error={errors.email} />
                    <button className="primary-button mt-2" type="submit">Continuar <span>→</span></button>
                </form>
            )}
            
            {view === 'reset-code' && (
                <form onSubmit={handleCode} className="auth-form reset-form" noValidate>
                    <Field label="Ingresa el código" icon={Ticket} type="text" value={form.code} onChange={update('code')} placeholder="000000" autoComplete="code" error={errors.code} />
                    <button className="primary-button mt-2" type="submit">Enviar <span>→</span></button>
                </form>
            )}

            {view === 'reset-password' && (
                <form onSubmit={handleForgot} className="auth-form reset-form" noValidate>
                    <Field label="Nueva contraseña" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="Mínimo 8 caracteres" autoComplete="new-password" error={errors.password}
                        right={<button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar u ocultar contraseña">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>} />
                    <Field label="Confirmar nueva contraseña" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} value={form.confirmPassword} onChange={update('confirmPassword')} placeholder="Repite tu contraseña" autoComplete="new-password" error={errors.confirmPassword} 
                        right={<button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar u ocultar contraseña">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>} />
                    <button className="primary-button mt-2" type="submit">Enviar <span>→</span></button>
                </form>
            )}
            
            {view === 'register' && (
                <p className="text-gray-400 text-[9px] mt-7 text-center tracking-widest">
                Al continuar, aceptas nuestros <span className="text-white">Términos</span> y <span className="text-white">Política de privacidad</span>.
            </p>
            )}
        </div>
        <div className="panel-corner" />
    </section>
  )
}
