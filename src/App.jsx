/*import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App*/

//CAPÍTULO1: Fundamentos de Formularios

/*function FormularioBasico() {
  function manejarEnvio(evento) {
    evento.preventDefault ();
    alert("Formulario enviado");
  }

  return (
    <form onSubmit={manejarEnvio}>
      <label htmlFor="correo">Correo</label>
      <input id="correo" name="correo" type="email" />
      <button type="submit">Enviar</button>
    </form>
  );
}*/

/*
//EJERCICIO: Construir un formulario con:nombre, correo y ciudad
function FormularioBasico1 () {
  function manejarCambio(evento) {
    console.log(evento.target.name, evento.target.value);
  }

  function manejarEnvio(evento) {
    evento.preventDefault();
    alert("Formulario enviado");
  }

  return (
    <form onSubmit={manejarEnvio}>
      <label htmlFor="nombre">Nombre</label>
      <input id="nombre" name="nombre" type="text" onChange={manejarCambio} />

      <label htmlFor="correo">Correo</label>
      <input id="correo" name="correo" type="email" onChange={manejarCambio} />

      <label htmlFor="ciudad">Ciudad</label>
      <input id="ciudad" name="ciudad" type="text" onChange={manejarCambio} />

      <button type="submit">Enviar</button>
    </form>
  );
}*/

//CAPÍTULO2: Captura de datos personales con useState
/*import { useState } from "react";

function Contador() {
  const [cantidad, setCantidad] = useState(0);

  return (
    <section>
      <p>Veces: {cantidad}</p>
      <button onClick={() => setCantidad(cantidad + 1)}>
        Incrementar
      </button>
    </section>
  );
}*/

/*import { useState } from "react";

const estadoInicial = {
  nombres: "",
  apellidos: "",
  tipoDocumento: "CC",
  numeroDocumento: "",
  fechaNacimiento: "",
  correo: "",
  telefono: "",
  ciudad: "",
  ocupacion: "",
  nivelEstudios: "",
};

function ResumenPersona({ persona }) {
  return (
    <section>
      <h2>Resumen de persona</h2>
      <p>Nombre: {persona.nombres} {persona.apellidos}</p>
      <p>Documento: {persona.tipoDocumento} {persona.numeroDocumento}</p>
      <p>Fecha de nacimiento: {persona.fechaNacimiento}</p>
      <p>Correo: {persona.correo}</p>
      <p>Teléfono: {persona.telefono}</p>
      <p>Ciudad: {persona.ciudad}</p>
      <p>Ocupación: {persona.ocupacion}</p>
      <p>Nivel de estudios: {persona.nivelEstudios}</p>
    </section>
  );
}

function FormularioPersona() {
  const [persona, setPersona] = useState(estadoInicial);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setPersona((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();
    console.log("Datos capturados:", persona);
    alert("Información capturada");
  }

  function limpiarFormulario() {
    setPersona(estadoInicial);
  }

  return (
    <main>
      <form onSubmit={manejarEnvio}>
        <h2>Datos básicos de la persona</h2>

        <label htmlFor="nombres">Nombres</label>
        <input
          id="nombres"
          name="nombres"
          value={persona.nombres}
          onChange={manejarCambio}
          required
        />

        <label htmlFor="apellidos">Apellidos</label>
        <input
          id="apellidos"
          name="apellidos"
          value={persona.apellidos}
          onChange={manejarCambio}
          required
        />

        <label htmlFor="tipoDocumento">Tipo de documento</label>
        <select
          id="tipoDocumento"
          name="tipoDocumento"
          value={persona.tipoDocumento}
          onChange={manejarCambio}
        >
          <option value="CC">Cédula de ciudadanía</option>
          <option value="CE">Cédula de extranjería</option>
          <option value="TI">Tarjeta de identidad</option>
          <option value="PAS">Pasaporte</option>
        </select>

        <label htmlFor="numeroDocumento">Número de documento</label>
        <input
          id="numeroDocumento"
          name="numeroDocumento"
          value={persona.numeroDocumento}
          onChange={manejarCambio}
          required
        />

        <label htmlFor="fechaNacimiento">Fecha de nacimiento</label>
        <input
          id="fechaNacimiento"
          name="fechaNacimiento"
          type="date"
          value={persona.fechaNacimiento}
          onChange={manejarCambio}
        />

        <label htmlFor="correo">Correo electrónico</label>
        <input
          id="correo"
          name="correo"
          type="email"
          value={persona.correo}
          onChange={manejarCambio}
          required
        />

        <label htmlFor="telefono">Teléfono</label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          value={persona.telefono}
          onChange={manejarCambio}
        />

        <label htmlFor="ciudad">Ciudad</label>
        <input
          id="ciudad"
          name="ciudad"
          value={persona.ciudad}
          onChange={manejarCambio}
        />

        <label htmlFor="ocupacion">Ocupación</label>
        <input
          id="ocupacion"
          name="ocupacion"
          value={persona.ocupacion}
          onChange={manejarCambio}
        />

        <label htmlFor="nivelEstudios">Nivel de estudios</label>
        <select
          id="nivelEstudios"
          name="nivelEstudios"
          value={persona.nivelEstudios}
          onChange={manejarCambio}
        >
          <option value="">Selecciona una opción</option>
          <option value="Bachiller">Bachiller</option>
          <option value="Técnico">Técnico</option>
          <option value="Tecnólogo">Tecnólogo</option>
          <option value="Profesional">Profesional</option>
          <option value="Posgrado">Posgrado</option>
        </select>

        <button type="submit">Guardar información</button>
        <button type="button" onClick={limpiarFormulario}>
          Limpiar
        </button>
      </form>

      <ResumenPersona persona={persona} />
    </main>
  );
}
export default FormularioPersona*/

