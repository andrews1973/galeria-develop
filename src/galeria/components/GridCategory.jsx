import { Cards } from "./Cards";
export const GridCategory = ({ categoria }) => {

  const fotosApi = [1, 2, 3]


  const llamadaApi = () => { }

  return (
    <section>
      <h2>{categoria}</h2>
      <div className="gridContainer">


        {/* consulta fetch -> json con las imagenes  */}


        {
          fotosApi.map((foto) => {
            return (
              <Cards 
                key={foto}
                foto = {foto}
              />
            )

          })
        }

      </div>
    </section>
  )
}
