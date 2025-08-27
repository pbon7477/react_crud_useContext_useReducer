
import { useReducer} from 'react';
import {Contexto} from './Contexto';
import reducer from './reducer';
import {CREATE,UPDATE,DELETE} from './actions';


//PROVIDER
export const Provider = ({children}) => {


const initialState = { estudiantes: [
                            {id: 1, nombre:'Dana Sterling',edad:20},
                            {id: 2, nombre:'Mirilla Sterling',edad:26},
                            {id: 3, nombre:'Rick Hunter',edad:22}

                      ],
                      profesores:[
                            {id: 1, nombre:'Deyanira Targarian',edad:28},
                            {id: 2, nombre:'Sersey Lanister',edad:40},
                            {id: 3, nombre:'Sansa Stark',edad:25}
                          ]
};

//USE REDUCER
const [state, dispatch]=useReducer(reducer, initialState);

//METODOS PARA GESTIONAR EL estudiante REDUCER
const createStudent = (estudiante)=> dispatch( {type:CREATE, payload:estudiante} );
const updateStudent = (estudiante)=> dispatch( {type:UPDATE, payload:  estudiante } );
const deleteStudent = (id)=> dispatch( {type:DELETE, payload:id} );







  return (
    <Contexto.Provider value={{estudiantes: state.estudiantes, profesores: state.profesores,createStudent,updateStudent,deleteStudent }}>
      {children}
    </Contexto.Provider>
  )
}

