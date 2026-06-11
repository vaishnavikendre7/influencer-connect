const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const prisma = require('./src/prismaClient');
const authRoutes = require('./src/routes/authRoutes');
const campaignRoutes = require('./src/routes/campaignRoutes');
const applicationRoutes = require('./src/routes/applicationRoutes');
const messageRoutes = require('./src/routes/messageRoutes');
const agreementRoutes = require('./src/routes/agreementRoutes');
const analyticsRoutes = require('./src/routes/analyticsRoutes');
const profileRoutes = require('./src/routes/profileRoutes');
const contractRoutes = require('./src/routes/contractRoutes');
const progressRoutes = require('./src/routes/progressRoutes');
const paymentRoutes = require('./src/routes/paymentRoutes');

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/agreements', agreementRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/contracts', contractRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Influencer Connect Backend is running! 🚀' });
});

app.get('/test-db', async (req, res) => {
  try {
    await prisma.$connect();
    res.json({ message: 'Database connected successfully! ✅' });
  } catch (error) {
    res.status(500).json({ message: 'Database connection failed ❌', error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});