//! Controllers only contain the logic (functions only) rather than any route or API type of shit 
//? Still have some doubts in the Path module 
const Notes = require('../model/notesModel.js/NOTES')

const getNotes = async (req , res)=>{
    const note = await Notes.find();
    try{
    console.log('The note have been fetched succesfully ')
    res.status(200).json(note);
    }
    catch(error){
    res.status(401).json({
        error:'There is an error fetching the Note',
    })
    }
}
const createNote = async(req,res)=>{
    try{
    const {content , title  } =req.body;
    if(!content || !title ){
       return res.status(400).json({
            message: "All fields are required"
            });
        }

    const newNote = await Notes.create({
        title ,
        content,
    });
    res.status(201).json({
        message: 'New book is added successfully ', 
    });
}
    catch(error){
         return res.status(500).json({
            message: 'There is something wrong with the server',
        });
    }
};
const updateNote = async(req, res)=>{
    try{
    const {id} = (req.params); //! MongoDb Id usually contains the String which cant be parsed as the ParseInt return the a integer in this case there is no return of the integer 
    const updatedNote = await Notes.findByIdAndUpdate( //! .findByIdAndUpdate is an mongoose fnc to srarch elements who have distinct  id
       title , 
       content
    );
    res.status(200).json(updatedNote);
    }
    //! MongoDB  ( not MongoDb but a node js library named mongoose) which is used to usually checks the id by taking the time of O(log n) 

    catch(error){
        res.status(500).json({
            message: 'Server Error'
        });
    }
}

const deleteNote = async(req, res)=>{
    try {
        const deletedNote = await findByIdAndDelete(
            id , 
            req.body, 
        );
        res.status(200).json({
            message: 'Book is successfully deleted ',
        })
    }
    catch(error){
        res.status(500).json({
            message : 'There is Server Issue please try again '
        })
    }
}


//! We usually use the models and its fuction to browse through the data when we are dealing with MongoDb 
//? But what in the case of Relational Database 

