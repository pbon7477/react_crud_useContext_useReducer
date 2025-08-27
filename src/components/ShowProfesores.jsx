import { useContext } from 'react';
import {Contexto} from '../context/Contexto';

const ShowProfesores = () => {

  const fecha = Date.now();


    const {profesores} = useContext(Contexto);
    


  return (
    
  <div className="row">
      <div className="col-md-6 mx-auto my-2 p-3">

        <div className="card">
          <div className="card-header">
                  <h6>Listado de Profesores:</h6>
                  
                  <small>Descripción</small>

          </div>

          <div className="card-body">

            <div className="table-responsive p-0">
        <table className="table table-sm table-hover table-borderless table-success align-middle ">

        <thead className="table-light ">
          <tr>

            <th > ID </th>        
            <th> Nombre: </th>        
            <th > Edad: </th>        
          </tr>

        </thead>

        <tbody  className="table-group-divider" >

         { profesores.map( el =>(
          <tr key={el.id} >
         
            <td >{el.id}</td>
            <th >{el.nombre}</th>
            <td>{el.edad}</td>
          </tr>
        
         ))
         }
          
          <tr>
            <td colSpan={3} className="bg-info text-center" ><small>Registrados hasta {fecha}</small></td>
          </tr>
        
        </tbody>



      </table>
           </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default ShowProfesores;


