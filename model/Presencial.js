class Presencial extends Estudiante {
    constructor(codigo, nombres, programa, nota, salon) {
        super(codigo, nombres, programa, nota, 'P');
        this.salon = salon;
        
        this.notaDefinitiva = this.calcularNotaDefinitiva();
    }

    calcularNotaDefinitiva() {
    let nota = this.notaFinal + 0.5;
    return nota > 5 ? 5 : nota;
}
}