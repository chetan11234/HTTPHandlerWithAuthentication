import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com/";

// HINTs: Use the axios documentation as well as the video lesson to help you.
// https://axios-http.com/docs/post_example
// Use the Secrets API documentation to figure out what each route expects and how to work with it.
// https://secrets-api.appbrewery.com/

//TODO 1: Add your own bearer token from the previous lesson.
const yourBearerToken = "0b4fbe1a-c186-43f7-a084-6525d906e8b1";

app.use(bodyParser.urlencoded({ extended: true }));



app.get("/", async (req, res) => {
  res.render("index.ejs", { content: "Waiting for data..." });
});

app.post("/get-secret", async (req, res) => {
  try {
    const searchId = req.body.id;
    const response = await axios({
      method: "get",
      url: `secrets/${searchId}`,
      baseURL: API_URL,

      headers: { Authorization: `Bearer ${yourBearerToken}` }
    });
    res.render("index.ejs", { content: JSON.stringify(response.data) });
  } catch (error) {
    console.log(`Error in fetching the activity by token : ${error.message}`);
  }
  // TODO 2: Use axios to POST the data from req.body to the secrets api servers.
});

app.post("/post-secret", async (req, res) => {
  try {
    const userSecret = req.body.secret;
    const userScore = req.body.score;
    const response = await axios({
      baseURL: API_URL, url: "secrets",
      method: "post",
      data: {
        secret: userSecret,
        score: userScore
      },
      headers: {
        Authorization: `Bearer ${yourBearerToken}`
      }
    });
    res.render("index.ejs", { content: JSON.stringify(response.data) });

  } catch (error) {
    console.log("Error in posting the data to the api's server" + error.message);
  }
});

app.post("/put-secret", async (req, res) => {

  try {
    const searchId = req.body.id;
    const userSecret = req.body.secret;
    const userScore = req.body.score;
    const response = await axios({
      method: 'put',
      baseURL: API_URL,
      url: `secrets/${searchId}`,
      headers: {
        Authorization: `Bearer ${yourBearerToken}`
      },
      data: {
        secret: userSecret,
        score: userScore
      }
    });
    res.render("index.ejs", { content: JSON.stringify(response.data) });
  } catch (error) {
    console.log("Error in put while sending request to another API's server");
    res.render("index.ejs", { content: JSON.stringify(error.message) });
  }
  // TODO 3: Use axios to PUT the data from req.body to the secrets api servers.
});

app.post("/patch-secret", async (req, res) => {
  try {
    const searchId = req.body.id;
    const userSecret = req.body.secret;
    const userScore = req.body.score;
    const response = await axios({
      method: 'patch',
      baseURL: API_URL,
      url: `secrets/${searchId}`,
      headers: {
        Authorization: `Bearer ${yourBearerToken}`
      },
      data: {
        secret: userSecret,
        score: userScore
      }
    });
    res.render("index.ejs", { content: JSON.stringify(response.data) });
  } catch (error) {
    console.log("Error in put while sending request to another API's server");
    res.render("index.ejs", { content: JSON.stringify(error.message) });
  }

  // TODO 4: Use axios to PATCH the data from req.body to the secrets api servers.
});

app.post("/delete-secret", async (req, res) => {
  try {
    const searchId = req.body.id;
    const response = await axios({
      method: 'delete',
      baseURL: API_URL,
      url: `secrets/${searchId}`,
      headers: {
        Authorization: `Bearer ${yourBearerToken}`
      }
    });
    res.render("index.ejs", { content: JSON.stringify(response.data) });
  } catch (error) {
    console.log("Error in put while sending request to another API's server");
    res.render("index.ejs", { content: JSON.stringify(error.message) });
  }
  // TODO 5: Use axios to DELETE the item with searchId from the secrets api servers.
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
