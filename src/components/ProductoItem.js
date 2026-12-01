import React from 'react';

// Este es el componente HIJO. Recibe "props" desde el componente Padre (Ejercicio1.js)
function ProductoItem(props) {
  return (
    <div className="card mb-3">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          {/* Mostramos el nombre y precio que nos mandó el Padre */}
          <h5 className="card-title mb-1">{props.producto.nombre}</h5>
          <p className="card-text text-muted mb-0">Precio: ${props.producto.precio}</p>
        </div>

        {/* Al hacer clic, llamamos a la función del Padre y le devolvemos este producto */}
        <button
          className="btn btn-primary"
          onClick={() => props.onAgregarAlCarrito(props.producto)}
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}

// Esta línea es obligatoria para que Ejercicio1.js pueda importar este componente
export default ProductoItem;