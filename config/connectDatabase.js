const mongoose = require("mongoose");

const connectDatabase = () => {
    mongoose.connect(process.env.DB_URI).then((conn) => {
        console.log(`mongodb connected with server: ${conn.connection.host}`);
    })
        .catch((err) => {
            console.log(err);
        })
}
module.exports = connectDatabase;