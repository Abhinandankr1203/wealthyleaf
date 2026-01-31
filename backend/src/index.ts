
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import authRouter from './routes/auth.js';

import investmentsRouter from './routes/investments.js';

import investorRouter from './routes/investor.js';

import brokerRouter from './routes/broker.js';

import adminRouter from './routes/admin.js';

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRouter);
app.use('/api/investments', investmentsRouter);
app.use('/api/investor', investorRouter);
app.use('/api/broker', brokerRouter);
app.use('/api/admin', adminRouter);

app.get('/', (req, res) => {
  res.send('WealthyLeaf API is running!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
