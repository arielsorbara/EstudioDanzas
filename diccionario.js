// diccionario.js - Catálogo oficial 2027 - Estudio Aldana Figueroa

const ACTIVIDADES = {
    "iniciacion-danza": { "nombre": "Iniciación a la danza (desde 2 años)", "categoria": "Danza", "edades": ["Desde 2 años"], "niveles": ["Principiante"], "horario": "Lun y Mié 17:00 a 18:00", "sede": "Sede Central" },
    "danza-juego": { "nombre": "Danza y juego (desde 4 años)", "categoria": "Danza", "edades": ["Desde 4 años"], "niveles": ["Principiante"], "horario": "Mar y Jue 17:00 a 18:00", "sede": "Sede Central" },
    "jazz-infantil-juvenil": { "nombre": "Jazz infantil y juvenil", "categoria": "Danza", "edades": ["Infantil", "Juvenil"], "niveles": ["Principiante", "Intermedio", "Avanzado"], "horario": "Lun y Mié 18:00 a 19:00", "sede": "Sede Central" },
    "clasica-infantil-juvenil": { "nombre": "Clásica infantil y juvenil", "categoria": "Danza", "edades": ["Infantil", "Juvenil"], "niveles": ["Principiante", "Intermedio", "Avanzado"], "horario": "Mar y Jue 18:00 a 19:00", "sede": "Sede Belgrano" },
    "comedia-musical-infantil": { "nombre": "Comedia musical infantil", "categoria": "Danza", "edades": ["Infantil"], "niveles": ["Principiante", "Intermedio"], "horario": "Sáb 10:00 a 11:30", "sede": "Sede Central" },
    "danzas-arabes-juvenil": { "nombre": "Danzas árabes y juvenil", "categoria": "Danza", "edades": ["Infantil", "Juvenil"], "niveles": ["Principiante", "Intermedio", "Avanzado"], "horario": "Mar y Jue 18:30 a 19:30", "sede": "Sede Belgrano" },
    "jazz-contemporaneo": { "nombre": "Jazz contemporáneo", "categoria": "Danza", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio", "Avanzado"], "horario": "Lun y Mié 19:00 a 20:30", "sede": "Sede Central" },
    "urbano-kids": { "nombre": "Urbano kids (desde 3 años)", "categoria": "Urbano", "edades": ["Desde 3 años"], "niveles": ["Principiante"], "horario": "Mar y Jue 17:30 a 18:30", "sede": "Sede Central" },
    "urbano-infantil-adulto": { "nombre": "Urbano infantil - adulto", "categoria": "Urbano", "edades": ["Infantil", "Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Lun y Mié 19:00 a 20:00", "sede": "Sede Belgrano" },
    "reggaeton": { "nombre": "Reggaetón infantil, pre juvenil y juvenil", "categoria": "Urbano", "edades": ["Infantil", "Pre Juvenil", "Juvenil"], "niveles": ["Principiante", "Intermedio"], "horario": "Vie 18:00 a 19:30", "sede": "Sede Central" },
    "femme": { "nombre": "Femme", "categoria": "Urbano", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Mié 20:00 a 21:30", "sede": "Sede Belgrano" },
    "heels": { "nombre": "Heels", "categoria": "Urbano", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Sáb 16:00 a 17:30", "sede": "Sede Belgrano" },
    "kpop": { "nombre": "Kpop (principiantes e intermedio)", "categoria": "Urbano", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Sáb 15:00 a 16:30", "sede": "Sede Central" },
    "bachata": { "nombre": "Bachata", "categoria": "Urbano / Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Vie 20:00 a 21:30", "sede": "Sede Central" },
    "tango": { "nombre": "Tango (principiante / intermedio)", "categoria": "Urbano / Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Jue 20:00 a 21:30", "sede": "Sede Belgrano" },
    "funcional": { "nombre": "Funcional", "categoria": "Adultos", "edades": ["Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Lun, Mié y Vie 08:00 a 09:00", "sede": "Sede Central" },
    "arabe": { "nombre": "Árabe", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Mar y Jue 20:00 a 21:00", "sede": "Sede Belgrano" },
    "urbano": { "nombre": "Urbano", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Lun y Mié 20:30 a 22:00", "sede": "Sede Central" },
    "teatro": { "nombre": "Teatro", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Sáb 11:00 a 13:00", "sede": "Sede Belgrano" },
    "acro-bungee": { "nombre": "Acro Bungee", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Sáb 12:00 a 13:30", "sede": "Sede Central" },
    "yoga": { "nombre": "Yoga", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Mar y Jue 08:00 a 09:00", "sede": "Sede Belgrano" },
    "ritmos-latinos": { "nombre": "Ritmos Latinos", "categoria": "Adultos", "edades": ["Juvenil", "Adultos"], "niveles": ["Principiante", "Intermedio"], "horario": "Vie 19:00 a 20:30", "sede": "Sede Central" },
    "otra": { "nombre": "Otra / Todavía no sé", "categoria": "General", "edades": ["Todas"], "niveles": ["A consultar"], "horario": "A consultar", "sede": "Todas las sedes" }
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