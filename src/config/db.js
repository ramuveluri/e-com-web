const {MongoClient} = require("mongodb")

let db;

const connectDB = async()=>{ // async just holds the entire program until we get a result
    if (!process.env.MONGO_URI || !process.env.DB_NAME) {
    console.error("Missing database connection details in environment variables.");
    return;
}
const client = new MongoClient(process.env.MONGO_URI);
    await client.connect()
    db = client.db(process.env.DB_NAME);
    console.log("DB Connected")
} 

const getDB = ()=>db; 

module.exports = {
    connectDB,
    getDB
}