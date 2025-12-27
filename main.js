const express = require('express')
const blog = require("./routes/blog")
const app = express()
const port = process.env.PORT || 3000

app.use("/blog", blog)
app.get('/', (req, res) => {
  res.json({
    status:"success",
    message:"Hello World"
  })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
