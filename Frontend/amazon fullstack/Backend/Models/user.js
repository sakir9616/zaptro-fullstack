const Sakir = require('../config/Sakir')
const{DataTypes}=require('sequelize')
const user=Sakir.define("user",{
    name:{
    type:DataTypes.STRING,
   allowNull:false
},
email:{
    type:DataTypes.STRING,
allowNull:false,
unique:true
},
password:{
    type:DataTypes.STRING,
allowNull:false
},
mobilenumber:{
    type:DataTypes.STRING,
allowNull:false
},


});
user.sync({force:false})
try{
    console.log('user table database syn succesfull')
}
catch(err){
    console.log('error',err)
}
module.exports= user
