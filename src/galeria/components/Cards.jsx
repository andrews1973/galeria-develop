
// Componente que representa una tarjeta individual de la galería.
// Recibe mediante props un objeto o valor llamado foto desde el componente padre.
// cuando tengamos los datos de la API, podremos utilizar foto.title, foto.description, etc.
export const Cards = ({ foto }) => {

  return (
    <article>

      {/* Título de la fotografía */}
      <h3>Autor: {foto.user.name}</h3>

      {/* Aquí mostraremos la imagen de la fotografía */}
       <div>
        <img src={foto.urls.small} alt={foto.alt_description || "Fotografía de Unsplash"}/>
        {/*<img src="" alt="" />*/}
      </div>

      {/* Descripción de la fotografía */}
      <p>Descripción: {foto.description || foto.alt_description}</p>

    </article>
  )
}
