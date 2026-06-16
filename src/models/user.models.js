const {ObjectId} = require("mongodb")
const {getDB} = require("../config/db.js")

const userCollections = () => {
    return getDB().collection("users")
}

const createUser = async(userData) =>{
    return await userCollections().insertOne(userData);
}

const getAllUsers = async ()=>{
    return await userCollections().find({}).toArray();
}

const getUserById = async(id)=>{
    return await userCollections().findOne({_id : new Object(id)})
}

const updateUser = async(id,data)=>{
    return await userCollections().updateOne({
        _id : new ObjectId(id),
    },
    {$set : data})
}

const deleteUser = async(id)=>{
    return await userCollections().deleteOne({_id : new Object(id)})
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser   
}