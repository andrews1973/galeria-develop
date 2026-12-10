import React from "react";
import { GridCategory } from "../components/GridCategory";
import { useState } from "react";
import { Form } from "../components/Form";

const GaleriaPage = () => {

  const [categorias, setcategorias] = useState(['fresas']);

  return (
    <>

      <h1>Galeria</h1>

      {/*
        <Form
          categoriasActuales={categorias}
          setCategoriasActuales={setcategorias}
        />
        no nos hace falta mandar las categorias actuales gracias callback funcional: React te proporciona ya el estado anterior
        cuando el nuevo estado depende del estado anterior, utiliza preferentemente la actualización funcional
        lo puedes ver en el archivo Form.jsx
      */}

      <Form
        setCategoriasActuales={setcategorias}
      />

      <section>

        {
          categorias.map((categoria) => {
            return (
              <GridCategory
                key={categoria}
                categoria={categoria}
              />
            )
          })
        }

      </section>

    </>
  );

};

export default GaleriaPage;