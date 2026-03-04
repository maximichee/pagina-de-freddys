const productos = {

    "cebolla-crispy": {
        nombre: "CEBOLLA CRISPY",
        descripcion: "Pan de papa, carne, cheddar, SALSA DE PALTA, cebolla crispy, bacon y huevo",
        imagenes: [
        "img/la-palta/crispy"
        ],
        precios: {
        simple: 7000,
        doble: 8000,
        triple: 9000,
        cuadruple: 10000,
        quintuple: 11000
        }
    },

    "lechuga-repollada": {
        nombre: "LECHUGA REPOLLADA",
        descripcion: "Pan, carne, lechuga repollada, cheddar",
        imagenes: [
        "img/la-palta/repo.png",
        ],
        precios: {
        simple: 7000,
        doble: 8000,
        triple: 9000,
        cuadruple: 10000,
        quintuple: 11000
        }
    },

    "triple-carne-cl-con-papas": {
        nombre: "TRIPLE CARNE CL (con papas)",
        descripcion: "Pan de papa, carne, cheddar, bacon, salsa cuarto de libra",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 9000
        }
    },

    "triple-carne-st-con-papas": {
        nombre: "TRIPLE CARNE ST (con papas)",
        descripcion: "Pan de papa, carne, cheddar, bacon, salsa tasty",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 11000
        }
    },

    "burger-doble-cl-con-papas": {
        nombre: "BURGER DOBLE CL (con papas)",
        descripcion: "Pan de papa, carne, cheddar, bacon, salsa cuarto de libra",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 8000
        }
    },

    "fredys-muzz": {
        nombre: "fredys (MUZZ)",
        descripcion: "Pan de papa, Carne, doble muzzarella, bacon, champiñon, cebolla caramelizada, queso roquefort, salsa FDB",
        imagenes: [
        "img/fredys-muzz.jpg"
        ],
        precios: {
        doble: 11000,
        triple: 12700,
        cuadruple: 13200
        }
    },

    "crispy-muzz": {
        nombre: "crispy (MUZZ)",
        descripcion: "Pan de papa, carne, doble queso muzzarella, bacon, cebolla crispy, salsa cuarto de libra",
        imagenes: [
        "img/crispy-muzz.jpg"
        ],
        precios: {
        doble: 9900,
        triple: 11000,
        cuadruple: 12500
        }
    },

    "big-muzz": {
        nombre: "BIG (MUZZ)",
        descripcion: "Pan de papa, carne, doble queso muzzarella, bacon, cebolla caramelizada, morrones asados, huevo frito, salsa alioli",
        imagenes: [
        "img/big-muzz.jpg"
        ],
        precios: {
        doble: 9500,
        triple: 10700,
        cuadruple: 11900
        }
    },

    "green-muzz": {
        nombre: "green (MUZZ)",
        descripcion: "Pan de papa, carne, doble queso muzzarella, bacon, salsa de rúcula, cebolla crispy, bacon, cebolla morada",
        imagenes: [
        "img/green-muzz.jpg"
        ],
        precios: {
        doble: 10000,
        triple: 11500,
        cuadruple: 12700
        }
    },

    "hallfredys": {
        nombre: "Hallfredys",
        descripcion: "Salsa misteriosa, cheddar, bacon, lechuga repollada, pepinos, cebolla crispy",
        imagenes: [
        "img/hallfredys.jpg"
        ],
        precios: {
        doble: 9500,
        triple: 11000,
        cuadruple: 12900
        }
    },

    "burger-a-eleccion": {
        nombre: "Burger a elección",
        descripcion: "Cheddar y bacón garantizado, el resto lo elegís vos",
        imagenes: [
            "img/burger-eleccion.jpg"
        ],
        personalizable: true,
        base: 7800,
        minMedallones: 2,
        maxMedallones: 6,
        extras: {
            "Medallón extra": 1500,
            "Salsa Fredy": 500,
            "Salsa Tasty": 500,
            "Salsa Alioli": 500,
            "Salsa Cuarto de Libra": 500,
            "Champiñones": 500,
            "Cebolla Crispy": 500,
            "Cebolla Caramelizada": 500,
            "Huevo": 500,
            "Queso Roquefort": 500,
            "Lechuga": 500,
            "Cebolla Picada": 500
        }
    },

    "2-bacon-cheeseburger-dobles": {
        nombre: "2 Bacon Cheeseburger dobles",
        descripcion: "Con papas",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 18000
        }
    },

    "2-crispy-burger-triples": {
        nombre: "2 Crispy Burger triples",
        descripcion: "Con papas",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 20500
        }
    },

    "2-crispy-burger-dobles": {
        nombre: "2 Crispy Burger dobles",
        descripcion: "Con las papitas más ricas",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 18000
        }
    },

    "2-onion-burger-dobles": {
        nombre: "2 Onion Burger Dobles",
        descripcion: "Con papas",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 18000
        }
    },

    "2-fredys-burger-dobles": {
        nombre: "2 Fredys Burger Dobles",
        descripcion: "",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 21000
        }
    },

    "2-fredys-dobles-porción-papas-cheddar-bacon": {
        nombre: "2 Fredys Dobles + Porcion Papas C/Cheddar y Bacon",
        descripcion: "",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 26000
        }
    },

    "1-burger-doble-super-muzza": {
        nombre: "1 Burger Doble Súper Muzza",
        descripcion: "Pan de papa, doble carne, doble muzzarella, crispy y salsa alioli",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 9500
        }
    },

    "2-big-fredy-dobles": {
        nombre: "2 Big Fredy Dobles",
        descripcion: "",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 18700
        }
    },

    "3-best-burger-doble": {
        nombre: "3 Best Burger Doble",
        descripcion: "",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 27600
        }
    },

    "3-big-fredys-dobles": {
        nombre: "3 Big Fredys Dobles",
        descripcion: "",
        imagenes: [
        "img/promo.png"
        ],
        precios: {
        promo: 26700
        }
    },  

    "kids-1": {
        nombre: "KIDS 1",
        descripcion: "Pan / carne / cheddar / papas",
        imagenes: [
        "img/kids1.jpg"
        ],
        precios: {
        unico: 7800
        }
    },

    "kids-2": {
        nombre: "KIDS 2",
        descripcion: "Pan / carne / cheddar / huevo / papas",
        imagenes: [
        "img/kids2.jpg"
        ],
        precios: {
        unico: 8000
        }
    },

    "kids-3": {
        nombre: "KIDS 3",
        descripcion: "Pan de papa, carne, queso muzzarella. Sale con papas",
        imagenes: [
        "img/kids3.jpg"
        ],
        precios: {
        unico: 7500
        }
    },

    "bacon-cheeseburger": {
        nombre: "Bacon Cheeseburger",
        descripcion: "Pan de papa, 110gr carne, doble cheddar, bacon, salsa tasty",
        imagenes: [
        "img/b/b1.1.png",  // ← también te faltaba el punto
        "img/b/b1.2.png",
        "img/b/b1.3.png"
        ],
        precios: {
        simple: 8100,
        doble: 9700,
        triple: 10900,
        cuadruple: 11900,
        quintuple: 12900
        }
    },

    "mushroom-burger": {
        nombre: "Mushroom Burger",
        descripcion: "Pan de papa, 110gr carne, cheddar, bacon, champiñon, cebolla crispy, salsa tasty",
        imagenes: [
        "img/b/b2.1.png",
        "img/b/b2.2.png",
        "img/b/b2.3.png"
        ],
        precios: {
        simple: 8400,
        doble: 10400,
        triple: 12100,
        cuadruple: 13800,
        quintuple: 14500 
        }
    },

    "fredys-burger": {
        nombre: "Fredy’s Burger",
        descripcion: "Pan de papa, 110gr carne, cheddar, bacon, champiñon, cebolla caramelizada, queso roquefort, salsa fdb",
        imagenes: [
        "img/b/b3.1.png",
        "img/b/b3.2.png",
        "img/b/b3.3.png"
        ],
        precios: {
        simple: 8900,
        doble: 11200,
        triple: 12900,
        cuadruple: 13500,
        quintuple: 14700
        }
    },

    "demente-burger": {
        nombre: "Demente Burger",
        descripcion: "Pan de papa, 110gr carne, cheddar, bacon, huevo frito, cebolla caramelizada, morrones asados, pepino, salsa tasty",
        imagenes: [
        "img/b/b4.1.png",
        "img/b/b4.2.png",
        "img/b/b4.3.png"
        ],
        precios: {
        simple: 8500,
        doble: 10400,
        triple: 11800,
        cuadruple: 13100,
        quintuple: 14500
        }
    },

    "onion-burger": {
        nombre: "Onion Burger",
        descripcion: "Pan de papa, 110gr carne, cheddar, panceta, mucha cebolla caramelizada, salsa cuarto de libra",
        imagenes: [
        "img/b/b5.1.png",
        "img/b/b5.2.png",
        "img/b/b5.3.png"
        ],
        precios: {
        simple: 8000,
        doble: 10100,
        triple: 11600,
        cuadruple: 12900,
        quintuple: 14100
        }
    },

    "crispy-burger": {
        nombre: "Crispy Burger",
        descripcion: "Pan de papa, 110gr carne, cheddar, bacon, cebolla crispy, salsa cuarto de libra",
        imagenes: [
        "img/b/b6.1.png",
        "img/b/b6.2.png",
        "img/b/b6.3.png"
        ],
        precios: {
        simple: 8100,
        doble: 11000,
        triple: 11200,
        cuadruple: 12700,
        quintuple: 13900
        }
    },

    "best-burger": {
        nombre: "Best Burger",
        descripcion: "Pan de papa, 110gr carne, cheddar, bacon, huevo frito, cebolla caramelizada, salsa fdb",
        imagenes: [
        "img/b/b7.1.png",
        "img/b/b7.2.png",
        "img/b/b7.3.png"
        ],
        precios: {
        simple: 8300,
        doble: 10200,
        triple: 11600,
        cuadruple: 12900,
        quintuple: 14000
        }
    },

    "big-fredy": {
        nombre: "Big Fredy",
        descripcion: "Pan de papa, 110gr carne, cheddar, bacon, cebolla caramelizada, morrones asados, huevo frito, salsa alioli",
        imagenes: [
        "img/b/b8.1.png",
        "img/b/b8.2.png",
        "img/b/b8.3.png"
        ],
        precios: {
        simple: 8500,
        doble: 9900,
        triple: 10900,
        cuadruple: 11900,
        quintuple: 13200
        }
    },

    "green-burger": {
        nombre: "Green Burger",
        descripcion: "Cheddar, salsa de rúcula, crispy, bacon, cebolla morada",
        imagenes: [
        "img/b/b9.1.png",
        "img/b/b9.2.png",
        "img/b/b9.3.png"
        ],
        precios: {
        simple: 8200,
        doble: 10000,
        triple: 11500,
        cuadruple: 12700,
        quintuple: 13900
        }
    },

    "thefresh-burger": {
        nombre: "THEFRESH Burger",
        descripcion: "Doble carne, cheddar, bacon, lechuga repollada, cebolla picada, salsa Sweetfred",
        imagenes: [
        "img/b/b10.1.png",
        "img/b/b10.2.png",
        "img/b/b10.3.png"
        ],
        precios: {
        simple: 8300,
        doble: 10800,
        triple: 12100,
        cuadruple: 13300,
        quintuple: 14100
        }
    },

    "burger-provolone": {
        nombre: "Burger Provolone",
        descripcion: "Doble queso provolone, salsa alioli, cebolla caramelizada, morrones asados",
        imagenes: [
        "img/b/b11.1.png",
        "img/b/b11.2.png",
        "img/b/b11.3.png"
        ],
        precios: {
        simple: 8600,
        doble: 13000,
        triple: 11900,
        cuadruple: 13200,
        quintuple: 14900
        }
    },

    "papas": {
        nombre: "Papas",
        descripcion: "",
        imagenes: [
        "img/papas/papas 3.png"
        ],
        precios: {
        unico: 6500
        }
    },

    "papas-con-cheddar": {
        nombre: "Papas con Cheddar",
        descripcion: "",
        imagenes: [
        "img/papas/papas 2.png"
        ],
        precios: {
        unico: 7000
        }
    },

    "papas-con-cheddar-y-bacon": {
        nombre: "Papas con Cheddar y Bacon",
        descripcion: "",
        imagenes: [
        "img/papas/papas 1.png"
        ],
        precios: {
        unico: 7500
        }
    },

    "salsa-de-rucula": {
        nombre: "Salsa de Rúcula",
        descripcion: "",
        imagenes: [
        "img/salsa/salsa.png"
        ],
        precios: {
        unico: 2000
        }
    },

    "salsa-fdb": {
        nombre: "Salsa FDB",
        descripcion: "",
        imagenes: [
        "img/salsa/image (6).png"
        ],
        precios: {
        unico: 2000
        }
    },

    "salsa-tasty": {
        nombre: "Salsa Tasty",
        descripcion: "",
        imagenes: [
        "img/salsa/image (1).png"
        ],
        precios: {
        unico: 2000
        }
    },

    "salsa-sweetfred": {
        nombre: "Salsa SweetFred",
        descripcion: "",
        imagenes: [
        "img/salsa/image (2).png"
        ],
        precios: {
        unico: 2000
        }
    },

    "salsa-cuarto-de-libra": {
        nombre: "Salsa Cuarto de Libra",
        descripcion: "",
        imagenes: [
        "img/salsa/image (3).png"
        ],
        precios: {
        unico: 2000
        }
    },

    "salsa-alioli": {
        nombre: "Salsa Alioli",
        descripcion: "",
        imagenes: [
        "img/salsa/image (4).png"
        ],
        precios: {
        unico: 2000
        }
    },

    "dip-de-cheddar": {
        nombre: "Dip de Cheddar",
        descripcion: "",
        imagenes: [
        "img/salsa/image (5).png"
        ],
        precios: {
        unico: 3000
        }
    },

    "lata-coca-cola": {
        nombre: "Lata Coca Cola",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (3).png"
        ],
        precios: {
        unico: 2500
        }
    },

    "lata-sprite": {
        nombre: "Lata Sprite",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (4).png"
        ],
        precios: {
        unico: 2500
        }
    },

    "lata-fanta": {
        nombre: "Lata Fanta",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (5).png"
        ],
        precios: {
        unico: 2500
        }
    },

    "coca-cola-1-5l": {
        nombre: "Coca Cola 1.5L",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (6).png"
        ],
        precios: {
        unico: 4500
        }
    },

    "sprite-1-5l": {
        nombre: "Sprite 1.5L",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (7).png"
        ],
        precios: {
        unico: 4500
        }
    },

    "fanta-1-5l": {
        nombre: "Fanta 1.5L",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (8).png"
        ],
        precios: {
        unico: 4500
        }
    },

    "coca-vidrio-1-25l": {
        nombre: "Coca Vidrio 1.25L",
        descripcion: "",
        imagenes: [
        "img/bebidas/image (9).png"
        ],
        precios: {
        unico: 3600
        }
    }

};