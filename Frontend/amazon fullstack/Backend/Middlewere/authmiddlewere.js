const jwt = require('jsonwebtoken');
require('dotenv').config();
//(token generate and check) install -> npm i jsonwebtoken
// (for access a .env file) install -> npm i dotenv

const ans = function(req,res,next){

    const autheader = req.headers['authorization'];
    if(!autheader)
        return res.status(401).json({Message:"no token find"});

    const parts = autheader.split(' ');
    if(parts.length!=2){
        return res.status(401).json({Message:"no token find"});
    }
    const sc = parts[0];
    const token = parts[1];

    if(!/^Bearer$/i.test(sc)){
        return res.status(401).json({Mesaage:"no token find"});
    }

    jwt.verify(token,process.env.JWT_SECRET,(err,decode)=>{
        if(err){
            return res.status(401).json({Message:"token not mateched"});
        }
        req.userId = decode.id;
        next();
    });
};

module.exports = ans