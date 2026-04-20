"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    id;
    nombre;
    precio;
    stock;
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}
class Inventario {
    productos = [];
    agregar(producto) {
        this.productos.push(producto);
        console.log(`Producto "${producto.nombre}" agregado.`);
    }
    buscarPorNombre(nombre) {
        return this.productos.find((p) => p.nombre.toLowerCase() === nombre.toLowerCase());
    }
    listarTodos() {
        return this.productos;
    }
    calcularValorTotal() {
        return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
    }
}
const inventario = new Inventario();
inventario.agregar(new Producto(1, "Laptop", 1500, 10));
inventario.agregar(new Producto(2, "Mouse", 25, 50));
console.log(inventario.buscarPorNombre("Mouse"));
console.log(inventario.listarTodos());
console.log(inventario.calcularValorTotal());
