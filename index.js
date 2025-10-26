const express = require('express');
const bodyParser = require('body-parser');
const MessagingResponse = require('twilio').twiml.MessagingResponse;

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post('/whatsapp', (req, res) => {
  const twiml = new MessagingResponse();
  const msg = twiml.message();

  const incoming = req.body.Body.toLowerCase();
  if (incoming.includes('status')) {
    msg.body('Project X is 80% complete. Next review on Monday.');
  } else {
    msg.body('Hi! Send "status" to get project updates.');
  }

  res.writeHead(200, { 'Content-Type': 'text/xml' });
  res.end(twiml.toString());
});

app.listen(3000, () => console.log('Bot running on port 3000'));