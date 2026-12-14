# diccionario.py - Catálogo oficial de actividades
# Si Aldana agrega una clase nueva, se agrega SOLO acá.

ACTIVIDADES = {
    "ballet": {
        "nombre": "Ballet / Danza Clásica",
        "categoria": "Clásica",
        "edades": ["Infantil 4-7", "Infantil 8-12", "Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio", "Avanzado"]
    },
    "jazz": {
        "nombre": "Jazz",
        "categoria": "Urbana / Moderna",
        "edades": ["Infantil", "Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio", "Avanzado"]
    },
    "contemporaneo": {
        "nombre": "Contemporáneo",
        "categoria": "Moderna",
        "edades": ["Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio", "Avanzado"]
    },
    "reggaeton": {
        "nombre": "Reggaetón",
        "categoria": "Urbana",
        "edades": ["Juvenil 12+", "Adultos"],
        "niveles": ["Principiante", "Intermedio"]
    },
    "tango": {
        "nombre": "Tango",
        "categoria": "Folklore / Tradicional",
        "edades": ["Juvenil", "Adultos", "Adultos Mayores"],
        "niveles": ["Principiante", "Intermedio", "Avanzado"]
    },
    "danzas-arabes": {
        "nombre": "Danzas Árabes",
        "categoria": "Étnica",
        "edades": ["Infantil", "Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio", "Avanzado"]
    },
    "folklore": {
        "nombre": "Folklore Argentino",
        "categoria": "Folklore / Tradicional",
        "edades": ["Infantil", "Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio"]
    },
    "salsa-bachata": {
        "nombre": "Salsa y Bachata",
        "categoria": "Latina",
        "edades": ["Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio"]
    },
    "hip-hop": {
        "nombre": "Hip Hop / Street Dance",
        "categoria": "Urbana",
        "edades": ["Infantil 8+", "Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio"]
    },
    "danza-aerea": {
        "nombre": "Danza Aérea / Tela",
        "categoria": "Acrobática",
        "edades": ["Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio"]
    },
    "flamenco": {
        "nombre": "Flamenco",
        "categoria": "Étnica",
        "edades": ["Juvenil", "Adultos"],
        "niveles": ["Principiante", "Intermedio"]
    },
    "otra": {
        "nombre": "Otra / Todavía no sé",
        "categoria": "General",
        "edades": ["Todas"],
        "niveles": ["A consultar"]
    },
}

# Para el select del formulario
def lista_para_select():
    return [(k, v["nombre"]) for k, v in ACTIVIDADES.items()]