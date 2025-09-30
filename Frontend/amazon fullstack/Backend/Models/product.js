// const { default: Products } = require("../../../Frontend/src/pages/Products");
const Sakir = require(`../config/Sakir`)
const{DataTypes}=require(`sequelize`)
const  product=Sakir.define(" product",{
name:{
    type:DataTypes.STRING,
   allowNull:false
},
description:{
    type:DataTypes.STRING,
allowNull:false,

},
title:{
    type:DataTypes.STRING,
allowNull:false,
unique:true
},
price:{
    type:DataTypes.INTEGER,
allowNull:false
},
discount:{
    type:DataTypes.INTEGER,
allowNull:true
},
stock:{
    type:DataTypes.INTEGER,
allowNull:false
},
images:{
    type:DataTypes.STRING,
allowNull:false
},
categary:{
    type:DataTypes.STRING,
allowNull:false
},


});
product.sync({force:false})
try{
    console.log('user table database syn succesfull')
}
catch(err){
    console.log('error',err)
}
module.exports= product 
