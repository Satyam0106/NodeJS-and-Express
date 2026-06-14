const express = require('express')

const router  = express.Router();
const {
    getNote , 
    createNote ,
    updateNote , 
    deleteNote} = require('../controller/notesControllers');

router.get('/' , getNote);
router.post('/create' , createNote);
router.put('/:id' , updateNote);
router.delete('/:id' , deleteNote);

module.exports = router;


