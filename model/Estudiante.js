class Estudiante {
    constructor(codigoEstudiante, nombresApellidos, programa, notaFinal, modalidadPrograma) {
        this.codigoEstudiante = codigoEstudiante;
        this.nombresApellidos = nombresApellidos;
        this.programa = programa;
        this.notaFinal = parseFloat(notaFinal); 
        this.modalidadPrograma = modalidadPrograma;
    }

    
    static hallarPromedioGrupo(lista) {
        if (lista.length === 0) return 0;
        let suma = lista.reduce((acc, est) => acc + est.notaDefinitiva, 0);
        return suma / lista.length;
    }
}