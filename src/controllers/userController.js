exports.getAllRedemptions = async (req, res) => {
  try {
    const [redemptions] = await db.query(
      `SELECT rd.id, u.name as user_name, u.email as user_email,
              r.name as reward_name, rd.points_spent, rd.redeemed_at
       FROM redemptions rd
       JOIN users u ON rd.user_id = u.id
       JOIN rewards r ON rd.reward_id = r.id
       ORDER BY rd.redeemed_at DESC`
    );
    res.json(redemptions);
  } catch (error) {
    console.error('getAllRedemptions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
