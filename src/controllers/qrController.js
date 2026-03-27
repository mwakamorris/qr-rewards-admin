const { v4: uuidv4 } = require('uuid');

exports.getCodes = async (req, res) => {
  try {
    const [codes] = await db.query('SELECT * FROM qr_codes ORDER BY id DESC');
    res.json(codes);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.addCode = async (req, res) => {
  try {
    const { code, score_value } = req.body;
    await db.query('INSERT INTO qr_codes (code, score_value) VALUES (?, ?)', [code, score_value]);
    res.json({ message: 'QR code added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Code already exists or server error' });
  }
};

exports.bulkGenerate = async (req, res) => {
  try {
    const { count = 10, score_value = 10 } = req.body;
    for (let i = 0; i < count; i++) {
      const code = `COKE-${uuidv4().substring(0, 8).toUpperCase()}`;
      await db.query('INSERT INTO qr_codes (code, score_value) VALUES (?, ?)', [code, score_value]);
    }
    res.json({ message: `${count} QR codes generated` });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
