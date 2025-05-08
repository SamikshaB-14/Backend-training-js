import { getUserModel } from "../postgres/postgres.js";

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

export const postData = async (req, res) => {
  const { name, city, education } = req.body;
  try {
    const userModel = getUserModel();
    const user = await userModel.findOne({ where: { name } });
    if (!user) {
      await userModel.create(req.body);
      return res.status(201).json({ message: "User added successfully!" });
    }
    return res.status(200).json({ message: "User with the given name already exists!" });
  } catch (error) {
    console.log(error);
    return res.status(500).json("Error occurred!");
  }
};
