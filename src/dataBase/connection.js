import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("testc45", "root", "root", {
  host: "localhost",
  port: 3306,
  dialect: "mysql"
});

export const dataBaseConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};


export const syncTaples = async()=>{
try{
await sequelize.sync({alter:true , force : false})
console.log("taples synced");

}catch(error){
console.log("unable to sync" , error.message);

}
}

