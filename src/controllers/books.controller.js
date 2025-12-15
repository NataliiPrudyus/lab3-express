const { pool } = require('../db');

exports.getAll = async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM books ORDER BY id');
  res.json(rows);
};

exports.getOne = async (req, res) => {
  const { id } = req.params;
  const { rows } = await pool.query('SELECT * FROM books WHERE id=$1', [id]);
  rows[0] ? res.json(rows[0]) : res.status(404).json({ message: 'Not found' });
};

exports.create = async (req, res) => {
  const { title, author, year } = req.body;
  const { rows } = await pool.query(
    'INSERT INTO books(title, author, year) VALUES ($1,$2,$3) RETURNING *',
    [title, author, year]
  );
  res.status(201).json(rows[0]);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { title, author, year } = req.body;
  const { rowCount, rows } = await pool.query(
    'UPDATE books SET title=$1, author=$2, year=$3 WHERE id=$4 RETURNING *',
    [title, author, year, id]
  );
  rowCount ? res.json(rows[0]) : res.status(404).json({ message: 'Not found' });
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  const r = await pool.query('DELETE FROM books WHERE id=$1', [id]);
  r.rowCount ? res.status(204).end() : res.status(404).json({ message: 'Not found' });
};
