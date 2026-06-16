const userService = require("../services/user.service")

const createUser = async(req,res)=>{
    try{
        const result = await userService.createUser(req.body)
        res.status(201).json({
            success: true,
            data : result
        })
    }
    catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}

const getAllUsers = async(req,res)=>{
  try{
   const users =  await userService.getAllUsers()
   return res.status(201).json({
    success:true,
    data : users
   })
}
catch(error)
{
    res.status(500).json({
        success:false,
        message : error.message
    })
}
}

const getUserById = async(req,res)=>{
  try{
   const user =  await userService.getUserById(req.params.id)
   return res.status(201).json({
    success:true,
    data : user
   })
}
catch(error)
{
    res.status(500).json({
        success:false,
        message : error.message
    })
}
}

const updateUser = async(req,res)=>{
  try{
   const user =  await userService.updateUser(req.params.id,req.body)
   return res.status(201).json({
    success:true,
    data : user
   })
}
catch(error)
{
    res.status(500).json({
        success:false,
        message : error.message
    })
}
}

const deleteUser = async(req,res)=>{
  try{
   const user =  await userService.deleteUser(req.params.id)
   return res.status(201).json({
    success:true,
    message : "user deleted succesfully"
   })
}
catch(error)
{
    res.status(500).json({
        success:false,
        message : error.message
    })
}
}

module.exports = {
    createUser,
    getUserById,
    getAllUsers,
    updateUser,
    deleteUser
}