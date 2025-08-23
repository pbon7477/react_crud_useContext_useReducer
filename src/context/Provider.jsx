
import { useReducer} from 'react';
import {Contexto} from './Contexto';
import reducer from './reducer';


//PROVIDER
export const Provider = ({children}) => {


const initialState = { estudiantes: [
   {id: 1, nombre:'Dana Sterling',edad:20},
   {id: 2, nombre:'Mirilla Sterling',edad:26},
   {id: 3, nombre:'Rick Hunter',edad:22}

]};

//USE REDUCER
const [state, dispatch]=useReducer(reducer, initialState);

//METODOS PARA GESTIONAR EL REDUCER
const createStudent = ()=> dispatch( {type:CREATE, payload:"Create from context"} );
const updateStudent = ()=> dispatch( {type:UPDATE, payload:"Update from context"} );
const deleteStudent = ()=> dispatch( {type:DELETE, payload:"Delete from context"} );







  return (
    <Contexto.Provider value={{estudiantes: state.estudiantes,createStudent,updateStudent,deleteStudent }}>
      {children}
    </Contexto.Provider>
  )
}

