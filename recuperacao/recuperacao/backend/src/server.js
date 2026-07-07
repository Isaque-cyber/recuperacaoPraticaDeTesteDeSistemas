import express from 'express';
import cors from 'cors';
import taskRoutes from './routes/task.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', taskRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Backend rodando na porta ${PORT}`);
});

export default app; 