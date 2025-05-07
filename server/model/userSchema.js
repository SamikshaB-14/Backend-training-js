import { DataTypes } from "sequelize"; 

export const createUserModel = async(sequelize) => {

    const user = sequelize.define('user', {
        name:{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true
        },
        city: {
            type:DataTypes.STRING,
            allowNull:false
        },
        education:{
            type:DataTypes.STRING,
            allowNull:false
        }
    });
    return user;
}