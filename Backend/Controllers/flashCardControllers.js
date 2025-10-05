const mongoose = require('mongoose')
const flashCard = require('../DB_Model/model.js')

//get all my flashCards

const getAllFlashCard = async (req,res) =>{
    const flashCards = await flashCard.find({}).sort({createdAt:-1})

    // if able get it and json the response
    res.status(200).json(flashCards)
}
const getFlashCards = async (req,res) =>{
    const {id} = req.params

    //this checks if id is a vaild type id of mongoose
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"No such flashCard"})

    }

    //this is getting the flashcard with that id
    const flashcard = await flashCard.findById(id)


    //this checks that it does not return a null
    if (!flashcard){
        return res.status(404).json({error:"No such flashCard"})
    }


    //if all good
    res.status(200).json(flashcard)

}

// create a new flashCard

const CreateFlashCard = async (req,res) =>{

    const {Front,Back} = req.body

    try{
        const flashcard =  await flashCard.create({Front,Back})
            res.status(200).json(flashcard)

    }catch (error){
        res.status(400).json({error:error})
    }

}

const deleteFlashCard = async (req,res) =>{
    const {id} = req.params
    //this checks if id is a vaild type id of mongoose
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:" Not Valid type id"})

    }
    const flashcard = await flashCard.findOneAndDelete({_id:id})

    if(!flashcard){
        return res.status(404).json({error:"No such flashcard"})
    }
    res.status(200).json(flashcard)
}
const updateFlashCard = async (req,res) =>{
    const {id} = req.params
    if(!mongoose.Type.ObjectId.isValid(id)){
        res.status(400).json({error:"not valid type id"})
    }
    const f = await flashCard.findByIdAndUpdate(id,
        {...req.body},
        {new:true}
    );
    if(!f){
        return res.status(404).json({error:"No such Workout"})

    }
    res.status(200).json(f)

}

module.exports = {
    updateFlashCard,
    deleteFlashCard,
    getAllFlashCard,
    CreateFlashCard,
    getFlashCards
}
