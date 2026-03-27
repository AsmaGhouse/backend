const express = require('express');
const app = express();
const router = express.Router();
router.route('/products').get((req, res) => res.send('OK'));
app.use('/api/v1', router);
app.listen(8001, () => {
    console.log('Listening 8001');
});
