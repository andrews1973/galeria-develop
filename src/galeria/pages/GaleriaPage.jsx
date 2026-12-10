// no ponemos paginacion las categias incrementales no desparecen 
// galeria de la primera categira
// galeria de la segunda
import React from 'react'
import GridCategory from '../components/GridCategory'
import { useState } from 'react'

const GaleriaPage = () => {

const [categorias, setcategorias] = useState([])

//const fotosApi = [1,2,3,4,5,6]

//const llamadaApi = async () => {}

//const capturarForm = ()=>{
  
//}

return (
  <>
   <h1>Galeria</h1>

  {/*formulario*/}



  <section>
    {

    categorias.map((categoria)=>{
      return (
        <GridCategory />
      )

    })

  }

  </section>
  
  </>

)
}

export default GaleriaPage