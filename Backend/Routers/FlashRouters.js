const express = require('express')
const {
    updateFlashCard,
    deleteFlashCard,
    getAllFlashCard,
    CreateFlashCard,
    getFlashCards

} = require('../Controllers/flashCardControllers')
const router = express.Router()
//this will get all the flash cards based on path /
router.get('/',getAllFlashCard)

// get a single card using the path /id
router.get('/:id',getFlashCards)

//create(POST) a new flashCard
router.post('/',CreateFlashCard)

//delete a flashcard using an id
router.delete('/:id',deleteFlashCard)

//update a single flashcard using an id
router.patch('/:id',updateFlashCard)

module.exports = router
