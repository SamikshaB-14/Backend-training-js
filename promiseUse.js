// Simulated async function using Promise
function fetchUserData(userId) {
    return new Promise((resolve, reject) => {
      console.log("Fetching user data...");
  
      setTimeout(() => {
        const users = {
          1: { id: 1, name: "Ram" },
          2: { id: 2, name: "Sham" }
        };
  
        const user = users[userId];
  
        if (user) {
          resolve(user); // successful
        } else {
          reject("User not found"); // error
        }
      }, 2000); // simulate 2 second delay
    });
  }
  
  // Using the promise
  fetchUserData(1)
    .then((user) => {
      console.log("User found:", user);
    })
    .catch((error) => {
      console.error("Error:", error);
    })
    .finally(() => {
      console.log("Finished trying to fetch user data.");
    });
  