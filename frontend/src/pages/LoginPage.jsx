// Pantalla de inicio de sesión y registro con el logo oficial de PcDigital e iconos de apoyo.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LOGO_PCDIGITAL } from '../context/NotificacionesContext';

export default function LoginPage() {
  const { iniciarSesion, registrar } = useAuth();
  const navigate = useNavigate();

  const [modoRegistro, setModoRegistro] = useState(false);
  //raulhh
  // Estado para mostrar u ocultar la contraseña escrita en el login; ayuda a verificar el acceso.
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [departamento, setDepartamento] = useState('');
  // Muestra una sola vez el motivo del cierre automático de sesión (401), si lo hubo.
  const [error, setError] = useState(() => {
    const aviso = sessionStorage.getItem('pcd_aviso_sesion');
    if (aviso) sessionStorage.removeItem('pcd_aviso_sesion');
    return aviso || '';
  });
  const [cargando, setCargando] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');

    if (!correo.trim() || !password.trim()) {
      setError('Debes ingresar tu correo y contraseña.');
      return;
    }

    if (modoRegistro && (!nombre.trim() || !apellidos.trim() || !departamento.trim())) {
      setError('Completa nombre, apellidos y departamento para registrarte.');
      return;
    }

    try {
      setCargando(true);
      if (modoRegistro) {
        await registrar({ nombre, apellidos, correo, password, departamento });
      } else {
        await iniciarSesion(correo, password);
      }
      navigate('/tickets');
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor">
      <div className="panel login-caja">
        <div className="login-logo-wrap">
          <img src={LOGO_PCDIGITAL} alt="Logo PcDigital" className="logo-pcdigital-login" />
          <span className="badge badge-azul">HelpDesk &amp; Asset Control</span>
        </div>

        <h2>{modoRegistro ? 'Registro de Solicitante' : 'Iniciar sesión'}</h2>
        <p className="texto-suave">
          {modoRegistro
            ? 'Crea tu cuenta para reportar incidencias de tus equipos asignados.'
            : 'Inicia sesión con tu cuenta corporativa para acceder al sistema.'}
        </p>

        {error && <div className="alerta-error">{error}</div>}

        <form onSubmit={manejarEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {modoRegistro && (
            <>
              <div className="campo">
                <label htmlFor="nombre">Nombre</label>
                <input
                  id="nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Ana"
                />
              </div>
              <div className="campo">
                <label htmlFor="apellidos">Apellidos</label>
                <input
                  id="apellidos"
                  value={apellidos}
                  onChange={(e) => setApellidos(e.target.value)}
                  placeholder="Ej. Gómez Ruiz"
                />
              </div>
              <div className="campo">
                <label htmlFor="departamento">Departamento</label>
                <input
                  id="departamento"
                  value={departamento}
                  onChange={(e) => setDepartamento(e.target.value)}
                  placeholder="Ej. Ventas"
                />
              </div>
            </>
          )}

          <div className="campo">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="usuario@pcdigital.com.mx"
            />
          </div>

          <div className="campo">
            <label htmlFor="password">Contraseña</label>
            <div className="password-wrap">
            <input
              id="password"
              type={mostrarPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
            />
            <button
              type="button"
              className="btn-ver-password"
              onClick={() => setMostrarPassword((prev) => !prev)}
              aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              title={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            >
              {mostrarPassword ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          </div>

          <button type="submit" className="btn-primario" disabled={cargando}>
            <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i>{' '}
            {cargando ? 'Procesando...' : modoRegistro ? 'Crear cuenta' : 'Entrar'}
          </button>
        </form>

        <div style={{ marginTop: '14px', textAlign: 'center' }}>
          <button
            type="button"
            className="btn-secundario btn-chico"
            onClick={() => {
              setModoRegistro(!modoRegistro);
              setError('');
            }}
          >
            {modoRegistro ? 'Ya tengo cuenta, iniciar sesión' : 'Crear cuenta de Solicitante'}
          </button>
        </div>
      </div>
    </div>
  );
}
