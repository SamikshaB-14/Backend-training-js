import { getUserModel } from "../../postgres/postgres.js";

export const deleteUser = async(req, res) => {
    let id = req.params.id;
    try {
      const userModel = getUserModel();
  
      const user = await userModel.findOne({where : {id}});
      if(id == null) {
        return res.status(404).json({message: "id not found"});
      }
      await user.destroy();
      return res.status(200).json({message:"User deleted"});
    } catch (error) {
      console.log(error);
      return res.status(500).json({"error" : "internal server error!"});
    }
  }

// DELETE - http://localhost:8000/deleteUser/3