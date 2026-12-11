
import { useState } from "react";

// Recibimos mediante props la función setCategoriasActuales.
// Esta función viene del componente padre (GaleriaPage).

// El estado pertenece al componente que lo declara.
// Los componentes hijos pueden recibir:
// - El valor del estado (categoriasActuales).
// - La función para actualizarlo (setCategoriasActuales).
// Así podemos compartir información entre componentes sin duplicar estados.

// Un componente puede modificar un estado que pertenece a otro componente
// si recibe su función actualizadora mediante props.
// Form recibe mediante props setCategoriasActuales,
// que pertenece al padre (GaleriaPage).

export const Form = ({ categoriasActuales, setCategoriasActuales }) => {

  const [mensaje, setMensaje] = useState("");

  // Función que se ejecuta cuando enviamos el formulario.
  const handledSumit = (ev) => {

    // Evitamos el comportamiento predeterminado del formulario.
    // Sin esto, el navegador recargaría la página al enviarlo.
    ev.preventDefault();

    // Recuperamos el valor escrito en el input cuyo name es "categoria".
    // trim() elimina los espacios en blanco del principio y del final.
    const categoria = ev.target.categoria.value.trim();

    // Comprobamos que el usuario haya introducido una categoría.
    if (!categoria) {
      setMensaje("Debes introducir una categoría");
      return;
    }

    // Convertimos todas las categorías del array a minúsculas.
    const categoriasMinusculas = categoriasActuales.map(cat => cat.toLowerCase());

    // Convertimos la categoría introducida a minúsculas.
    const categoriaMinuscula = categoria.toLowerCase();

    // Comprobamos si la categoría ya existe.
    if (categoriasMinusculas.includes(categoriaMinuscula)) {
      setMensaje(`La categoría ${categoria} ya ha sido buscada anteriormente`);
      return;
    }

    // Actualizamos el estado categorias del componente padre (GaleriaPage).

    // Creamos un nuevo array:
    // 1. Añadimos la nueva categoría al principio.
    // 2. Con ...categoriasActuales recuperamos todas las categorías que ya estaban en el array.
    // 3. La comprobación anterior evita añadir categorías duplicadas.
    setCategoriasActuales([categoria, ...categoriasActuales]);

    // Limpiamos el mensaje anterior.
    setMensaje("");

    // Limpiamos el input.
    ev.target.reset();
  };

  return (
    <div>

      {/* Título del formulario */}
      <h2>Formulario búsqueda categoría</h2>

      {/*
                onSubmit ejecuta la función handledSumit cuando enviamos el formulario.
                Puede ejecutarse pulsando el botón o pulsando Enter dentro del input.
            */}
      <form action="" method="get" onSubmit={handledSumit}>

        {/*
                    Campo donde el usuario escribe la categoría.
                    El atributo del input name="categoria" permite recuperar su valor mediante:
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

      {/* Mostramos los mensajes de validación */}
      <span>{mensaje}</span>

    </div>
  );
};

