import app from "./app.js";

app.get("/", (req, res) => {
  res.send("hello");
});
app.listen(5000, () => {
  console.log("app running on port 5000");
});