//CAPÍTULO3: Recoger los datos y pasarlos por props a un componente hijo
import { useState } from "react";
import FormularioPersona from "./components/FormularioPersona";
import ResumenPersona from "./components/ResumenPersona";

const estadoInicial = {
  nombres: "",
  correo: "",
};

export default function App() {
  const [persona, setPersona] = useState(estadoInicial);
  const [mostrarResumen, setMostrarResumen] = useState(false);

  function limpiarFormulario() {
    console.log("Ejecutando limpiarFormulario desde el padre");
    setPersona(estadoInicial);
    setMostrarResumen(false);
  }

  return (
    <main>
      <FormularioPersona
        persona={persona}
        onPersonaChange={setPersona}
        onGuardar={() => setMostrarResumen(true)}
        onLimpiar={limpiarFormulario}
      />

      {mostrarResumen && <ResumenPersona datos={persona} />}
    </main>
  );
}

//CAPÍTULO4: Validación de datos y experiencia de usuario
/*import { useState } from "react";

function validarPersona(persona) {
  const errores = {};

  if (!persona.nombres.trim()) {
    errores.nombres = "Escribe tus nombres.";
  }

  if (!persona.correo.trim()) {
    errores.correo = "El correo es obligatorio.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(persona.correo)) {
    errores.correo = "Escribe un correo válido.";
  }

  if (!persona.numeroDocumento.trim()) {
    errores.numeroDocumento = "El documento es obligatorio.";
  }

  return errores;
}

export default function FormularioValidado() {
  const [persona, setPersona] = useState({
    nombres: "",
    correo: "",
    numeroDocumento: "",
  });

  const [errores, setErrores] = useState({});

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setPersona((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();
    const nuevosErrores = validarPersona(persona);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      console.log("Listo para procesar:", persona);
      alert("Formulario válido y enviado");
    }
  }

  return (
    <form onSubmit={manejarEnvio} noValidate>
      <h2>Capítulo 4: Validación de datos</h2>

      <div>
        <label htmlFor="nombres">Nombres</label>
        <input
          id="nombres"
          name="nombres"
          value={persona.nombres}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.nombres)}
          aria-describedby={errores.nombres ? "error-nombres" : undefined}
        />
        {errores.nombres && <p id="error-nombres">{errores.nombres}</p>}
      </div>

      <div>
        <label htmlFor="correo">Correo electrónico</label>
        <input
          id="correo"
          name="correo"
          type="email"
          value={persona.correo}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.correo)}
          aria-describedby={errores.correo ? "error-correo" : undefined}
        />
        {errores.correo && <p id="error-correo">{errores.correo}</p>}
      </div>

      <div>
        <label htmlFor="numeroDocumento">Número de documento</label>
        <input
          id="numeroDocumento"
          name="numeroDocumento"
          value={persona.numeroDocumento}
          onChange={manejarCambio}
          aria-invalid={Boolean(errores.numeroDocumento)}
          aria-describedby={errores.numeroDocumento ? "error-documento" : undefined}
        />
        {errores.numeroDocumento && (
          <p id="error-documento">{errores.numeroDocumento}</p>
        )}
      </div>

      <button type="submit">Enviar</button>
    </form>
  );
}*/

