const express = require('express');
const router = express.Router();

// let tasks = [
//     {id:'1',title:'Running',status:'pending'},
//      {id:'2',title:'Cooking',status:'Done'},
//       {id:'3',title:'Studying',status:'pending'}
// ]

const Task=require('../models/task');



//GET API -HTTP Method (Create API Operation)
router.get('/',async(req,res)=>{
    const tasks =await Task.find();
    res.json(tasks);
});

router.get('/:id',async(req,res)=>{
    const task = await Task.findById(req.params.id);
    if(!task){
        return res.status(404).json({message: 'task not found'});  //404 status is used to object in not found
    }
    res.json(task);
});

//POST API -HTTP Method (Create API Operation)
router.post('/',async(req,res) => {
    const task = new Task(req.body);
    await task.save();
    
    
    res.json({
        message:'Task added',
        task
    });
});

//PUT API -HTTP Method (Create API Operation)
router.put('/:id',async(req,res)=>{
     const task= await Task.findByIdAndUpdate(
     req.params.id,
     req.body,
     {new : true}
     );
      if(!task){
         return res.status(404).json({message: 'task not found'});    
      }
     

      res.json({
        message:"task gort updated",
        task
      });
});

//DELETE API -HTTP Method (Create API Operation)
router.delete('/:id',async(req,res) =>{
   await Task.findByIdAndDelete(req.params.id);
     
   res.json({
        message :"Task deleted ",
    });
});
module.exports = router;