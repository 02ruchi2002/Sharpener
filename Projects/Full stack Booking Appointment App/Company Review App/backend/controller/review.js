const db = require('../utils/db_connection')
const Review = require('../models/review')


const getAllReview = async(req,res) =>{
    console.log("inside get")
  try {
    const  allReview = await Review.findAll();
    
    res.status(200).json({
        message:'review fetched successfuly',
        data:allReview
    })
    
  } catch (error) {
    res.status(500).json({
        message:error
    })
  }
}



const addReview = async(req,res) =>{
    console.log("inside post")
    try {
        const {companyName,pros,cons,rating} = req.body
        const review = await Review.create({
           companyName:companyName,
           pros:pros,
           cons:cons,
           rating:rating
        })

        res.status(201).json({message:'review added successfuly'})
    } catch (error) {
        res.status(500).json({message:error})
    }
}



module.exports = {
   getAllReview,
   addReview
};