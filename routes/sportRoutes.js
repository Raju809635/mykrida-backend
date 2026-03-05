const router = require('express').Router();
const { listSports, getSport } = require('../controllers/sportController');

router.get('/', listSports);
router.get('/:id', getSport);

module.exports = router;
