import React, { useState } from "react";

const Create = () => {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState(0);

  const handlerSubmit = (e) => {
    e.preventDefault();
    let alumno = {
      nombre: nombre,
      edad: edad,
    };

    if (nombre == "" || edad == 0) return;
    console.log(alumno);
    setNombre("");
    setEdad(0);
  };

  return (
    <>

      <div className="row">

        <div className="col-md-6 mx-auto my-2 p-3">
         
          <div className="card">
            <div className="card-header">
              <h6>Crear Alumno:</h6>
            </div>
            <div className="card-body">
              <form onSubmit={handlerSubmit}>
                <div className="form-floating mb-3">
                  <input  type="text" className="form-control form-control-sm" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" />
                  <label htmlFor="Nombre">Nombre</label>
                </div>

                <div className="form-floating mb-3">
                  <input type="number" className="form-control form-control-sm" value={edad} onChange={(e) => setEdad(e.target.value)} placeholder="Edad" />
                  <label htmlFor="edad">Edad</label>
                </div>

                <div className="d-flex justify-content-end gap-1">
                  <button type="submit" className="btn btn-primary">
                    Guardar
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
      
    </>
  );
};

export default Create;



