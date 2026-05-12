const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');

// Auto-create uploads folder if not exists
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const upload = multer({ storage: storage });

const movieCtl = require('../controllers/movieControllers');

router.get('/', movieCtl.indexPage);
router.get('/add-movie', movieCtl.addMovie);
router.get('/view-movie', movieCtl.viewMovie);
router.get('/movie/:id', movieCtl.singleMovie);
router.post('/insert-movie', upload.fields([{ name: 'thumbnail' }, { name: 'banner' }]), movieCtl.insertMovie);
router.get('/edit-movie/:id', movieCtl.editMovie);
router.post('/update-movie/:id', upload.fields([{ name: 'thumbnail' }, { name: 'banner' }]), movieCtl.updateMovie);
router.get('/delete-movie/:id', movieCtl.deleteMovie);

module.exports = router;