import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    precio: {
        type: Number,
        required: true,
        trim: true
    },
    categoria: {
        type: String,
        required: true,
        trim: true
    },
    fechaDeCreacion: {
        type: Date,
        required: true,
        default: Date.now
    }
});

const Producto = mongoose.model('Producto', productoSchema);
export default Producto;