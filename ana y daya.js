// class Navegador {
//   constructor(paginaInicial) {
//     this.pilaAtras = [];
//     this.pilaAdelante = [];
//     this.actual = paginaInicial;
//   }

//   visitar(pagina) {
//     this.pilaAtras.push(this.actual);
//     this.actual = pagina;
//     this.pilaAdelante = []; // Se borra el historial hacia adelante
//     this.mostrarEstado("Visitar");
//   }

//   atras() {
//     if (this.pilaAtras.length === 0) {
//       console.log("No hay páginas anteriores.");
//       return;
//     }
//     this.pilaAdelante.push(this.actual);
//     this.actual = this.pilaAtras.pop();
//     this.mostrarEstado("Atrás");
//   }

//   adelante() {
//     if (this.pilaAdelante.length === 0) {
//       console.log("No hay páginas siguientes.");
//       return;
//     }
//     this.pilaAtras.push(this.actual);
//     this.actual = this.pilaAdelante.pop();
//     this.mostrarEstado("Adelante");
//   }

//   mostrarEstado(accion) {
//     console.log(`\n--- ${accion} ---`);
//     console.log(`Página actual: ${this.actual}`);
//     console.log(`Historial atrás: [${this.pilaAtras.join(", ")}]`);
//     console.log(`Historial adelante: [${this.pilaAdelante.join(", ")}]`);
//   }
// }

// // Ejemplo de uso
// const navegador = new Navegador("Inicio");

// navegador.visitar("Google");
// navegador.visitar("YouTube");
// navegador.visitar("Wikipedia");

// navegador.atras();     // Regresa a YouTube
// navegador.atras();     // Regresa a Google
// navegador.adelante();  // Avanza a YouTube
// navegador.visitar("GitHub"); // Visita nueva página, borra historial adelante

class ColaUrgencias {
  constructor() {
    this.cola = [];
  }

  //  Nuevo paciente llega
  agregarPaciente(nombre) {
    this.cola.push(nombre); // Se agrega al final
    console.log(`Paciente agregado: ${nombre}`);
  }

  // Médico atiende al siguiente paciente
  atenderPaciente() {
    if (this.cola.length === 0) {
      console.log("No hay pacientes en espera.");
      return;
    }
    const atendido = this.cola.shift(); // Se atiende al primero
    console.log(`Paciente atendido: ${atendido}`);
  }

  // Mostrar lista de espera
  mostrarCola() {
    console.log(`Pacientes en espera: [${this.cola.join(", ")}]`);
  }
}

//  Ejemplo de uso
const urgencias = new ColaUrgencias();

urgencias.agregarPaciente("Ana");
urgencias.agregarPaciente("Luis");
urgencias.agregarPaciente("María");

urgencias.mostrarCola();

urgencias.atenderPaciente(); // Atiende a Ana
urgencias.atenderPaciente(); // Atiende a Luis

urgencias.mostrarCola(); // Queda María