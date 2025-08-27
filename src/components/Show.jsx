import React, { useState, useContext } from 'react';
import  {Contexto}  from '../context/Contexto';
import EditModal from './EditModal';

const Show = () => {


  const {estudiantes, deleteStudent } = useContext(Contexto);
  


  //VARIABLE DE ESTADO PAR GUARDAR AL ESTUDIANTE SELECCIONADO PARA LA EDICIÓN
   const [rowData, setRowData] = useState({});
 
 //VARIABLE DE ESTADO PARA DEFINIR SI SE MUESTRA O NO EL MODAL
   const[show, setShow]=useState(false);
   
   //CONTROLES PARA EL MODAL DE ACTUALIZACION
  const handleShowEdit = (el)=> {
    setRowData(el);
    setShow(true);
  }

  //METODO PARA CERRAR EL MODAL DE EDIT
  const handleClose = ()=> {
    setShow(false);
  }

  const handleDelete = (id)=>{
    deleteStudent(id);
  }




  return (
    <>    


        <div className="col-12 col-md-6 my-md-2 p-3">
         
          <div className="card">
            <div className="card-header">
              <h6>Listado de Alumnos:</h6>
              <small>Descripción</small>
            </div>
            <div className="card-body">

              <div className="table-responsive " >
                <table className="table table-primary" >
                  <thead >
                    <tr >
                      <th scope="col" class="text-bg-warning">id</th>
                      <th scope="col" class="bg-warning">Nombre</th>
                      <th scope="col" class="bg-warning">Edad</th>
                      <th scope="col" class="bg-warning">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>

                  { estudiantes.length <= 0 && (<tr><td className="text-center p-5 " colSpan={4}>No hay registros que mostrar.</td></tr>) }

                  { estudiantes.map( (el, index)=>(
                    <tr key={el.id}>
                      <th>{index+1}</th>
                      <th>{el.nombre}</th>
                      <td>{el.edad}</td>
                      <td>
                        <div className="btn-group">
                          <button className='btn btn-success btn-sm' onClick={ ()=>handleShowEdit( el )}  >Editar</button>
                          <button className='btn btn-danger btn-sm' onClick={ ()=>handleDelete(el.id) }>Eliminar</button>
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

        <EditModal  show={show} onClose={handleClose} rowData={rowData} />


    </>
  )
}

export default Show
