import express from "express";
import { default as  userRoutes} from "./modules/user/user.controller.js"
import {default as postRouts} from "./modules/posts/posts.controller.js"
import {default as commentsRoutes} from "./modules/comments/comments.controller.js"

import {dataBaseConnection, syncTaples} from "./dataBase/connection.js";
import { UserModel } from "./dataBase/models/users.model.js";
import { PostModel } from "./dataBase/models/posts.model.js";
import { CommentModel } from "./dataBase/models/comments.model.js";


UserModel.hasMany(PostModel , {
  foreignKey : 'userId',
  onDelete : ' CASCADE',
  onUpdate : 'CASCADE'
})
PostModel.belongsTo(UserModel , {foreignKey:'userId'})

PostModel.hasMany(CommentModel)
CommentModel.belongsTo(PostModel)



export const bootstrap =async () => {
  const app = express();
  
  app.use(express.json())

  await dataBaseConnection()
  await syncTaples()
  app.use("/users" , userRoutes)
  app.use("/posts",postRouts)
  app.use("/comments",commentsRoutes)





    app.get("/",(req,res) =>{
        res.json({message : "hello from app controller"})
    })

  app.listen(3000, () => {
    console.log(" server is runnong on port 3000");
  });

};
