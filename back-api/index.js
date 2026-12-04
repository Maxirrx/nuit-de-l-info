import express from 'express';
import { testConnection } from './db/itemDAO.js';

const app = express();
const port = 3000;

app.get('/items/:pageNumber', (req, res) => {
  const { pageNumber } = req.params;
  res.send(`Hello World! Page: ${pageNumber}`);
});

try{
    await testConnection();
}catch(err){
    console.error('Error connecting to the database:', err);
    throw err;
}


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});