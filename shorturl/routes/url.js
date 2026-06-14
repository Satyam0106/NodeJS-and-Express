const express = require('express')
const router = express.Router();
const {handleGenerateNewShortURL}= require('../controller/url ')

//Now we have to make a post method tthat generates a new short URLand returns the shortened URL in the format exmaple.com,/random-id
router.post('/' , handleGenerateNewShortURL);
module.exports = router;
