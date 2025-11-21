const { isLoggedIn } = require('./auth')

let articles = []
let pid = 1

const getArticles = (req, res) => {
    if (req.params.id) {
        const a = articles.find(x => x.pid == req.params.id)
        return res.send(a ? [a] : [])
    }
    res.send(articles)
}

const postArticle = (req, res) => {
    const article = {
        pid: pid++,
        author: req.username,
        text: req.body.text,
        date: new Date(),
        comments: []
    }
    articles.push(article)
    res.send([article])
}

module.exports = (app) => {
    app.get('/articles/:id?', isLoggedIn, getArticles)
    app.post('/article', isLoggedIn, postArticle)
}
