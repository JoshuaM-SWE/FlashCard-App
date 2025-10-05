

const mongoose = require('mongoose')

const Schema  =  new mongoose.Schema({
    Front: {
        type:String,
        require:true
    },
    Back:{
        type:String,
        require:true
    }
},{timestamps:true})

const flashCard = mongoose.model('flashCard',Schema)
module.exports = flashCard


