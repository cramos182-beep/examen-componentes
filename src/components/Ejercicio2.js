import React, { useState, useEffect, useRef } from 'react';
// Importamos el validador de formularios (requisito del examen)
import SimpleReactValidator from 'simple-react-validator';
// Importamos la conexión a nuestra base de datos desde firebase.js
import { db } from '../firebase';
// Importamos las funciones de Firestore para guardar y leer datos en tiempo real
import { collection, addDoc, onSnapshot } from 'firebase/firestore';

function Ejercicio2() {
  // 1. Estados para guardar lo que el usuario escribe en cada casilla
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');

  // Estado para guardar la lista de registros que traemos desde Firebase
  const [registros, setRegistros] = useState([]);
  // Estado auxiliar para obligar a React a refrescar cuando aparecen errores de validación
  const [, forceUpdate] = useState();

  // 2. Creamos el validador con mensajes en español
  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        alpha_space: 'Solo se permiten letras y espacios.',
        email: 'Ingresa un correo electrónico válido.'
      }
    })
  );

  // 3. Este bloque se ejecuta al abrir la página y escucha cambios en Firestore en tiempo real
  useEffect(() => {
    // Apuntamos a la colección "contactos" en tu base de datos de Firebase
    const referenciaColeccion = collection(db, 'contactos');

    // onSnapshot actualiza la lista automáticamente cada vez que se agrega un dato nuevo
    const cancelarEscucha = onSnapshot(referenciaColeccion, (snapshot) => {
      const datosNube = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setRegistros(datosNube);
    });

    // Limpiamos la conexión cuando salimos de esta pestaña
    return () => cancelarEscucha();
  }, []);

  // 4. Función que se ejecuta al presionar el botón "Enviar"
  const manejarEnvio = async (e) => {
    // Evita que la página se recargue al enviar el formulario
    e.preventDefault();

    // Revisamos si todas las reglas del validador se cumplen
    if (validator.current.allValid()) {
      try {
        // Guardamos el objeto en la colección "contactos" de Firestore
        await addDoc(collection(db, 'contactos'), {
          nombre: nombre,
          correo: correo,
          mensaje: mensaje,
          fecha: new Date().toLocaleString()
        });

        alert('¡Datos guardados correctamente en Firebase Firestore!');

        // Limpiamos las casillas y ocultamos mensajes de error
        setNombre('');
        setCorreo('');
        setMensaje('');
        validator.current.hideMessages();
      } catch (error) {
        console.error('Error al guardar en Firebase:', error);
        alert('Error al guardar. Revisa que Firestore esté en Modo de Prueba.');
      }
    } else {
      // Si falta algún dato o está mal escrito, mostramos los avisos en rojo
      validator.current.showMessages();
      forceUpdate(1);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Ejercicio 2: Formulario Validado y Firestore</h2>

      <div className="row">
        {/* Columna izquierda: El Formulario */}
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-3">Registro de Contacto</h4>

              <form onSubmit={manejarEnvio}>
                {/* Campo Nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre completo:</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej: César Ramos"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    onBlur={() => validator.current.showMessageFor('nombre')}
                  />
                  {/* Aquí aparece el mensaje rojo si falla la validación */}
                  <div className="text-danger small mt-1">
                    {validator.current.message('nombre', nombre, 'required|alpha_space')}
                  </div>
                </div>

                {/* Campo Correo */}
                <div className="mb-3">
                  <label className="form-label">Correo electrónico:</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="ejemplo@correo.com"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    onBlur={() => validator.current.showMessageFor('correo')}
                  />
                  <div className="text-danger small mt-1">
                    {validator.current.message('correo', correo, 'required|email')}
                  </div>
                </div>

                {/* Campo Mensaje */}
                <div className="mb-3">
                  <label className="form-label">Mensaje o consulta:</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Escribe tu comentario aquí..."
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    onBlur={() => validator.current.showMessageFor('mensaje')}
                  />
                  <div className="text-danger small mt-1">
                    {validator.current.message('mensaje', mensaje, 'required')}
                  </div>
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Guardar en Firestore
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Columna derecha: Lista en tiempo real desde Firebase */}
        <div className="col-md-6">
          <div className="card bg-light">
            <div className="card-body">
              <h4 className="card-title mb-3">
                Datos guardados en Firebase ({registros.length})
              </h4>

              {registros.length === 0 ? (
                <p className="text-muted">Aún no hay registros en Firestore.</p>
              ) : (
                <ul className="list-group">
                  {registros.map((item) => (
                    <li key={item.id} className="list-group-item">
                      <strong>{item.nombre}</strong> ({item.correo})
                      <p className="mb-1">{item.mensaje}</p>
                      <small className="text-muted">Guardado: {item.fecha}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ejercicio2;