//CAPÍTULO5: Otros usos frecuentes de formularios en React
/*import { useState } from "react";

// 5.1 Acá iniciamos sesión
function LoginForm({ onLogin }) {
  const [credenciales, setCredenciales] = useState({
    correo: "",
    password: "",
  });

  function cambiar(e) {
    const { name, value } = e.target;
    setCredenciales((a) => ({ ...a, [name]: value }));
  }

  function enviar(e) {
    e.preventDefault();
    onLogin(credenciales);
  }

  return (
    <form onSubmit={enviar}>
      <h2>5.1 Inicio de sesión</h2>

      <label htmlFor="correo">Correo</label>
      <input
        id="correo"
        name="correo"
        type="email"
        autoComplete="username"
        value={credenciales.correo}
        onChange={cambiar}
        required
      />

      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        value={credenciales.password}
        onChange={cambiar}
        required
      />

      <button type="submit">Ingresar</button>
    </form>
  );
}

// 5.2 Acá hacemos búsquedas y filtros
const cursos = [
  "React básico",
  "CSS responsive",
  "JavaScript moderno",
  "Arquitectura de software",
];

function BuscadorCursos() {
  const [termino, setTermino] = useState("");

  const resultados = cursos.filter((curso) =>
    curso.toLowerCase().includes(termino.toLowerCase())
  );

  return (
    <section>
      <h2>5.2 Buscador de cursos</h2>

      <label htmlFor="busqueda">Buscar curso</label>
      <input
        id="busqueda"
        value={termino}
        onChange={(e) => setTermino(e.target.value)}
      />

      <ul>
        {resultados.map((curso) => (
          <li key={curso}>{curso}</li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  function manejarLogin(credenciales) {
    //OJO.NUNCA imprimimos credenciales.password en consola por seguridad
    alert(`Intentando ingresar con: ${credenciales.correo}`);
  }

  return (
    <main>
      <LoginForm onLogin={manejarLogin} />
      <hr />
      <BuscadorCursos />
    </main>
  );
}*/

//CAPÍTULO6: Buenas prácticas, accesibilidad y errores frecuentes
/*import { useState } from "react";

// 6.3 Función de envío a la API (tal como está en la cartilla)
async function enviarRegistro(datos) {
  const respuesta = await fetch("/api/registros", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

  if (!respuesta.ok) {
    throw new Error("No fue posible guardar el registro.");
  }

  return respuesta.json();
}

const estadoInicial = {
  nombre: "",
  correo: "",
  aceptaTerminos: false,
};

export default function FormularioAccesibleApi() {
  const [datos, setDatos] = useState(estadoInicial);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  function manejarCambio(evento) {
    const { name, type, value, checked } = evento.target;

    setDatos((anterior) => ({
      ...anterior,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError("");
    setExito("");

    if (!datos.nombre.trim() || !datos.correo.trim()) {
      setError("Completa los campos obligatorios: nombre y correo.");
      return;
    }

    if (!datos.aceptaTerminos) {
      setError("Debes aceptar el tratamiento de datos para continuar.");
      return;
    }

    try {
      setCargando(true);
      await enviarRegistro(datos);
      setExito("Registro guardado correctamente.");
      setDatos(estadoInicial);
    } catch (err) {
      setError(err.message || "Error de red al enviar el formulario.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <form onSubmit={manejarEnvio}>
      <h2>Capítulo 6: Accesibilidad y envío a API</h2>

      <fieldset>
        <legend>Datos del asistente</legend>

        <div>
          <label htmlFor="nombre">Nombre completo *</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={datos.nombre}
            onChange={manejarCambio}
            required
          />
        </div>

        <div>
          <label htmlFor="correo">Correo electrónico (ejemplo@dominio.com) *</label>
          <input
            id="correo"
            name="correo"
            type="email"
            value={datos.correo}
            onChange={manejarCambio}
            required
          />
        </div>

        <div>
          <label htmlFor="aceptaTerminos">
            <input
              id="aceptaTerminos"
              name="aceptaTerminos"
              type="checkbox"
              checked={datos.aceptaTerminos}
              onChange={manejarCambio}
            />
            Acepto el tratamiento de mis datos *
          </label>
        </div>
      </fieldset>

      {error && <p role="alert">Error: {error}</p>}
      {exito && <p role="status">{exito}</p>}

      <button type="submit" disabled={cargando}>
        {cargando ? "Enviando..." : "Enviar registro"}
      </button>
    </form>
  );
}*/
