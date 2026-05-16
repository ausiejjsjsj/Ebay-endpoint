const express = require('express');
const crypto = require('crypto');
const app = express();

const VERIFICATION_TOKEN = process.env.VERIFICATION_TOKEN;
const ENDPOINT_URL = process.env.ENDPOINT_URL;

app.get('/', (req, res) => {
  const challengeCode = req.query.challenge_code;

  if (challengeCode) {
    const hash = crypto.createHash('sha256')
      .update(challengeCode + VERIFICATION_TOKEN + ENDPOINT_URL)
      .digest('hex');

    res.json({ challengeResponse: hash });
  } else {
    res.send('eBay deletion endpoint is running.');
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
