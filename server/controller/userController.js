// Central controller that delegates to service functions for user operations

// Importing service functions
import { getallUser } from "./service/getUser.js";
import { postData } from "./service/postUser.js";
import { updateUser } from "./service/putUser.js";
import { deleteUser } from "./service/deleteUser.js"; 
import { getUser } from "./service/findAndCount.js"

// Re-export them for use in routes
export {
  getallUser,
  postData,
  updateUser,
  deleteUser,
  getUser
};
