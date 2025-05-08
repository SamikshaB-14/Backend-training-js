import { Sequelize } from "sequelize";
import { createUserModel } from "../model/userSchema.js";

const sequelize = new Sequelize("postgres", "postgres", "postgres", {
  host: "localhost",
  dialect: "postgres",
});

let userModel = null;

const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection established");
    userModel = await createUserModel(sequelize);
    console.log("Database synced");
  } catch (err) {
    console.error("DB connection failed:", err);
  }
};

const getUserModel = () => {
  if (!userModel) throw new Error("Model not initialized");
  return userModel;
};

export { connection, getUserModel };
