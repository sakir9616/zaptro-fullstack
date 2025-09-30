// const cors = require('cors');
// const express = require('express');
// const Sakir = require('./config/Sakir') 

// const userroutes = require('./Routes/user')

// const app = express();

// app.use(express.json());
// app.use(cors());
// app.use('/api',userroutes)

// Sakir.sync({force:false})

//  try{
//     console.log('databse syn succfull')
//  }
// catch(error){
//     console.log('error')
// }
// app.listen(8000,()=>
//     console.log("server running a port number 8000")
// )
const cors = require('cors');
const express = require('express');
const Sakir = require('./config/Sakir');
const userroutes = require('./Routes/user');

const app = express();
app.use(express.json());
app.use(cors());
app.use('/api', userroutes);

// ✅ Use async function
async function startServer() {
    try {
        await Sakir.sync({ force: false });
        console.log('✅ Database sync successful');

        app.listen(8000, () => {
            console.log("🚀 Server running at port number 8000");
        });
    } catch (error) {
        console.error('❌ Database sync failed:', error.message);
    }
}

startServer();
