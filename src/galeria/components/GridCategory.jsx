import { useState, useEffect } from "react";
import { Cards } from "./Cards";
import { llamadaApi } from "../services/unsplashService";

// Recibimos la categoría mediante props.
export const GridCategory = ({ categoria }) => {
    // Estado donde guardamos las fotografías.
    const [fotos, setFotos] = useState([]);

    // Estado que controla la carga.
    const [cargando, setCargando] = useState(true);

    // Ejecutamos la petición a la Api tambien cuando cambia la categoría.
    useEffect(() => {
        const obtenerFotos = async () => {
            setCargando(true);

            try {
                // Recuperamos las fotografías del servicio.
                const resultados = await llamadaApi(categoria);

                // Guardamos las fotografías en el estado.
                setFotos(resultados);
            } catch (error) {
                // Gestionamos posibles errores. Si hay error seteamos una array vacio
                console.error("Error al consultar Unsplash:", error);
                setFotos([]);
            } finally {
                // Finalizamos la carga.
                setCargando(false);
            }
        };

        obtenerFotos();
    }, [categoria]);

    return (
        <section>
            {/* Mostramos la categoría */}
            <h2>{categoria}</h2>

            {/* Indicamos que estamos cargando, si cargarndo es true mostramos el texto */}
            {cargando && <p>Cargando fotos...</p>}

            {/* Mostramos otro mensaje si cargando es truy y si no hay fotografías */}
            {!cargando && fotos.length === 0 && (
                <p>No se han encontrado fotografías.</p>
            )}

            <div className="gridContainer">
                {/* Recorremos las fotografías y generamos una tarjeta, le pasamos la key y el objeto foto */}
                {fotos.map((foto) => (
                    <Cards key={foto.id} foto={foto} />
                ))}
            </div>
        </section>
    );
};
