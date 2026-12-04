const connectDB = require("./src/config/db");

const startServer = async () => {
    await connectDB();

    // We will start Express after confirming DB connection.
};

startServer();


const app = require('./src/app')
const PORT = 3000;

app.listen(PORT,() => {
    console.log(`Sever running on port ${PORT}`)
});
