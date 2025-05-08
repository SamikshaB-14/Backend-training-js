import { getUserModel } from "../../postgres/postgres.js";

export const postData = async (req, res) => {
    const { name, city, education } = req.body;
    try {
      const userModel = getUserModel();
  
      console.log("It's in post method")
      const user = await userModel.findOne({ where: { name } });
      if (!user) {
        console.log("It's if method of post.")
        await userModel.create(req.body);
        return res.status(201).json(user,{ message: "User added successfully!" });
      }
      console.log("It's if/else method of post.")
      return res.status(200).json({ message: "User with the given name already exists!" });
    } catch (error) {
      console.log("It's here!")
      console.log(error);
      return res.status(500).json("Error occurred!");
    }
  };
  
/*
PUT - http://localhost:8000/putUser/3

{
   "id": 3,
    "name": "Apeksha",
    "city": "Gwalior",
    "education": "B.Sc",
    "createdAt": "2025-05-07T09:00:00.000Z",
    "updatedAt": "2025-05-07T09:00:02.000Z"
}
*/