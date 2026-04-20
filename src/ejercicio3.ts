interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}

class UsuarioService {
  private usuarios: Usuario[] = [];

  crear(usuario: Usuario): void {
    this.usuarios.push(usuario);
    console.log(`Usuario "${usuario.nombre}" creado.`);
  }

  desactivar(id: number): void {
    const usuario = this.usuarios.find((u) => u.id === id);
    if (!usuario) throw new Error(`Usuario con id ${id} no encontrado.`);
    usuario.activo = false;
    console.log(`Usuario "${usuario.nombre}" desactivado.`);
  }

  listarActivos(): Usuario[] {
    return this.usuarios.filter((u) => u.activo);
  }
}


const service = new UsuarioService();
service.crear({ id: 1, nombre: "Pipe", correo: "pipe@mail.com", activo: true });
service.crear({ id: 2, nombre: "Jostin", correo: "jostin@mail.com", activo: true });
service.desactivar(1);
console.log(service.listarActivos()); 