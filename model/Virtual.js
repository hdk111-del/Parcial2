class Virtual extends Estudiante {
    constructor(codigo, nombres, programa, nota, plataforma) {
        super(codigo, nombres, programa, nota, 'V');
        this.plataforma = plataforma;
        
        this.notaDefinitiva = this.calcularNotaDefinitiva();
    }

   calcularNotaDefinitiva() {
    let nota = this.notaFinal + 0.3;
    return nota > 5 ? 5 : nota; 
}
}