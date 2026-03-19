const express = require('express');
const postController =  require('../controllers/post.controller')
const multer = require('multer')
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

const upload = multer({storage : multer.memoryStorage()})


//admin
router.post('/create-post' , authMiddleware.authAdmin, upload.single('image'), postController.createPost )

router.delete('/delete-post/:id',authMiddleware.authAdmin,postController.deletePost)

router.put('/update-post/:id', authMiddleware.authAdmin, upload.single('image') , postController.updatePost)


//users
router.get('/', authMiddleware.isLoggedIn , postController.getAllPost )
router.get('/:id', authMiddleware.isLoggedIn , postController.getPostById )

module.exports = router;