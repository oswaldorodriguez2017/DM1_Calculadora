function calcularEjercicio(diasDeEjercicio: number[], objetivo: number) {
    const cantidadDeDias = 7; 
    let totalHoras = 0; 
    let diasEntrenados = 0; 
    
    for (let i = 0; i < cantidadDeDias; i++) {
        totalHoras += diasDeEjercicio[i]; 

        if (diasDeEjercicio[i] > 0) {
            diasEntrenados++; 
        }
    }
    
    const promedioHoras = totalHoras / cantidadDeDias;
    const objetivoAlcanzado = promedioHoras >= objetivo;

    let calificacion = 0; 
    let mensajeCalificacion = ""; 
    
    if (promedioHoras >= objetivo + 1) {
        calificacion = 3;
        mensajeCalificacion = "Excelente";
    } else if (promedioHoras >= objetivo) {
        calificacion = 2;
        mensajeCalificacion = "Bien";
    } else {
        calificacion = 1;
        mensajeCalificacion = "no se alcanzo el objetivo";
    }

    return {
        totalDias: cantidadDeDias,
        diasEntrenados: diasEntrenados,
        objetivo: objetivo,
        promedio: promedioHoras,
        objetivoAlcanzado: objetivoAlcanzado,
        calificacion: calificacion,
        mensajeCalificacion: mensajeCalificacion
    };
}

const resultado = calcularEjercicio([3, 0, 2, 4.5, 0, 3, 1], 2);
console.log(resultado);