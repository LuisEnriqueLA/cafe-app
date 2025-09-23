import Producto from '../models/Producto.js';

//Funcion asincoa para obtener los productos
export const getProducto = async (req, res) => {
    try {
        const findProducto = await Producto.find()
        res.status(200).json(findProducto);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//Funcion para crear los productos 
export const postProducto = async (req, res) => {
    try {
        //validar los datos
        const errores = validarDato(req.body, true);

        if(errores.length > 0){
            return res.status(400).json({ errores }) 
        }
        //crear un producto ya validado
        const makeProducto = await Producto.create(req.body);
        res.status(201).json(makeProducto) 
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//Funcion para actualizar los productos
export const putProducto = async (req, res) =>{
    try {
        //validar los datos
        const errores = validarDato(req.body, false);

        if(errores.length > 0){
            return res.status(400).json({ errores }) 
        }

        const updateProducto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if(!updateProducto){
            return res.status(404).json(`Producto no encontrado: ${req.params.id}`)
        }
        res.status(200).json(updateProducto)
    } catch (err) {
        res.status(500).json({Error: err})
    }
}

//Funcion para eliminar los productos
export const deleteProducto = async (req, res) => {
    try {
        const productDelete = await Producto.findByIdAndDelete(req.params.id);

        if(!productDelete){
            return res.status(404).json('Producto no encontrado ')
        }

        res.status(200).json('Producto eliminado ')
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//Funcion para buscar un producto segun su ID
export const findProductoById = async (req, res) => {
    try {
        const finderProduct = await Producto.findById(req.params.id);

        if(!finderProduct){
            return res.status(404).json({ msg: `Producto no encontrado: ${req.params.id}` });
        }

        res.status(200).json(finderProduct);
    } catch (err) {
        if (err.name === "CastError") {
            return res.status(400).json({ error: "ID inválido" });
        }
        res.status(500).json({ error: err.message });
    }

}

function validarDato (data, esPost) {
    const error = [];
    const mensajes = {
        nombre: "Nombre invalido (mínimo 3 caracteres)",
        precio: "Precio invalido (debe ser mayor o igual a 0)",
        categoria: "Categoria invalida (solo: bebida, postre, comida)"
    };


    if (esPost) {
        if (!data.nombre || data.nombre.length < 3) error.push(mensajes.nombre);
        if (data.precio === undefined || data.precio < 0) error.push(mensajes.precio);
        if (!data.categoria || !["bebida", "postre", "comida"].includes(data.categoria)) error.push(mensajes.categoria);
    } else {
        if (data.nombre !== undefined && data.nombre.length < 3) error.push(mensajes.nombre);
        if (data.precio !== undefined && data.precio < 0) error.push(mensajes.precio);
        if (data.categoria !== undefined && !["bebida", "postre", "comida"].includes(data.categoria)) error.push(mensajes.categoria);
    }

    return error;
}
