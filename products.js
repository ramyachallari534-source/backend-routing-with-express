const express=require('express');
const router=express.Router();
router.get('/',(req,res)=>{
    res.json({products:['laptop','phone','tablet']});
});
router.get('/:id',(req,res)=>{
    res.json({ product:'product id ${req.params.id}'});
});
module.exports=router;