require('dotenv').config({ path: 'backend/.env' });
const mongoose = require('mongoose');

(async () => {
  try {
    console.log('Using MONGODB_URI present:', !!process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    });
    console.log('CONNECT_OK');
    await mongoose.connection.close();
  } catch (err) {
    console.error('CONNECT_ERR', err.message);
    process.exit(1);
  }
})();
