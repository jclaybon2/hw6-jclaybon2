const { isLoggedIn, profiles } = require('./auth')

const getHeadline = (req, res) => {
    const user = req.params.user || req.username
    res.send({ username: user, headline: profiles[user].headline })
}

const putHeadline = (req, res) => {
    profiles[req.username].headline = req.body.headline
    res.send({ username: req.username, headline: profiles[req.username].headline })
}

const stub = (req, res) => res.send({ result: "stub" })

module.exports = (app) => {
    app.get('/headline/:user?', isLoggedIn, getHeadline)
    app.put('/headline', isLoggedIn, putHeadline)

    app.get('/display/:user?', isLoggedIn, stub)
    app.put('/display', isLoggedIn, stub)
    app.get('/email/:user?', isLoggedIn, stub)
    app.put('/email', isLoggedIn, stub)
    app.get('/zipcode/:user?', isLoggedIn, stub)
    app.put('/zipcode', isLoggedIn, stub)
    app.get('/avatar/:user?', isLoggedIn, stub)
    app.put('/avatar', isLoggedIn, stub)
    app.get('/phone/:user?', isLoggedIn, stub)
    app.put('/phone', isLoggedIn, stub)
    app.get('/dob', isLoggedIn, stub)
}
