import express from 'express'
import { getProducto, deleteProducto, putProducto , postProducto, findProductoById } from '../controller/controller.js'

const router = express.Router();

router.get('/', getProducto);
router.delete('/:id', deleteProducto);
router.put('/:id', putProducto);
router.post('/', postProducto);
router.get('/:id', findProductoById)

export default router;