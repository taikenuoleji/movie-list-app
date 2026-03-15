const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let movies = [
  { id: 1, title: '流浪地球', watched: false },
  { id: 2, title: '甄嬛传', watched: true }
];

// 获取所有电影
app.get('/movies', (req, res) => {
  res.json(movies);
});

// 添加
app.post('/movies', (req, res) => {
  const newMovie = {
    id: Date.now(),
    title: req.body.title,
    watched: false
  };
  movies.push(newMovie);
  res.json(newMovie);
});

// 切换已看/未看
app.patch('/movies/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => m.id === id);
  if (movie) movie.watched = !movie.watched;
  res.json({ success: true });
});

// 删除
app.delete('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  movies = movies.filter(m => m.id !== id);
  res.json({ success: true });
});

app.listen(4000, () => {
  console.log('后端已启动：http://localhost:4000');
});