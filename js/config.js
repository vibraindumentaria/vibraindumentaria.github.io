/* =====================================================================
   CONFIGURACIÓN DE LA TIENDA  ·  Este es el ÚNICO archivo que hace falta
   tocar para cambiar textos, precios, productos, contacto y colores.
   Guardá el archivo y recargá la página para ver los cambios.
   ===================================================================== */
window.TIENDA = {

  // ---------- MARCA ----------
  marca: "Vibra",
  bajada: "indumentaria cómoda",
  ciudad: "Mendoza",
  // Si algún día querés usar una imagen como logo, poné la ruta acá
  // (ej: "img/logo.png"). Si queda vacío se usa el logo dibujado de VIBRA.
  logoImagen: "",

  // ---------- FONDO DEL LOCAL (adentro, donde giran los carteles) ----------
  // Foto real de un local de ropa. Si se deja "", el local se dibuja en 3D.
  fondoLocal: "img/local.jpg",

  // ---------- COLORES (los del logo) ----------
  colores: {
    marino: "#1F2A44",   // fondo principal
    rosa:   "#E8A1B4",   // acento
    rosaClaro: "#F7DCE3",
    bordo:  "#7A2135",
    crema:  "#F3EBDD"
  },

  // ---------- CONTACTO Y REDES ----------
  // WhatsApp: código de país + área sin 0 + número sin 15. Ej Mendoza: 5492614123456
  whatsapp: "5492616663441",
  whatsappTexto: "261 666-3441", // cómo se muestra el número en la página
  instagram: "vibra.indumentaria25", // sin @
  tiktok: "",            // ej: "vibra.mza"
  email: "",             // ej: "hola@vibra.com"
  direccion: "",         // ej: "Showroom en Godoy Cruz, con cita previa"
  horarios: "De 9:00 a 20:00 h",

  // ---------- PAGOS ----------
  // Botón "Pagar con Mercado Pago" del carrito. Dos formas de activarlo:
  // 1) apiPago: dirección del "cobrador" de Mercado Pago (Cloudflare Worker gratis, ver cobrador-vibra.js).
  //    Arma el pago con el carrito completo y los precios de este archivo. Ej: "https://vibra-pagos.tunombre.workers.dev"
  // 2) mercadoPagoLink: un link de pago fijo de MP ("Cobrar" > "Link de pago"). Se usa si apiPago está vacío.
  // Mientras los dos estén vacíos, el botón avisa que el pago con MP todavía no está activo.
  apiPago: "https://vibra-pagos.perdrielshop.workers.dev",
  mercadoPagoLink: "",
  cuotasSinInteres: 0,          // cuotas sin interés que se muestran (0 = no se muestran; tienen que coincidir con Mercado Pago)
  // Transferencia: alias de la cuenta que recibe las transferencias. Si queda "", se pasa por WhatsApp.
  aliasTransferencia: "juli.maru.23", // ej: "vibra.mza.mp"
  titularTransferencia: "Maria Eugenia Bordón", // nombre del titular (opcional, ayuda a que confíen)
  billetera: "",                // dónde está la cuenta (ej: "Mercado Pago", "Banco Nación")
  descuentoTransferencia: 10,   // % de descuento si pagan por transferencia (0 = sin descuento)
  envios: "Envíos dentro de Mendoza y a todo el país por correo. Retiro sin cargo coordinando por WhatsApp.",
  // Costo del envío (se suma al total del carrito). 0 = gratis.
  envioMendoza: 0,
  envioSucursal: 0,          // otra provincia, retiro en sucursal Andreani
  envioOtraProvincia: 15500, // otra provincia, a domicilio (cotización Andreani 1 kg, 5x20x30 cm)

  // ---------- STOCK ----------
  // El stock se carga en cada color de cada producto, por talle. Ej: stock: { S: 3, M: 5, L: 0, XL: 2 }
  //   0 = sin stock (el talle aparece tachado y no se puede comprar).
  //   Si un talle no figura, cuenta como sin stock. Si el color no tiene "stock", se vende sin límite.
  // Cuando quedan pocas, la página avisa "¡Quedan 2!". Desde cuántas avisar:
  avisoPocoStock: 3,
  // Más adelante (con la tienda publicada): link de una planilla de Google publicada como CSV,
  // con columnas producto | color | talle | stock. Si está puesto, manda la planilla y no hace falta tocar este archivo.
  planillaStock: "",

  // ---------- AVISOS (barra que se mueve arriba de todo) ----------
  avisos: ["Envíos gratis en Mendoza", "Pagá con Mercado Pago o transferencia", "Cambios fáciles"],

  // ---------- BENEFICIOS (franja después del showroom) ----------
  // icono: "envio" | "cuotas" | "cambio" | "atencion" | "segura"
  beneficios: [
    { icono: "envio", titulo: "Envíos gratis en Mendoza", texto: "Al resto del país, gratis a sucursal Andreani" },
    { icono: "cuotas", titulo: "Pagá como quieras", texto: "Mercado Pago o transferencia con 10% off" },
    { icono: "cambio", titulo: "Cambios fáciles", texto: "Si no te queda, lo cambiamos" },
    { icono: "atencion", titulo: "Atención personalizada", texto: "Te asesoramos por WhatsApp" }
  ],

  // ---------- MEDIOS DE PAGO (se muestran en el pie) ----------
  mediosPago: ["Mercado Pago", "Tarjeta de crédito", "Tarjeta de débito", "Transferencia"],

  // ---------- TESTIMONIOS ----------
  // Cargá SOLO opiniones reales de clientas. Mientras esté vacío se muestra
  // una invitación a dejar la primera opinión. Formato:
  // { nombre: "Nombre", estrellas: 5, titulo: "Re lindo todo", texto: "Lo que dijo", foto: "img/clienta1.jpg" }
  testimonios: [],

  // ---------- TEXTOS ----------
  textos: {
    nosotrasTitulo: "Hecho en Mendoza, pensado para vos",
    nosotrasTexto: "VIBRA nace de una idea simple: que la ropa cómoda también te haga sentir linda. Elegimos morley suave, cortes amplios y colores que combinan entre sí, para que armes tu conjunto sin pensarlo dos veces.",
    // Escribí acá cómo se compra (se muestran como pasos)
    pasos: [
      "Tocá un maniquí o una prenda y elegí color y talle.",
      "Agregala al carrito. Podés sumar varias.",
      "Enviá el pedido por WhatsApp y coordinamos pago y entrega."
    ]
  },

  // Vistas 3D dibujadas (percha y desfile) en productos que ya tienen foto: false = solo foto/video real.
  vista3D: false,

  // ---------- PRODUCTOS ----------
  // destacado: false = no aparece en las bases giratorias del local (sí en el catálogo).
  // video: ruta de un video del conjunto girando 360° (ej "img/productos/polo-marino.mp4"). Pestaña "Giro 360°": se puede arrastrar para girarlo a mano.
  // desfile: ruta de un video de una modelo caminando con el conjunto puesto (ej "img/productos/polo-marino-desfile.mp4").
  //          Si está, es lo primero que se ve al abrir el producto (pestaña "Desfile"). Se pone por color, igual que foto y video.
  // arriba: "buzo" | "remera" | "polo" | "top" | "campera" | "ninguno"
  // abajo:  "jogger" | "recto" | "ancho" | "short" | "ninguno"
  // Cada color tiene: nombre, arriba (color de la parte de arriba), abajo, franja (detalle, o "" sin franja)
  // cuello (color del cuello, opcional) y foto (ruta de la foto de ese color). Si un color no tiene foto se muestra el modelo 3D.
  // stock: cantidad por talle de ese color (ver STOCK más arriba).
  // PRECIOS Y STOCK DE EJEMPLO: cambialos por los reales.
  productos: [
    {
      id: "conjunto-polo", nombre: "Conjunto Polo", precio: 42000, etiqueta: "Nuevo",
      descripcion: "Remera polo corta con medio cierre y vivos al tono, con short haciendo juego.",
      arriba: "polo", abajo: "short", talles: ["S", "M", "L", "XL"],
      colores: [
        { nombre: "Azul marino", arriba: "#1d2a4f", abajo: "#1d2a4f", franja: "#e9e9ee", foto: "img/productos/conjunto-polo-marino.jpg", stock: { S: 4, M: 6, L: 3, XL: 1 } },
        { nombre: "Celeste", arriba: "#7f9fc4", abajo: "#7f9fc4", franja: "#dfe5ee", foto: "img/productos/conjunto-polo-celeste.jpg", video: "img/productos/conjunto-polo-celeste.mp4", stock: { S: 2, M: 5, L: 4, XL: 0 } },
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "#e9e9ee", foto: "img/productos/conjunto-polo-negro.jpg", stock: { S: 5, M: 5, L: 2, XL: 2 } }
      ]
    },
    {
      id: "conjunto-clasico", nombre: "Conjunto Clásico", precio: 48000, etiqueta: "",
      descripcion: "Polo corta con cuello blanco y pantalón ancho con franjas laterales y puño regulable.",
      arriba: "polo", abajo: "ancho", talles: ["S", "M", "L", "XL"],
      colores: [
        { nombre: "Azul marino", arriba: "#1d2a4f", abajo: "#1d2a4f", franja: "#f4f4f4", cuello: "#f4f4f4", foto: "img/productos/conjunto-clasico-marino.jpg", video: "img/productos/conjunto-clasico-marino.mp4", stock: { S: 3, M: 4, L: 4, XL: 2 } },
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "#f4f4f4", cuello: "#f4f4f4", foto: "img/productos/conjunto-clasico-negro.jpg", stock: { S: 0, M: 2, L: 3, XL: 1 } }
      ]
    },
    {
      id: "conjunto-tenis", nombre: "Conjunto Tenis", precio: 40000, etiqueta: "",
      descripcion: "Remera corta con cuello alto y medio cierre, con short de vivos bordó. Estilo retro.",
      arriba: "polo", abajo: "short", talles: ["S", "M", "L"],
      colores: [
        { nombre: "Crema y bordó", arriba: "#f1ede6", abajo: "#f1ede6", franja: "#6e1f2c", cuello: "#6e1f2c", foto: "img/productos/conjunto-tenis-crema.jpg", stock: { S: 2, M: 3, L: 1 } }
      ]
    },
    {
      id: "conjunto-rosa", nombre: "Conjunto Rosa", precio: 46000, etiqueta: "",
      descripcion: "Campera corta con cierre y capucha, con short de franjas blancas.",
      arriba: "campera", abajo: "short", talles: ["S", "M", "L"],
      colores: [
        { nombre: "Rosa", arriba: "#efb3c6", abajo: "#efb3c6", franja: "#ffffff", foto: "img/productos/conjunto-rosa.jpg", video: "img/productos/conjunto-rosa.mp4", desfile: "img/productos/conjunto-rosa-desfile.mp4", stock: { S: 1, M: 4, L: 3 } }
      ]
    },
    {
      id: "short-franjas", nombre: "Short con franjas", precio: 22000, etiqueta: "",
      descripcion: "Short de tiro alto con franjas laterales y bolsillos. Combina con todas las remeras.",
      arriba: "ninguno", abajo: "short", talles: ["S", "M", "L", "XL"],
      colores: [
        { nombre: "Azul", arriba: "#2e4a6b", abajo: "#2e4a6b", franja: "#f4f4f4", foto: "img/productos/short-franjas-azul.jpg", video: "img/productos/short-franjas-azul.mp4", stock: { S: 6, M: 8, L: 5, XL: 3 } },
        { nombre: "Blanco", arriba: "#f4f2ee", abajo: "#f4f2ee", franja: "#1d2a4f", foto: "img/productos/short-franjas-blanco.jpg", video: "img/productos/short-franjas-blanco.mp4", stock: { S: 0, M: 0, L: 0, XL: 0 } }
      ]
    },
    {
      id: "body-negro", nombre: "Body manga corta", precio: 24000, etiqueta: "",
      descripcion: "Body de manga corta con estampa, ideal para usar con el pantalón ancho o el short.",
      arriba: "remera", abajo: "ninguno", talles: ["S", "M", "L"],
      colores: [
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "", foto: "img/productos/body-negro.jpg", video: "img/productos/body-negro.mp4", stock: { S: 3, M: 2, L: 4 } }
      ]
    }
  ]
};
