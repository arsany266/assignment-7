import { Op, where } from "sequelize"
import { CommentModel } from "../../dataBase/models/comments.model.js"

export const createBulk =async (req,res)=>{
let comments = req.body

const addedcomment = await CommentModel.bulkCreate(comments)
return res.status(200).json({ addedcomment , message: "comments was added" })
}


export const updateByID =async(req,res)=>{

    let {commentsId} = req.params
    let { userId ,content} = req.body

    

    const [updatedComments] = await CommentModel.update({content} , { where : {id: commentsId , userId : userId}})

    if (updatedComments === 0){

        const exist = await CommentModel.findByPk(commentsId);
        
        if (!exist) {   
           return res.status(404).json({message : 'comment not found'})
        }
        return res.status(403).json({message : 'you are not authorized to edit'})
    }



    return res.status(200).json({message : 'comment updated'})

}


export const findOrCreate = async (req,res)=>{
    let {content , userId  , postId} = req.body


    let find = await  CommentModel.findCreateFind({where: {content ,userId , postId} , defaults : {content , userId , postId}})
    
       return res.status(200).json({find  , message : 'comment restore'})
    


}


export const search = async (req,res) => {

    let {content} = req.query
    console.log(content);
    
    let comments = await CommentModel.findAll({where : {content : {[Op.like] : `%${content}%`}}})
    if (comments.length === 0) {
        return res.status(404).json({message : 'no comments found'})
    }
    let Count = await CommentModel.count({where : {content : {[Op.like] : `%${content}%`}}})
    return res.status(200).json({ Count , comments , message : 'search result'})

}

export const newest = async (req,res) => {

    let {postId} = req.params   
    let comment = await CommentModel.findOne({where : {postId} ,limit:3, order : [['createdAt' , 'DESC']]})  
    
    if (!comment) {
        return res.status(404).json({message : 'no comments found'})
    }
    return res.status(200).json({ comment , message : 'newest comment'})

}

export const getCommentDetails = async (req,res) => {

    let {id} = req.params   
    let comment = await CommentModel.findByPk(id , {include : ['user' , 'post']})
    if (!comment) {
        return res.status(404).json({message : 'no comments found'})
    }
    return res.status(200).json({ comment , message : 'comment details'})

}


