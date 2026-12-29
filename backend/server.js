import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('Server is ready');
});

console.log('MONGO_URI:', process.env.MONGO_URI);

app.listen(5001, () => {
  console.log('Server started at http://localhost:5001');
});
