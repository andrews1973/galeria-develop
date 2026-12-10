
// Recibimos mediante props la función setCategoriasActuales.
// Esta función viene del componente padre (GaleriaPage).
export const Form = ({ setCategoriasActuales }) => {

  // Función que se ejecuta cuando enviamos el formulario.
  const handledSumit = (ev) => {

    // Evitamos el comportamiento predeterminado del formulario.
    // Sin esto, el navegador recargaría la página al enviarlo.
    ev.preventDefault()

    // Recuperamos el valor escrito en el input cuyo name es "categoria".
    const categoria = ev.target.categoria.value;

    // Actualizamos el estado del componente padre (GaleriaPage).
    //
    // Utilizamos una función callback porque el nuevo estado
    // depende del estado anterior. Son las categias que ya hemos mandado anteriormente en el formulario
    //
    // React nos proporciona el estado anterior en categoriasAnteriores.
    //
    // Creamos un nuevo array:
    // 1. Añadimos la nueva categoria al principio.
    // 2. Con ... recuperamos todas las categorías anteriores.
    //
    // Ejemplo:
    // categoriasAnteriores = ['fresas', 'coches']
    // metenemos en el form una nueva ->  categoria = 'animales'
    // Resultado = ['animales', 'fresas', 'coches']
    setCategoriasActuales((categoriasAnteriores) => [
      categoria,
      ...categoriasAnteriores
    ])
  }

  return (
    <div>

      {/* Título del formulario */}
      <h2>Formulario búsqueda categoría</h2>

      {/* 
        onSubmit ejecuta la funcion handledSumit cuando enviamos el formulario.
        Puede ejecutarse pulsando el botón o pulsando Enter dentro del input.
      */}
      <form action="" method="get" onSubmit={handledSumit}>

        {/* 
          Campo donde el usuario escribe la categoría. el atributo del input
          name="categoria" permite recuperar su valor mediante:
          ev.target.categoria.value
        */}
        <input
          type="text"
          name="categoria"
          id="categoria"
          placeholder="Escribe una categoría"
        />

        {/* Botón que envía el formulario */}
        <input type="submit" value="Buscar" />

      </form>
    </div>
  )
}

