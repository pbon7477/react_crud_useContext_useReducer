import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const EditModal = ({ show, onClose })=>{


    return (
        <>
        <Modal show={show} onHide={onClose} >
            <Modal.Header closeButton>
                <Modal.Title>Editar alumno</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Contenido del modal 3
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>Cerrar</Button>
                <Button variant="primary" >Actualizar</Button>
            </Modal.Footer>
        </Modal>
        </>

    )
}


export default EditModal;