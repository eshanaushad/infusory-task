const express = require('express')

const modelController = require('../controllers/controllers')
const multerMiddleware = require('../middlewares/multer')

const router = express.Router()

router.post('/api/uploadmodels',multerMiddleware.single('file'),modelController.uploadModels)
router.get('/api/allmodels',modelController.getModels)
router.delete('/api/deletemodel/:id',modelController.deleteModels)

module.exports = router;