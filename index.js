const express = require('express');
const Sentiment = require('sentiment');

const app = express();
const sentiment = new Sentiment();

app.use(express.json());

app.post('/analyze', (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });

    const result = sentiment.analyze(text);
    const label = result.score > 0 ? 'positive' : result.score < 0 ? 'negative' : 'neutral';

    res.json({
        text,
        label,
        score: result.score,
        comparative: result.comparative
    });
});

app.listen(3000, () => {
    console.log('Sentiment API running on http://localhost:3000');
});