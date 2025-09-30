const Sakir =require('../config/Sakir')
const {DataTypes}= require('sequelize')
const user =require('../Models/user')
const Products =require('../Models/product')

const cart = Sakir.define('cart',{
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:1,
    }
})

//user maping with cart store a userid
user.hasMany(cart,{foreignKey:'userid'})
cart.belongsTo(user,{foreignKey:'userid'})


Products.hasMany(cart,{foreignKey:'productid'})
cart.belongsTo(Products,{foreignKey:'productid'})

module.export=cart