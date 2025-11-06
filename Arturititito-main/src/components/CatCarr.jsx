import React, { useState } from "react";
import camara from "../assets/camara.png";
import microfono from "../assets/microfono.png";
import correa from "../assets/correa.png";
import lente from "../assets/lente.png";
import tripie from "../assets/tripie.png";
import Catalogo from "./catalogo";
import Carrito from "./carrito";
import AgregarProducto from "./AgregarProducto";

export default function CatCarr() {
  const [products, setProducts] = useState([
    { id: 1, nombre: "Cámara", descripcion: "Cámara profesional", src: camara, cantidad: 3 },
    { id: 2, nombre: "Micrófono", descripcion: "Micrófono de alta calidad", src: microfono, cantidad: 2 },
    { id: 3, nombre: "Correa", descripcion: "Correa para cámara", src: correa, cantidad: 5 },
    { id: 4, nombre: "Lente", descripcion: "Lente para cámara", src: lente, cantidad: 3 },
    { id: 5, nombre: "Tripié", descripcion: "Tripié resistente", src: tripie, cantidad: 3 },
  ]);

  const [cart, setCart] = useState([]);

  // ➕ Agregar producto al carrito (Solicitar Unidad)
  const addToCart = (product) => {
    if (product.cantidad > 0) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, cantidad: p.cantidad - 1 } : p
        )
      );

      const existe = cart.find((item) => item.id === product.id);
      if (existe) {
        setCart(
          cart.map((item) =>
            item.id === product.id
              ? { ...item, cantidad: item.cantidad + 1 }
              : item
          )
        );
      } else {
        setCart([...cart, { ...product, cantidad: 1 }]);
      }
    }
  };

  // ➖ Retirar producto del carrito (Devolver Stock)
  const removeFromCart = (product) => {
    const existe = cart.find((item) => item.id === product.id);
    if (existe) {
      if (existe.cantidad === 1) {
        setCart(cart.filter((item) => item.id !== product.id));
      } else {
        setCart(
          cart.map((item) =>
            item.id === product.id
              ? { ...item, cantidad: item.cantidad - 1 }
              : item
          )
        );
      }

      // Devolver stock al catálogo
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, cantidad: p.cantidad + 1 } : p
        )
      );
    }
  };

  // 🆕 Agregar nuevo producto al catálogo
  const handleAddProduct = (nuevoProducto) => {
    setProducts((prev) => [...prev, nuevoProducto]);
  };

  return (
    <div>
      <AgregarProducto onAddProduct={handleAddProduct} />
      <Catalogo products={products} onAddToCart={addToCart} />
      <Carrito cart={cart} onRemoveFromCart={removeFromCart} />
    </div>
  );
}