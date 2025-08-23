import React, { useState, useContext } from 'react';
import  {Contexto}  from '../context/Contexto';
import EditModal from './EditModal';

const Show = () => {

  const {estudiantes} = useContext(Contexto);
  //console.log(estudiantes);


 //CONTROLES PARA EL MODAL DE ACTUALIZACION
  const[show, setShow]=useState(false);
  const handleShow = ()=> setShow(true);
  const handleClose = ()=> setShow(false);




  return (
    <>    
      <div className="row">

        <div className="col-md-6 mx-auto my-2 p-3">
         
          <div className="card">
            <div className="card-header">
              <h6>Lista de Alumnos:</h6>
            </div>
            <div className="card-body">

              <div className="table-responsive" >
                <table className="table table-primary" >
                  <thead>
                    <tr>
                      <th scope="col">id</th>
                      <th scope="col">Nombre</th>
                      <th scope="col">Edad</th>
                      <th scope="col">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                  { estudiantes.map( el=>(
                    <tr key={el.id}>
                      <th>{el.id}</th>
                      <th>{el.nombre}</th>
                      <td>{el.edad}</td>
                      <td>
                        <div className="btn-group">
                          <button className='btn btn-success btn-sm' onClick={ ()=>handleShow()} >Editar</button>
                          <button className='btn btn-danger btn-sm'>Eliminar</button>
                        </div>
                      </td>

                    </tr>

                  ) ) }
                  </tbody>
                </table>
              </div>
              
              
            </div>
          </div>

        </div>

        <EditModal  show={show} onClose={handleClose}/>

      </div>
    </>
  )
}

export default Show
