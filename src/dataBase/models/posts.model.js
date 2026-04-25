import { Model, Sequelize } from "sequelize";
import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export class PostModel extends Model{}

PostModel.init({

 id : {
        type : DataTypes.INTEGER,
        primaryKey : true ,
        autoIncrement : true , 
        allowNull : false , 
    },
    title : {
        type : DataTypes.STRING , 
        allowNull : false
    },
    content :{
        type : DataTypes.TEXT,
    },
    userId: {    //foreign key to users
        type:DataTypes.INTEGER,
        allowNull :false,
        references : {
            model : "Users" , 
            key:'id'
         } }

    },
    {  sequelize , 
        modelName : 'Post' , 
        tableName: 'Posts' , 
        timestamps : true , 
        paranoid :true 
})








// export const PostModel = sequelize.define("Posts" , {
//     id : {
//         type : DataTypes.INTEGER,
//         primaryKey : true ,
//         autoIncrement : true , 
//         allowNull : false , 
//     },
//     title : {
//         type : DataTypes.STRING , 
//         allowNull : false
//     },
//     content :{
//         type : DataTypes.TEXT,
//     },
//     userId: {    //foreign key to users
//         type:DataTypes.INTEGER,
//         allowNull :false,
//         references : {
//             model : "Users" , 
//             key:'id'
//         }

//     },

// },{
//     timestamps : true,   // createdAt , updatedAt


// }) 


