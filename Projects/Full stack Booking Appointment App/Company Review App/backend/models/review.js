const { DataTypes } = require('sequelize')
const sequelize = require('../utils/db_connection')

const Review = sequelize.define('review',{
    companyName:{
       type:DataTypes.STRING,
       allowNull:false
    },
    pros:{
        type:DataTypes.STRING,
        allowNull:false
    },
    cons:{
        type:DataTypes.STRING,
        allowNull:false
    },
    rating:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})

module.exports = Review;