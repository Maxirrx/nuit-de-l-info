import express from 'express';
import { getItems } from './db/itemDAO.ts'

const app = express();
const port = 3000;

app.get('/items/:pageNumber', async (req, res) => {
  const { pageNumber } = req.params;
  res.send(await getItems(pageNumber));
}); 

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});