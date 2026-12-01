import React, { Component } from 'react';
// Importamos el componente Hijo para poder usarlo aquí adentro
import ProductoItem from './ProductoItem';

// Este es el componente PADRE (es una Clase porque el examen pide usar this.setState)
class Ejercicio1 extends Component {
  constructor(props) {
    super(props);
    // Aquí guardamos los datos que cambian en pantalla (el estado)
    this.state = {
      // Lista fija de productos disponibles
      productos: [
        { id: 1, nombre: 'Notebook Gamer', precio: 850000 },
        { id: 2, nombre: 'Mouse Inalámbrico', precio: 25000 },
        { id: 3, nombre: 'Teclado Mecánico', precio: 45000 },
        { id: 4, nombre: 'Monitor 24 Pulgadas', precio: 160000 }
      ],
      // Lista vacía donde se irán guardando los productos que agreguemos
      carrito: []
    };
  }

  // Esta función la ejecuta el Hijo cuando presionas "Agregar al carrito"
  agregarAlCarrito = (productoSeleccionado) => {
    // Actualizamos el estado usando this.setState (requisito del examen)
    // Copiamos lo que ya tenía el carrito y le sumamos el nuevo producto al final
    this.setState({
      carrito: [...this.state.carrito, productoSeleccionado]
    });
  };

  // Función extra para vaciar el carrito si quieres probar de nuevo
  vaciarCarrito = () => {
    this.setState({ carrito: [] });
  };

  render() {
    // Calculamos el total sumando los precios de todo lo que hay en el carrito
    const total = this.state.carrito.reduce((suma, item) => suma + item.precio, 0);

    return (
      <div className="container mt-4">
        <h2 className="mb-4">Ejercicio 1: Tienda y Carrito de Compras</h2>

        <div className="row">
          {/* Columna izquierda: Lista de productos */}
          <div className="col-md-7">
            <h4>Productos Disponibles</h4>
            {/* Usamos .map() para recorrer el arreglo y crear un componente Hijo por cada producto */}
            {this.state.productos.map((prod) => (
              <ProductoItem
                key={prod.id} // React pide una llave única por cada elemento de una lista
                producto={prod} // Comunicación Padre -> Hijo (le pasamos los datos)
                onAgregarAlCarrito={this.agregarAlCarrito} // Comunicación Hijo -> Padre (le pasamos la función)
              />
            ))}
          </div>

          {/* Columna derecha: Resumen del carrito */}
          <div className="col-md-5">
            <div className="card bg-light">
              <div className="card-body">
                <h4>Carrito ({this.state.carrito.length} productos)</h4>
                <hr />

                {/* Si el carrito está vacío mostramos un aviso; si tiene cosas, las listamos */}
                {this.state.carrito.length === 0 ? (
                  <p className="text-muted">El carrito está vacío.</p>
                ) : (
                  <ul className="list-group mb-3">
                    {this.state.carrito.map((item, index) => (
                      <li key={index} className="list-group-item d-flex justify-content-between">
                        <span>{item.nombre}</span>
                        <strong>${item.precio}</strong>
                      </li>
                    ))}
                  </ul>
                )}

                <h5>Total a pagar: ${total}</h5>

                {this.state.carrito.length > 0 && (
                  <button className="btn btn-danger btn-sm mt-2" onClick={this.vaciarCarrito}>
                    Vaciar carrito
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Ejercicio1;