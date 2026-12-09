//CAPÍTULO3
export default function FormularioPersona({
  persona,
  onPersonaChange,
  onGuardar,
  onLimpiar,
}) {
  function manejarCambio(evento) {
    const { name, value } = evento.target;
    onPersonaChange((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();
    onGuardar();
  }

  return (
    <form onSubmit={manejarEnvio}>
      <h2>Registro de persona</h2>

      <label htmlFor="nombres">Nombres</label>
      <input
        id="nombres"
        name="nombres"
        value={persona.nombres}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="correo">Correo</label>
      <input
        id="correo"
        name="correo"
        type="email"
        value={persona.correo}
        onChange={manejarCambio}
        required
      />

      <button type="submit">Continuar</button>
      <button type="button" onClick={onLimpiar}>
        Limpiar
      </button>
    </form>
  );
}
