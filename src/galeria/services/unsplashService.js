const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

// Realizamos la petición a Unsplash según la categoría.
export const llamadaApi = async (categoria) => {
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(categoria)}&per_page=10`;

    try {
        // Consultamos la API.
        const respuesta = await fetch(url, {
            headers: {
                Authorization: `Client-ID ${API_KEY}`,
            },
        });

        // Comprobamos si la respuesta HTTP es correcta.
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        // Convertimos la respuesta a JSON.
        const datos = await respuesta.json();

        // Devolvemos las fotografías.
        return datos.results || [];
    } catch (error) {
        console.error("Error al consultar Unsplash:", error);
        throw error;
    }
};
