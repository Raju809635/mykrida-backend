const router = require('express').Router();
const { listNews } = require('../controllers/newsController');

router.get('/', listNews);

module.exports = router;
