document.addEventListener("DOMContentLoaded", () => {
    
    // --- EJERCICIO 1: SIMULADOR DE TRANSFERENCIA DE CALOR ---
    const btnCalor = document.getElementById("btn-calcular-calor");
    
    btnCalor.addEventListener("click", () => {
        // Captura de datos estricta mediante document.getElementById
        const t0 = parseFloat(document.getElementById("t0").value);
        const ts = parseFloat(document.getElementById("ts").value);
        const k = parseFloat(document.getElementById("k").value);
        const t = parseFloat(document.getElementById("t").value);
        const contenedorResultado = document.getElementById("resultado-calor");

        // Validación nativa básica
        if (isNaN(t0) || isNaN(ts) || isNaN(k) || isNaN(t)) {
            mostrarMensaje(contenedorResultado, "Por favor, completa todos los campos numéricos correctamente.", false);
            return;
        }

        // Aplicación matemática: T = Ts + (T0 - Ts) * e^(-k * t)
        const resultadoExponencial = Math.exp(-k * t);
        const temperaturaFinal = ts + (t0 - ts) * resultadoExponencial;
        
        // Redondeo al entero más cercano con Math.round()
        const temperaturaRedondeada = Math.round(temperaturaFinal);

        // Renderizado dinámico de la respuesta
        mostrarMensaje(
            contenedorResultado, 
            `<strong>Resultado:</strong> La temperatura final calculada para el objeto es de aproximadamente <strong>${temperaturaRedondeada}°C</strong> (Valor exacto: ${temperaturaFinal.toFixed(2)}°C).`, 
            true
        );
    });


    // --- EJERCICIO 2: CALCULADOR DE COMBINACIONES COMPLEJAS ---
    // Función recursiva propia obligatoria para el cálculo del factorial
    function calcularFactorial(numero) {
        if (numero === 0 || numero === 1) {
            return 1;
        }
        return numero * calcularFactorial(numero - 1);
    }

    // Función auxiliar para calcular combinaciones individuales C(n, r)
    function calcularCombinacion(n, r) {
        return calcularFactorial(n) / (calcularFactorial(r) * calcularFactorial(n - r));
    }

    const btnCombinaciones = document.getElementById("btn-calcular-combinaciones");

    btnCombinaciones.addEventListener("click", () => {
        // Captura de datos
        const n1 = parseInt(document.getElementById("n1").value);
        const r1 = parseInt(document.getElementById("r1").value);
        const n2 = parseInt(document.getElementById("n2").value);
        const r2 = parseInt(document.getElementById("r2").value);
        const contenedorResultado = document.getElementById("resultado-combinaciones");

        // Validaciones obligatorias para evitar desbordamientos o valores incompatibles (r > n)
        if (isNaN(n1) || isNaN(r1) || isNaN(n2) || isNaN(r2)) {
            mostrarMensaje(contenedorResultado, "Por favor, introduce valores numéricos válidos.", false);
            return;
        }

        if (r1 > n1 || r2 > n2) {
            mostrarMensaje(contenedorResultado, "Error: El número de elementos seleccionados (r) no puede ser mayor que el total de elementos (n) en ningún grupo.", false);
            return;
        }

        if (n1 < 0 || r1 < 0 || n2 < 0 || r2 < 0) {
            mostrarMensaje(contenedorResultado, "Error: Los números no pueden ser negativos.", false);
            return;
        }

        // Efectuar el producto total de combinaciones de ambos grupos independientes
        const combinacionesGrupo1 = calcularCombinacion(n1, r1);
        const combinacionesGrupo2 = calcularCombinacion(n2, r2);
        const combinacionesTotales = combinacionesGrupo1 * combinacionesGrupo2;

        // Formatear el número para legibilidad (ej. 1,000,000)
        const resultadoFormateado = combinacionesTotales.toLocaleString();

        // Mostrar el total de combinaciones de manera dinámica en la interfaz
        mostrarMensaje(
            contenedorResultado, 
            `<strong>¡Cálculo Exitoso!</strong><br>
            • Combinaciones Grupo 1 $C(${n1}, ${r1})$: ${combinacionesGrupo1.toLocaleString()}<br>
            • Combinaciones Grupo 2 $C(${n2}, ${r2})$: ${combinacionesGrupo2.toLocaleString()}<br>
            • <strong>Total de combinaciones posibles:</strong> ${resultadoFormateado}`, 
            true
        );
    });

    // Función reutilizable para estilizar y mostrar cuadros de resultados
    function mostrarMensaje(elemento, mensaje, esExitoso) {
        elemento.innerHTML = mensaje;
        elemento.classList.remove("hidden", "result-success", "result-error");
        
        if (esExitoso) {
            elemento.classList.add("result-success");
        } else {
            elemento.classList.add("result-error");
        }
    }
});