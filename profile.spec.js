const request = require('request')
const url = "http://localhost:3000"

describe("Profile / Headline Tests", () => {
    let testUser = "testUser" + Math.floor(Math.random() * 1000000)
    let cookieJar = request.jar()

    beforeAll((done) => {
        // Register user
        request(
            {
                url: `${url}/register`,
                method: "POST",
                json: true,
                body: { username: testUser, password: "123" }
            },
            () => {
                // Login user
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

    it("GET /headline should return current headline", (done) => {
        request(
            {
                url: `${url}/headline`,
                method: "GET",
                json: true,
                jar: cookieJar
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.username).toBe(testUser)
                expect(body.headline).toBeDefined()
                done()
            }
        )
    })

    it("PUT /headline should update headline", (done) => {
        const newHeadline = "This is my NEW headline!"

        request(
            {
                url: `${url}/headline`,
                method: "PUT",
                json: true,
                jar: cookieJar,
                body: { headline: newHeadline }
            },
            (err, res, body) => {
                expect(res.statusCode).toBe(200)
                expect(body.headline).toBe(newHeadline)

                // Confirm with GET
                request(
                    {
                        url: `${url}/headline`,
                        method: "GET",
                        json: true,
                        jar: cookieJar
                    },
                    (e, r, b) => {
                        expect(b.headline).toBe(newHeadline)
                        done()
                    }
                )
            }
        )
    })
})
