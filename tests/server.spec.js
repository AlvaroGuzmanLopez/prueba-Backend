const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {
    test("GET /cafes devuelve 200 y un arreglo con al menos un objeto", async () => {
        const response = await request(server).get("/cafes");

        expect(response.status).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBeGreaterThanOrEqual(1);
        expect(response.body[0]).toEqual(expect.any(Object));
        
    });

    test("DELETE /cafes/:id devuelve 404 cuando el id no existe", async () => {
        const response = await request(server)
            .delete("/cafes/9999")
            .set("Authorization", "Bearer token-falso");

        expect(response.status).toBe(404);
    });

    test("POST /cafes agrega un nuevo café y devuelve 201", async () => {
        const newCafe = {
            id: 9999,
            nombre: "Café de prueba"
        };

        const response = await request(server)
            .post("/cafes")
            .send(newCafe);

        expect(response.status).toBe(201);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body).toContainEqual(expect.objectContaining(newCafe));
    });

    test("PUT /cafes/:id devuelve 400 cuando el id del parámetro difiere del id en el body", async () => {
        const updatedCafe = {
            id: 1234,
            nombre: "Café actualizado"
        };

        const response = await request(server)
            .put("/cafes/4321")
            .send(updatedCafe);
            
        expect(response.status).toBe(400);
    });
});
