import { getUserModel } from "../../postgres/postgres.js";

export const updateUser = async (req, res) => {
    const id = req.params.id;  // ID of user to update
    const { name, city, education } = req.body;  // New data to update
  
    try {
      const userModel = getUserModel();
  
      const [updatedRows] = await userModel.update(
        { name, city, education },  // New values
        { where: { id } }           // Where clause
      );
  
      if (updatedRows === 0) {
        return res.status(404).json({ message: "User not found or no changes made." });
      }
  
      return res.status(200).json({ message: "User updated successfully!" });
    } catch (error) {
      console.log(error);
      return res.status(500).json("Error occurred while updating the user data.");
    }
  }


/*
PUT - http://localhost:8000/putUser/3

{
   "id": 3,
    "name": "Apsara",
    "city": "Pandarput",
    "education": "B.Arch",
    "createdAt": "2025-05-07T09:00:00.000Z",
    "updatedAt": "2025-05-07T09:00:02.000Z"
}
*/