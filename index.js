const express = require('express')
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const cors = require('cors')

const auth = require('./src/auth')
const profile = require('./src/profile')
const articles = require('./src/articles')
const following = require('./src/following')

const app = express()
app.use(bodyParser.json())
app.use(cookieParser())
app.use(cors({ origin: true, credentials: true }))

auth(app)
profile(app)
articles(app)
following(app)

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Server listening on ${port}`))
