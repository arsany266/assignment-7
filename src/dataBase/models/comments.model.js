import { Model, Sequelize } from "sequelize";
import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export class CommentModel extends Model{}

CommentModel.init({

 id : {
        type : DataTypes.INTEGER,
        primaryKey : true ,
        autoIncrement : true , 
        allowNull : false , 
    },
    content :{
        type : DataTypes.TEXT,
    },
    postId: {    //foreign key to users
        type:DataTypes.INTEGER,
        allowNull :false,
        references : {
            model : "Posts" , 
            key:'id'
         } },

    userId: {    //foreign key to users
        type:DataTypes.INTEGER,
        allowNull :false,
        references : {
            model : "Users" , 
            key:'id'
         } }

    },
    {  sequelize , 
        modelName : 'comments' , 
        tableName: 'comments' , 
        timestamps : true
})









