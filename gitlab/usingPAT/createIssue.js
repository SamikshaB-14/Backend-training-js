// PAT - Personal Access Token is your server’s "GitLab ID card" — it shows GitLab that your server has permission to do things like create issues.
// 
// When a user sends a request, the server listens for that and reads the issue title and description from the request. The server then 
// sends this data to GitLab’s API using a tool called Axios. Along with the data, it sends a special token that proves the server has 
// permission to create issues. GitLab checks the token, creates the new issue in the specified project, and sends back a response. 
// Finally, the server returns that response to the user. This whole process helps us automate issue creation without logging into GitLab 
// manually.

const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const GITLAB_TOKEN = 'glpat-Psq9ksvXBFF3yrFs_Cey';
const PROJECT_ID = '68457864';

app.post('/create-issue', async (req, res) => {
  const { title, description } = req.body;

  try {
    const response = await axios.post(
      `https://gitlab.com/api/v4/projects/${PROJECT_ID}/issues`,
      { title, description },
      {
        headers: {
          'Private-Token': GITLAB_TOKEN,
          'Content-Type': 'application/json',
        },
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(400).json({
      error: err.response?.data || 'Something went wrong',
    });
  }
});

app.listen(3000, () => console.log('API running at http://localhost:3000'));


/*
POST - http://localhost:3000/create-issue
{
  "title": "Sample bug",
  "description": "This is a test issue created via API"
}
*/