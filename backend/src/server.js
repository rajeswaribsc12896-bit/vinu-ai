import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cartoonRoutes from './routes/cartoon.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/generated-images', express.static('generated-images'));
app.use('/generated-clips', express.static('generated-clips'));
app.use('/generated-audio', express.static('generated-audio'));
app.use('/generated-videos', express.static('generated-videos'));

app.use('/api/cartoon', cartoonRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Vinu AI Cartoon Generator Backend' });
});

app.listen(PORT, () => {
  console.log(`🐘 Vinu AI Backend running on port ${PORT}`);
});
