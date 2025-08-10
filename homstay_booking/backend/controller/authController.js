const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  console.log("Received register request:", req.body);
  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'User already exists with this email.' });
    }
    const hashedPassword = await bcrypt.hash(password, 15);
    const user = await User.create({ name, email, password: hashedPassword });
    res.status(201).json({ message: 'User registered successfully.' });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ error: 'Registration failed. Try again later.' });
  }
};

//login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'invalid credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });



    res.json({
      token,
      user: {
        email: user.email,
      },
    });


  } catch (err) {
    res.status(400).json({ error: 'login failed' });
  }
};
//dashboard
exports.dashboard = (req, res) => {
  res.json({ message: "welcome dashboard" });
}