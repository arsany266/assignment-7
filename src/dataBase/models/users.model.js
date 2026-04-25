import { Sequelize } from "sequelize";
import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

export const UserModel = sequelize.define("Users" , {
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true ,
        autoIncrement : true , 
        allowNull : false , 
    },
    name : {
        type : DataTypes.STRING , 
        allowNull : false
    },
    email :{
        type : DataTypes.STRING,
        unique : true , 
        allowNull : false , 
        validate: {
            isEmail:true,
             
        }

    },
    password: {
        type:DataTypes.STRING,
        allowNull :false,
        validate:{
            checkPasswordLength(value){
                if(value <= 6){
                    throw new Error ("password must be greater than 6")
                }
            }
        }
    },
    role : {
        type : DataTypes.ENUM,
        values : ["user" , "admin"]
    } , 

},{
    timestamps : true,   // createdAt , updatedAt
    hooks : {
        beforeCreate : (user)=>{
            if (user.name.legth <=2) {
                throw new Error ('name must be greater than 2 cahrachters')
            }
        }
    }

}) 


