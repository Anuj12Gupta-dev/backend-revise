const express = require('express');

const app = express() ;

app.use(express.json()) ;

const notes = [] ;

app.post('/notes' , (req,res)=>{
    notes.push(req.body)  ;
    console.log(req.body) ;
    res.status(201).json({
        messaage : "notes created"
    })
})

app.get('/notes', (req,res)=>{
    res.status(200).json(notes) ;
})

app.delete('/notes/:id',(req,res)=>{
    id = req.params.id ;
    
    delete notes[id]
    res.status(200).json(notes) ;
})

module.exports = app ;