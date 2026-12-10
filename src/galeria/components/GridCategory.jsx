import React from 'react'
import Cards from './Cards'

const GridCategory = () => {
  return (
    <section>
          <h2>{categoria}</h2>
          <div className="gridcontainer">
            {/* consulta fetch -> json con las imagenes  */}
               {fotosApi.map ((foto)=>{
                  return (
                    <Cards />
                  )

                })}

          </div>        
      </section>
  )
}

export default GridCategory
