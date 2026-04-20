class Producto {
  constructor(
    public id: number,
    public nombre: string,
    public precio: number,
    public stock: number
  ) {}
}

class Inventario {
  private productos: Producto[] = [];

  agregar(producto: Producto): void {
    this.productos.push(producto);
    console.log(`Producto "${producto.nombre}" agregado.`);
  }

  buscarPorNombre(nombre: string): Producto | undefined {
    return this.productos.find(
      (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
    );
  }

  listarTodos(): Producto[] {
    return this.productos;
  }

  calcularValorTotal(): number {
    return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
  }
}


const inventario = new Inventario();
inventario.agregar(new Producto(1, "Laptop", 1500, 10));
inventario.agregar(new Producto(2, "Mouse", 25, 50));

console.log(inventario.buscarPorNombre("Mouse"));   
console.log(inventario.listarTodos());              
console.log(inventario.calcularValorTotal());       