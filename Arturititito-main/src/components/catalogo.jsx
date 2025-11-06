import React from "react";

export default function Catalogo({ products, onAddToCart }) {
  // Paleta Ajustada:
  // Color Ojos Reze (Principal/Oscuro): #1DA4AC
  // Verde Medio (Fondo de Tarjeta): #38761D

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {products.map((product) => (
        <div
          key={product.id}
          // CAMBIO DE COLOR: border-[#1DA4AC]
          className="border border-[#1DA4AC] rounded-lg shadow-md p-4 w-60 flex flex-col items-center bg-[#38761D]"
        >
          {/* Imagen */}
          <img
            src={product.src}
            alt={product.nombre}
            className="w-32 h-32 object-contain mb-2"
          />

          {/* Nombre */}
          <h3 className="font-bold text-lg mb-1 text-white">{product.nombre}</h3>

          {/* Descripción */}
          <p className="text-sm text-white transition mb-2 text-center">
            {product.descripcion}
          </p>

          {/* Cantidad disponible */}
          <p className="text-sm text-white transition mb-3">
            **Stock Disponible**: {product.cantidad}
          </p>

          {/* Botón */}
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.cantidad === 0}
            className={`px-3 py-1 rounded text-white transition ${product.cantidad === 0
                ? "bg-gray-400 cursor-not-allowed"
                // CAMBIO DE COLOR: bg-[#1DA4AC]
                : "bg-[#1DA4AC] hover:bg-[#38761D]"
              }`}
          >
            {product.cantidad === 0 ? "No Disponible" : "Solicitar Unidad"}
          </button>
        </div>
      ))}
    </div>
  );
}