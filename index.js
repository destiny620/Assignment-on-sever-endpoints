import express from "express"; //import express from "express"; //importing express module
const app = express(); //app instance
const PORT = 3000; //port number

app.get("/home", (req, res) => {
  res.send("Welcome to the home page");
});

app.get("/contact-us", (request, response) => {
  response.send("Contact us");
});

app.get("/about", (request, response) => {
  response.send("About us");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});