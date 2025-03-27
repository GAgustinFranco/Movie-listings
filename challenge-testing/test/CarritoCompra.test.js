const CarritoCompra = require("../index");

describe("Debe inicializar un array vacío", () => {
    it("El carrito debe estar vacío al inicio", () => {
        const carrito = new CarritoCompra();
        expect(carrito.carrito.length).toBe(0);
    })
})

describe("La función debe añadir un producto al array", () => {
    it("Debe añadir un producto al array", () => {
        const carrito = new CarritoCompra();
        const producto = {nombre: "Laptop", precio: 1000};

        carrito.agregarProducto(producto);

        expect(carrito.carrito.length).toBe(1);
        expect(carrito.carrito[0]).toEqual(producto)
    });
})
describe("La función debe calcular el total", () => {
    it("Debe calcular el total", () => {
        const carrito = new CarritoCompra();
        carrito.agregarProducto({ nombre: "Laptop", precio: 1000 });
        carrito.agregarProducto({ nombre: "Mouse", precio: 500 });
        expect(carrito.calcularTotal()).toBe(1500);
    })
})

describe("La función debe aplicar un descuento", () => {
    it("Debe aplicar correctamente un descuento", () => {
        const carrito = new CarritoCompra();
        carrito.agregarProducto({ nombre: "Laptop", precio: 2000 });

        expect(carrito.aplicarDescuento(10)).toBe(1800);
    })
})

