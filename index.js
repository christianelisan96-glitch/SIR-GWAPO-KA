const express = require("express")
const app = express()
const port = 3005
const db = require('./models')
const cors = require("cors")
const alertRouter = require("./routes/alert")
const healthrecordRouter = require("./routes/healthrecord")
const patientRouter = require("./routes/patient")
const vitalscategoryRouter = require("./routes/vitalscategory")

app.use(express.json())
app.use(cors())

app.use("/api/alert", alertRouter)
app.use("/api/healthrecord", healthrecordRouter)
app.use('/api/patient', patientRouter)
app.use("/api/vitalscategory", vitalscategoryRouter)

db.sequelize.sync().then(() => {
    app.listen(port, () => 
        console.log(`Server at http://localhost:${port}`))
})