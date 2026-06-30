import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import pkg from 'pg';
const { Pool } = pkg;

const app = express();
app.use(express.json());
app.use(express.static('public'));

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT
});

app.get('/api/calculations', async (req, res) => {
  const result = await pool.query('SELECT * FROM calculations ORDER BY id DESC');
  res.json(result.rows);
});

app.post('/api/calculations', async (req, res) => {
  const { expression, result } = req.body;

  const inserted = await pool.query(
    'INSERT INTO calculations (expression, result) VALUES ($1, $2) RETURNING *',
    [expression, result]
  );

  res.json(inserted.rows[0]);
});
app.delete('/api/calculations/:id', async (req, res) => {
  const id = req.params.id;

  await pool.query('DELETE FROM calculations WHERE id = $1', [id]);

  res.json({ message: 'deleted', id });
});


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
