const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getProfile,
  getLeaderboard,
  getScans,
  getRewards,
  addReward,
  redeemReward,
  getRedemptions,
  getAllRedemptions,
} = require('../controllers/userController');

router.get('/profile', auth, getProfile);
router.get('/leaderboard', getLeaderboard);
router.get('/scans', auth, getScans);
router.get('/rewards', getRewards);
router.post('/rewards', addReward);
router.post('/redeem', auth, redeemReward);
router.get('/redemptions', auth, getRedemptions);
router.get('/all-redemptions', getAllRedemptions);

module.exports = router;
