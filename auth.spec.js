const request = require('request')
const url = "http://localhost:3000"

describe("Auth Tests", () => {
    let testUser = "testUser" + Math.floor(Math.random() * 1000000)
    let cookieJar = request.jar()

    it("POST /register should register a new user", (done) => {
        request(
            {
                url: `${url}/register`,
                method: "POST",
                json: true,
                body: { username: testUser, password: "123" }
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.username).toBe(testUser)
                done()
            }
        )
    })

    it("POST /login should log in the user and return a cookie", (done) => {
        request(
            {
                url: `${url}/login`,
                method: "POST",
                json: true,
                body: { username: testUser, password: "123" },
                jar: cookieJar
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.username).toBe(testUser)

                const cookies = cookieJar.getCookies(url)
                expect(cookies.length).toBeGreaterThan(0)

                done()
            }
        )
    })

    it("PUT /logout should log out the user", (done) => {
        request(
            {
                url: `${url}/logout`,
                method: "PUT",
                json: true,
                jar: cookieJar
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                done()
            }
        )
    })
})
