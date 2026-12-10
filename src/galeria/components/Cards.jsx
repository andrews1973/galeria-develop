
// Componente que representa una tarjeta individual de la galería.
// Recibe mediante props un objeto o valor llamado foto desde el componente padre.
// cuando tengamos los datos de la API, podremos utilizar foto.title, foto.description, etc.
export const Cards = ({ foto }) => {

  return (
    <article>

      {/* Título de la fotografía */}
      <h3>{foto.title}</h3>

      {/* Aquí mostraremos la imagen de la fotografía */}
      <div>Imagen foto</div>

      {/* Descripción de la fotografía */}
      <p>{foto.descripcion}</p>

    </article>
  )
}
