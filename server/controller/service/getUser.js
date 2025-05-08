import { getUserModel } from "../../postgres/postgres.js";

export const getallUser = async (req, res) => {
    console.log("GET method in controller");
    try {
      const userModel = getUserModel();
      const users = await userModel.findAll();
      if (users.length === 0) {
        return res.status(200).json("There's nothing in table");
      }
      return res.status(200).json(users);
    } catch (error) {
      console.log(error);
      return res.status(500).json("Some error occurred!");
    }
  };

/*
GET - http://localhost:8000/getAll
*/