const mongoose = require("mongoose")

function connectToDB() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("connected to DB")
    })
    .catch(err =>{
        console.log("error connectin to DB")
        
    }
    )
}
module.exports = connectToDB