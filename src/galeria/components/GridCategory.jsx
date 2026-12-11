

import { useState, useEffect } from "react"; 

const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

import { Cards } from "./Cards";

// Componente que recibe la categoría mediante props.
// Por ejemplo: 'naturaleza'.
export const GridCategory = ({ categoria }) => {

  // Estado donde guardaremos las fotografías recibidas de Unsplash.
  // Inicialmente tenemos un array vacío.

const [fotos, setFotos] = useState([]); 

const [cargando, setCargando] = useState(true)

//const fotos = [{id: 1, title: 'pepito', descripcion: 'descripcion1'},{id: 2, title: 'titulo2', descripcion: 'descripcion2'},{id: 3, title: 'titulo3', descripcion: 'descripcion 3'}];

  // Función que realiza la petición a la API de Unsplash.

  
  const llamadaApi = async () => {

    try {

      // Construimos la URL de búsqueda de Unsplash.
      const url = `https://api.unsplash.com/search/photos?query=${categoria}&per_page=10`;

      // Realizamos la petición a la API.
      const respuesta = await fetch(url, {
        headers: {
          Authorization: `Client-ID ${API_KEY}`
        }
      });

      // Convertimos la respuesta a JSON.
      const datos = await respuesta.json();

      console.log(datos);

      // Guardamos las fotografías recibidas en el estado.
      setFotos(datos.results);

    } catch (error) {

      console.error("Error al consultar Unsplash:", error);

    } finally {
      setCargando(false)
    }

  };



  // Ejecutamos la petición cuando se monta el componente
  // y cuando cambia la categoría.

  useEffect(() => {llamadaApi()}, [categoria]);

  return (
    <section>

      {/* Mostramos el nombre de la categoría recibida mediante props */}
      <h2>{categoria}</h2>

      {cargando && <p>Cargando fotos...</p>}

      <div className="gridContainer">

        {
          // Recorremos el array fotos utilizando map().
          // Por cada fotografía generamos un componente Cards.
          fotos.map((foto) => {

            // Pasamos el objeto completo de la fotografía mediante props.
            return (
              <Cards
                key={foto.id}
                foto={foto}
              />
            )
          })
        }

      </div>
    </section>
  )
}
