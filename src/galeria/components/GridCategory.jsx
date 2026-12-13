import { useState, useEffect } from "react";

import { Cards } from "./Cards";

const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

// Componente que recibe la categoría mediante props.
// Por ejemplo: 'naturaleza'.
export const GridCategory = ({ categoria }) => {

    // Estado donde guardaremos las fotografías recibidas de Unsplash.
    // Inicialmente tenemos un array vacío.
    const [fotos, setFotos] = useState([]);

    // Estado que controla si estamos esperando la respuesta de la API.
    const [cargando, setCargando] = useState(true);

    // Función que realiza la petición a la API de Unsplash.
    const llamadaApi = async () => {

        // Activamos el estado de carga al comenzar cada petición.
        setCargando(true);

        try {

            // Construimos la URL de búsqueda de Unsplash.
            const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(categoria)}&per_page=10`;

            // Realizamos la petición a la API.
            const respuesta = await fetch(url, {
                headers: {
                    Authorization: `Client-ID ${API_KEY}`
                }
            });

            // Comprobamos si la respuesta HTTP ha sido correcta.
            if (!respuesta.ok) {
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }

            // Convertimos la respuesta a JSON.
            const datos = await respuesta.json();

            console.log(datos);

            // Guardamos las fotografías recibidas en el estado.
            setFotos(datos.results || []);

        } catch (error) {

            console.error("Error al consultar Unsplash:", error);

            // Si ocurre un error, dejamos el array vacío.
            setFotos([]);

        } finally {

            // Finalizamos el estado de carga.
            setCargando(false);
        }

    };

    // Ejecutamos la petición cuando se monta el componente
    // y cuando cambia la categoría.
    useEffect(() => {
        llamadaApi();
    }, [categoria]);

    return (
        <section>

            {/* Mostramos el nombre de la categoría recibida mediante props */}
            <h2>{categoria}</h2>

            {cargando && <p>Cargando fotos...</p>}

            {!cargando && fotos.length === 0 && (
                <p>No se han encontrado fotografías.</p>
            )}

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
                        );
                    })
                }

            </div>
        </section>
    );
};
