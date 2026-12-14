// diccionario.js - Catálogo oficial 2027 - Estudio Aldana Figueroa

const ACTIVIDADES = {
    "iniciacion-danza": { "nombre": "Iniciación a la danza (desde 2 años)", "categoria": "Danza", "edades": ["Desde 2 años"], "niveles": ["Principiante"] },
    "danza-juego": { "nombre": "Danza y juego (desde 4 años)", "categoria": "Danza", "edades": ["Desde 4 años"], "niveles": ["Principiante"] },
    "jazz-infantil-juvenil": { "nombre": "Jazz infantil y juvenil", "categoria": "Danza", "edades": ["Infantil", "Juvenil"], "niveles": ["Principiante", "Intermedio", "Avanzado"] },
    "clasica-infantil-juvenil": { "nombre": "Clásica infantil y juvenil", "categoria": "Danza", "edades": ["Infantil", "Juvenil"], "niveles": ["Principiante", "Intermedio", "Avanzado"] },
    "comedia-musical-infantil": { "nombre": "Comedia musical infantil", "categoria": "Danza", "edades": ["Infantil"], "niveles": ["Principiante", "Intermedio"] },
    "danzas-arabes-juvenil": { "nombre": "Danzas árabes y juvenil", "categoria": "Danza", "edades": ["Infantil", "Juvenil"], "niveles": ["Principiante", "Intermedio", "Avanzado"] },
    "jazz-contemporaneo": { "nombre": "Jazz contemporáneo", "categoria": "Danza", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio", "Avanzado"] },
    "urbano-kids": { "nombre": "Urbano kids (desde 3 años)", "categoria": "Urbano", "edades": ["Desde 3 años"], "niveles": ["Principiante"] },
    "urbano-infantil-adulto": { "nombre": "Urbano infantil - adulto", "categoria": "Urbano", "edades": ["Infantil", "Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "reggaeton": { "nombre": "Reggaetón infantil, pre juvenil y juvenil", "categoria": "Urbano", "edades": ["Infantil", "Pre Juvenil", "Juvenil"], "niveles": ["Principiante", "Intermedio"] },
    "femme": { "nombre": "Femme", "categoria": "Urbano", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "heels": { "nombre": "Heels", "categoria": "Urbano", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "kpop": { "nombre": "Kpop (principiantes e intermedio)", "categoria": "Urbano", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "bachata": { "nombre": "Bachata", "categoria": "Urbano / Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "tango": { "nombre": "Tango (principiante / intermedio)", "categoria": "Urbano / Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "funcional": { "nombre": "Funcional", "categoria": "Adultos", "edades": ["Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "arabe": { "nombre": "Árabe", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "urbano": { "nombre": "Urbano", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "teatro": { "nombre": "Teatro", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "acro-bungee": { "nombre": "Acro Bungee", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "yoga": { "nombre": "Yoga", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "ritmos-latinos": { "nombre": "Ritmos Latinos", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"] },
    "otra": { "nombre": "Otra / Todavía no sé", "categoria": "General", "edades": ["Todas"], "niveles": ["A consultar"] }
};

function listaParaSelect() {
    return Object.entries(ACTIVIDADES).map(([k, v]) => [k, v.nombre]);
}

function clasificarEdad(edad) {
    edad = parseInt(edad);
    if (edad <= 9) return "Niño";
    else if (edad <= 19) return "Adolescente";
    else return "Adulto";
}