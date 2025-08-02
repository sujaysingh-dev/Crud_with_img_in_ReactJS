const postController = require('../controllers/postControllers.js');
const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express();
const bodyParser = require('body-parser');

router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: true }));

router.use(express.static('public'));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../public')); // Fixed path.join()
    },
    filename: function (req, file, cb) {
        const name = Date.now() + '_' + file.originalname;
        cb(null, name); // Simplified callback usage
    }
});

const upload = multer({ storage: storage });

router.post('/register', upload.single('photo'), postController.register);
router.get('/login', postController.login);

module.exports = router;