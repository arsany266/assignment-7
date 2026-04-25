import { Model } from "sequelize"
import { CommentModel } from "../../dataBase/models/comments.model.js"
import { PostModel } from "../../dataBase/models/posts.model.js"
import { UserModel } from "../../dataBase/models/users.model.js"
import { sequelize } from "../../dataBase/connection.js"


export const create = async(req,res)=>{
let {title , content , userId} = req.body
const createdPost =  PostModel.build({title , content , userId})
await createdPost.save()
return res.status(200).json({ createdPost , message: "post created succesfully" })
}


export const delet =async (req,res)=>{
    let {postId} = req.params
    let {userId} = req.body
const deletedPost = await PostModel.destroy({where:{id : postId , userId:userId}})
    if (deletedPost) {
        return res.status(200).json({ deletedPost , message: "post was deleted" })

    }
        return res.status(404).json({ message: "post not found or you are not authorized" })
}



export const getAllPosts =async (req,res)=>{

  const find = await PostModel.findAll({attributes : ['id' , 'title'] , include :[{
    model:UserModel , 
      attributes : ['id' , 'name']
  } , {
    model : CommentModel , 
    attributes : ['id' , 'content']
  }]}) 


        return res.status(200).json({ find , message: "posts was fouund" })



}



export const getAllPostsWithCounts =async (req,res)=>{


    const find = await PostModel.findAll({attributes : ['id' , 'title' , [sequelize.fn('COUNT',sequelize.col('comments.id')),'commentCount']],
        include : [{model:CommentModel , attributes : []}],
        group : ['post.id']
        
})

        return res.status(200).json({ find , message: "posts was fouund" })


}


