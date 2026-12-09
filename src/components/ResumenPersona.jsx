//CAPÍTULO3
export default function ResumenPersona({ datos }) {
  return (
    <section>
      <h2>Datos recibidos por el hijo</h2>
      <p>Nombres: {datos.nombres}</p>
      <p>Correo: {datos.correo}</p>
    </section>
  );
}
