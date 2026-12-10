
import React from "react";
import { GridCategory } from "../components/GridCategory";
import { useState } from "react";
import { Form } from "../components/Form";

const GaleriaPage = () => {

  // Estado que almacena las categorías de búsqueda.
  // Inicialmente tenemos una categoría: fresas que hemos puesto porque hemos querido.
  const [categorias, setcategorias] = useState(['fresas']);

  return (
    <>

      <h1>Galeria</h1>

      {/*
        <Form
          categoriasActuales={categorias}
          setCategoriasActuales={setcategorias}
        />
        EL PROFE LO HACE ASI PERO no nos hace falta mandar las categorias actuales gracias callback funcional: React te proporciona ya el estado anterior
        cuando el nuevo estado depende del estado anterior, utiliza preferentemente la actualización funcional
        lo puedes ver en el archivo Form.jsx
      */}

      {/* 
        Enviamos la función setcategorias al componente Form.
        Así el componente hijo puede solicitar actualizar el estado del padre.
      */}
      <Form
        setCategoriasActuales={setcategorias}
      />

      <section>

        {
          // Recorremos el array de categorías para pintar un GridCategory por cada una.
          categorias.map((categoria) => {
            return (
              <GridCategory
                key={categoria} // Identificador único que React utiliza para cada elemento ya lo estudiaremos.
                categoria={categoria} // Enviamos la categoría al componente GridCategory mediante props. la necesita para llamar a la api
              />
            )
          })
        }

      </section>

    </>
  );

};

export default GaleriaPage;
