const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Import routes (each method in separate file)
app.use('/users', require('./routes/getUsers'));
app.use('/users', require('./routes/postUsers'));
app.use('/users', require('./routes/putUsers'));
app.use('/users', require('./routes/patchUsers'));
app.use('/users', require('./routes/deleteUsers'));

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
