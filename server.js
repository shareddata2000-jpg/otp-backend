const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let users = [];

// Save User
app.post('/users', (req, res) => {

  const user = {
    id: Date.now(),
    name: req.body.name,
    phone: req.body.phone,
    code: req.body.code,
    date: new Date()
  };

  users.push(user);

  res.json({
    success: true,
    user
  });
});

// Get Users
app.get('/users', (req, res) => {
  res.json(users);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});