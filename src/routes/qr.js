const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { scan, getCodes, addCode, bulkGenerate } = require('../controllers/qrController');

router.post('/scan', auth, scan);
router.get('/codes', getCodes);
router.post('/add', addCode);
router.post('/bulk', bulkGenerate);

module.exports = router;
