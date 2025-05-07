// postgres.js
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
    await sequelize.sync();
    console.log("Database synced");
  } catch (err) {
    console.error("DB connection failed:", err);
  }
};

export { connection, userModel };
