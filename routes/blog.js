const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.send('Hello from blog')
})

router.get("/about",(req, res)=>{
    res.send("Hello from blog about...")
})
router.get("/:slug",(req, res)=>{
    res.send(`Hello from blog ${req.params.slug} `)
})

module.exports = router