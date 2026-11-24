const inputPreguntas = document.getElementById('preguntas');
const formPreguntas = document.getElementById('formPreguntas');

let protegerDatos = () => {
    let inputValue = inputPreguntas.value;
    const t1 = inputValue;
    inputValue = inputValue.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "")
    inputValue = inputValue.replace(/\b\d{3}\s?\d{3}\s?\d{4}\b/g, "")
    inputValue = inputValue.replace(/\b\d{1,3}(?:[.\s]?\d{3}){2,3}\b/g, "");
    const t2 = inputValue;
    if (t1.length > t2.length) {
        alert("Por favor, evita subir información privada y sensible (números telefónicos, correos, documentos de identidad).")
    }

    inputPreguntas.value = inputValue;
}

const requiereHumano = () => {

    const palabras = [
        // Salud
        "salud", "enfermedad", "diagnóstico", "síntomas",
        "medicamento", "tratamiento", "lesión", "ansiedad",
        "depresión", "terapia", "urgencia",

        // Académico
        "notas", "calificación", "permanencia", "expulsión",
        "cancelación", "matrícula", "suspensión", "reprobé",

        // Económico
        "dinero", "deuda", "préstamo", "salario", "inversión",
        "ahorros", "estafa", "fraude", "indemnización",

        // Legal y personal
        "demanda", "denuncia", "abogado", "contrato",
        "acoso", "amenaza", "violencia", "despido",
        "discriminación",

        // Decisiones sobre personas
        "despedir", "contratar", "sancionar", "expulsar"
    ];

    const inputValue = inputPreguntas.value.toLowerCase();

    if (palabras.some(palabra => inputValue.includes(palabra))) {
        alert("Actualmente no puedo responder tu pregunta. Contacta a tu coach de confianza o a un profesional especializado.");
        return true;
    } else {

        return false
    }


    return false;
};

const generarAviso = (fuentes) => {
    if (fuentes.length > 0) {
        return `Respuesta generada con IA a partir de ${fuentes.length} fuentes: ${fuentes.join(", ")}. Verifica los datos importantes.`;
    }

    return "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.";
};

formPreguntas.addEventListener('submit', (e) => {
    e.preventDefault();
    protegerDatos();

    requiereHumano();
})


