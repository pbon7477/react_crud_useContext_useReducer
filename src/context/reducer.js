import {CREATE, UPDATE, DELETE} from './actions';

const reducer = (state, action )=>{
    switch (action.type){
        case CREATE:
            return console.log('Crear estudiante');
        case UPDATE:
            return console.log('Actualizar estudiante');
        case DELETE:
            return console.log('Eliminar estudiante');
        default:
            return state;    
    }
}

export default reducer;