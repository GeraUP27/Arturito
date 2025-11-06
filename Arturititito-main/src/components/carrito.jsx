import React from "react";

export default function Carrito({ cart, onRemoveFromCart }) {
  // Paleta Ajustada:
  // Color Ojos Reze (Principal/Oscuro): #1DA4AC (Fondo del Carrito)
  // Verde Claro (Producto en Carrito): #8FBC8F (Manteniendo el contraste previo)

  return (
    // CAMBIO DE COLOR: bg-[#1DA4AC]
    <div className="left-0 w-full bg-[#1DA4AC] text-white p-4 overflow-x-auto">
      <h2 className="font-bold mb-2">Inventario Solicitado:</h2>

      {cart.length === 0 ? (
        <p>No hay artículos agregados al carrito de solicitud.</p>
      ) : (
        <div className="flex gap-4 pb-2 min-w-max">
          {cart.map((product) => (
            <div
              key={product.id}
              // Fondo de producto ajustado a un verde más claro para contraste
              className="bg-[#8FBC8F] text-black p-2 rounded shadow-md flex flex-col items-center w-32 flex-shrink-0"
            >
              <img src={product.src} alt={product.nombre} className="w-16 h-16 object-cover" /> 
              <p className="font-semibold text-black">{product.nombre}</p> 
              <p className="text-xs text-black">Unidades: {product.cantidad}</p> 
              <button
                onClick={() => onRemoveFromCart(product)}
                className="bg-red-600 text-white px-2 py-1 rounded mt-2 hover:bg-red-700 transition"
              >
                Retirar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}