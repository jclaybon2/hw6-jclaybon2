const { isLoggedIn } = require('./auth')

const stub = (req, res) => res.send({ result: "stub" })

module.exports = (app) => {
    app.get('/following/:user?', isLoggedIn, stub)
    app.put('/following/:user', isLoggedIn, stub)
    app.delete('/following/:user', isLoggedIn, stub)
}
