const request = require('request')
const url = "http://localhost:3000"

describe("Articles Tests", () => {
    let testUser = "testUser" + Math.floor(Math.random() * 1000000)
    let cookieJar = request.jar()
    let createdPid = null

    beforeAll((done) => {
        // Register → Login
        request(
            {
                url: `${url}/register`,
                method: "POST",
                json: true,
                body: { username: testUser, password: "123" }
            },
            () => {
                request(
                    {
                        url: `${url}/login`,
                        method: "POST",
                        json: true,
                        body: { username: testUser, password: "123" },
                        jar: cookieJar
                    },
                    () => done()
                )
            }
        )
    })

    it("GET /articles should return an array (initially empty)", (done) => {
        request(
            {
                url: `${url}/articles`,
                method: "GET",
                json: true,
                jar: cookieJar
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body instanceof Array).toBe(true)
                done()
            }
        )
    })

    it("POST /article should create a new article", (done) => {
        request(
            {
                url: `${url}/article`,
                method: "POST",
                json: true,
                jar: cookieJar,
                body: { text: "My first article!" }
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.length).toBe(1)
                expect(body[0].text).toBe("My first article!")
                createdPid = body[0].pid
                done()
            }
        )
    })

    it("GET /articles/:id should return newly created article", (done) => {
        request(
            {
                url: `${url}/articles/${createdPid}`,
                method: "GET",
                json: true,
                jar: cookieJar
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.length).toBe(1)
                expect(body[0].pid).toBe(createdPid)
                done()
            }
        )
    })

    it("GET /articles should now return at least 1 article", (done) => {
        request(
            {
                url: `${url}/articles`,
                method: "GET",
                json: true,
                jar: cookieJar
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.length).toBeGreaterThan(0)
                done()
            }
        )
    })
})
