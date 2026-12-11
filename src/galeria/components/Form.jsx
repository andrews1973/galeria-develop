// Recibimos mediante props la función setCategoriasActuales.
// Esta función viene del componente padre (GaleriaPage).

// El estado pertenece al componente que lo declara.
// Los componentes hijos pueden recibir:
// - El valor del estado. (categorias)
// - La función para actualizarlo. (setCategorias)
// Así podemos compartir información entre componentes sin duplicar estados.

// Un componente puede modificar un estado que pertenece a otro componente
// si recibe su función actualizadora mediante props. Forms recibe mediante props setCategoriasActuales
// que pertenece al padre (garleriaPage)

export const Form = ({ setCategoriasActuales }) => {
    // Función que se ejecuta cuando enviamos el formulario.
    const handledSumit = (ev) => {
        // Evitamos el comportamiento predeterminado del formulario.
        // Sin esto, el navegador recargaría la página al enviarlo.
        ev.preventDefault();

        // Recuperamos el valor escrito en el input cuyo name es "categoria".
        const categoria = ev.target.categoria.value;

        // Actualizamos el estado categiorias del componente padre (GaleriaPage).

        // Utilizamos una función callback porque el nuevo estado
        // depende del estado anterior. (categorias)

        // React nos proporciona el estado anterior en categoriasAnteriores (podemos llamarlas como queramos).
        // lo importante es crear una funcion callback dentro de la funcion actualizadora

        // Creamos un nuevo array:
        // 1. Añadimos la nueva categoria al principio.
        // 2. Con ... recuperamos todas las categorías anteriores.
        //
        // Ejemplo:
        // categoriasAnteriores = ['fresas', 'coches']
        // metenemos en el form una nueva ->  categoria = 'animales'
        // Resultado = ['animales', 'fresas', 'coches']
        // Form ejecuta la función actualizadora. React actualiza el estado del padre (GaleriaPage)
        // GaleriaPage vuelve a renderizarse. GridCategory recibe las nuevas categorías.
        setCategoriasActuales((categoriasAnteriores) => [
            categoria,
            ...categoriasAnteriores,
        ]);
    };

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
    );
};
