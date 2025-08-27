
import { useState, useContext, useEffect } from 'react';
import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import { Contexto } from '../context/Contexto';

const EditModal = ({ show, onClose, rowData })=>{


const { updateStudent }=useContext(Contexto);    


const [formData, setFormData]=useState( { 
                                            id:'',
                                            nombre:'',
                                            edad:''
                                        })


//GUARDA DINAMICAMENTE CADA VALOR DE INPUT SEGUN SU KEY
const handleOnChange = (key, value)=>{
    setFormData(
        { ...formData,
             [key] : value
        }
    );
}



const handleSubmit = (e)=>{
    e.preventDefault();
    console.log( formData );
//..lo envia al contexto
    updateStudent( formData );
   
   onClose();
}


useEffect(()=>{
    setFormData(rowData);

},[rowData]);



    return (
        <>
        <Modal show={show} onHide={onClose} >
            <Modal.Header closeButton>
                <Modal.Title>Editar alumno</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form.Group>
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control type="text" defaultValue={rowData.nombre} onChange={(e)=>handleOnChange('nombre', e.target.value )}/>
                    <Form.Label>Edad</Form.Label>
                    <Form.Control type="number" defaultValue={rowData.edad} onChange={(e)=>handleOnChange('edad', e.target.value )} />
                </Form.Group>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>Cerrar</Button>
                <Button variant="primary" onClick={ handleSubmit } >Actualizar</Button>
            </Modal.Footer>
        </Modal>
        </>

    )
}


export default EditModal;