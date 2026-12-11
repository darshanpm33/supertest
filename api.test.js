
const express = require("express");
const request = require("supertest");

const app = express();

app.get("/hello", (req, res) => {
    res.status(200).json({
        message: "Hello World"
    });
});

test("Testing the API", async () => {
    const res = await request(app).get("/hello");

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Hello World");
});
