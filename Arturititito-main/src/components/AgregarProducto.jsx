import React, { useState } from "react";

export default function AgregarProducto({ onAddProduct }) {
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [cantidad, setCantidad] = useState("");
    const [imagen, setImagen] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = () => setImagen(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!nombre || !descripcion || !cantidad || !imagen) {
            alert("Por favor, complete todos los campos y adjunte una imagen para proceder con el registro.");
            return;
        }

        const nuevoProducto = {
            id: Date.now(),
            nombre,
            descripcion,
            cantidad: parseInt(cantidad),
            src: imagen,
        };

        onAddProduct(nuevoProducto);

        // limpiar
        setNombre("");
        setDescripcion("");
        setCantidad("");
        setImagen(null);
        setMostrarFormulario(false);
    };

    // Paleta Ajustada:
    // Color Ojos Reze (Principal/Oscuro): #1DA4AC
    // Verde Medio (Secundario/Claro): #38761D (Manteniendo el contraste previo)

    return (
        <div className="text-center mb-6">
            {/* Botón principal */}
            {!mostrarFormulario && (
                <button
                    onClick={() => setMostrarFormulario(true)}
                    // CAMBIO DE COLOR: bg-[#1DA4AC]
                    className="bg-[#1DA4AC] hover:bg-[#38761D] text-white px-4 py-2 rounded-lg font-bold transition"
                >
                    ➕ Registrar Nuevo Producto
                </button>
            )}

            {/* Formulario */}
            {mostrarFormulario && (
                <form
                    onSubmit={handleSubmit}
                    // CAMBIO DE COLOR: bg-[#38761D] (Se mantiene este color para el fondo del formulario para asegurar contraste con los botones internos)
                    className="bg-[#38761D] text-white p-6 rounded-lg shadow-md max-w-md mx-auto mt-4"
                >
                    <h2 className="text-xl font-bold mb-3">Formulario de Registro de Producto</h2>

                    <div className="flex flex-col gap-3">
                        <input
                            type="text"
                            placeholder="Nombre del Artículo"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="p-2 rounded text-black"
                        />
                        <input
                            type="text"
                            placeholder="Descripción Detallada"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="p-2 rounded text-black"
                        />
                        <input
                            type="number"
                            placeholder="Cantidad en Inventario"
                            value={cantidad}
                            onChange={(e) => setCantidad(e.target.value)}
                            className="p-2 rounded text-black"
                        />

                        {/* Área de selección de imagen */}
                        <div
                            className="border-2 border-solid border-white p-4 rounded cursor-pointer"
                            onClick={() => document.getElementById("fileInput").click()}
                        >
                            {imagen ? (
                                <img
                                    src={imagen}
                                    alt="Vista previa de la imagen"
                                    className="mx-auto w-32 h-32 object-cover rounded"
                                />
                            ) : (
                                <p className="text-sm">Haga clic aquí para **Seleccionar** la imagen del dispositivo</p>
                            )}
                            <input
                                id="fileInput"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>

                        {/* Botones */}
                        <div className="flex justify-between mt-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setMostrarFormulario(false);
                                    setNombre("");
                                    setDescripcion("");
                                    setCantidad("");
                                    setImagen(null);
                                }}
                                className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded transition"
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                // CAMBIO DE COLOR: bg-[#1DA4AC]
                                className="bg-[#1DA4AC] hover:bg-[#38761D] px-3 py-1 rounded font-bold transition"
                            >
                                Registrar
                            </button>
                        </div>
                    </div>
                </form>
            )}
        </div>
    );
}