const md5 = require('md5')

const cookieKey = 'sid'
const sessionUser = {}
const users = {}            // username → {salt, hash}
const profiles = {}         // username → profile object

const isLoggedIn = (req, res, next) => {
    const sid = req.cookies[cookieKey]
    if (!sid || !sessionUser[sid]) {
        return res.status(401).send({ error: 'Unauthorized' })
    }
    req.username = sessionUser[sid]
    next()
}

const register = (req, res) => {
    const { username, password } = req.body
    const salt = md5(username + new Date().getTime())
    const hash = md5(password + salt)

    users[username] = { salt, hash }
    profiles[username] = {
        username,
        headline: "default headline",
        display: username,
        email: "test@test.com",
        zipcode: "00000",
        phone: "123",
        dob: "1234",
        avatar: "default.png",
        following: []
    }

    res.send({ result: "success", username })
}

const login = (req, res) => {
    const { username, password } = req.body
    const user = users[username]

    if (!user) return res.status(401).send({ error: 'User not found' })

    const hash = md5(password + user.salt)
    if (hash !== user.hash)
        return res.status(401).send({ error: 'Invalid password' })

    const sid = md5("secret" + Date.now() + username)
    sessionUser[sid] = username

    res.cookie(cookieKey, sid, {
        maxAge: 3600 * 1000,
        httpOnly: true,
        sameSite: "None",
        secure: true
    })

    res.send({ result: "success", username })
}

const logout = (req, res) => {
    const sid = req.cookies[cookieKey]
    delete sessionUser[sid]
    res.clearCookie(cookieKey)
    res.send({ result: "success" })
}

module.exports = (app) => {
    app.post('/register', register)
    app.post('/login', login)
    app.put('/logout', isLoggedIn, logout)
    module.exports.isLoggedIn = isLoggedIn
    module.exports.users = users
    module.exports.profiles = profiles
}
