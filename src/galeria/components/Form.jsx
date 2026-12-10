
//export const Form = ({ categoriasActuales, setCategoriasActuales }) => {

export const Form = ({ setCategoriasActuales }) => {

  const handledSumit = (ev) => {
    ev.preventDefault()

    const categoria = ev.target.categoria.value;

    //setCategoriasActuales([categoria, ...categoriasActuales]) // iria con el export comentado arriba.

    // Utilizando la función callback, React te garantiza que trabajas con el estado anterior más reciente
    // cuando el nuevo estado depende del estado anterior, mejor utilizar la actualización funcional: React te proporciona el estado anterior
    // no nos hace falta recibir las categorias actuales, con la funcion callback ya las obentemos
    setCategoriasActuales((categoriasAnteriores) => [categoria, ...categoriasAnteriores])
  }

  return (
    <div>
      <h2>Formulario búsqueda categoría</h2>

      <form action="" method="get" onSubmit={handledSumit}>
        <input
          type="text"
          name="categoria"
          id="categoria"
          placeholder="Escribe una categoría"
        />

        <input type="submit" value="Buscar" />
      </form>
    </div>
  )
}
