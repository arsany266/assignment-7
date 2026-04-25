import { where } from "sequelize";
import { UserModel } from "../../dataBase/models/users.model.js";



export const signUp =async(req,res)=>{

const {name,email,password,role} = req.body

//ceck if user exist 
const  find = await UserModel.findOne({where:{email}})
if (find){
    return res.status(400).json({ message: "user already exist" })
}

const user = await  UserModel.create({
    name ,
    email , 
    password ,
    role
})
    return res.status(200).json({ user , message: "user added succesfuly" })

}


export const update = async (req , res) =>{
    console.log("arsnay");
    
    const {id} = req.params
    console.log(id);
    
    const {name , email , password , role} = req.body

    const find = await UserModel.findByPk(id) 
    if (!find){

    const  addedUser = await UserModel.create({ 
    name ,
    email  , 
    password ,
    role 
})

    return res.status(201).json({ addedUser ,  message: "user not found so created it" })
    }

    const [updateUser] = await UserModel.update({ 
    name ,
    email , 
    password ,
    role} , {where : {id : id}})

    return res.status(200).json({ message: "user updated succesfuly" })


}



export const find =async(req,res)=>{

    const {email} = req.query


   const  findUser = await UserModel.findOne({where:{email}})
    if (!findUser){
    return res.status(400).json({ message: "user not found" })

    }

    return res.status(200).json({ findUser , message: "was found" })



}






export const findByID =async (req,res)=>{
const {id} = req.params
const find = await UserModel.findByPk(id , {attributes : {exclude : ["role"]}})

if(!find){
return res.status(404).json({message: "user not found"})
}
return res.status(200).json({ find , message: "was found" })


}