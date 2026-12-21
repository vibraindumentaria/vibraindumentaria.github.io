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
  envios: "Envíos a todo el país por Correo Argentino, a domicilio o a sucursal. El costo del envío lo paga quien compra. Retiro sin cargo coordinando por WhatsApp.",
  // Envíos por Correo Argentino. Costo que se suma al total del carrito (y a Mercado Pago).
  // 0 = "a coordinar": no se cobra en la página y se cotiza por WhatsApp según el código postal.
  envioMendoza: 0,           // (ya no se usa)
  envioSucursal: 0,          // Correo Argentino, retiro en sucursal
  envioOtraProvincia: 0,     // Correo Argentino, a domicilio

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
  avisos: ["Envíos a todo el país", "10% off pagando por transferencia", "Pagá con Mercado Pago"],

  // ---------- BENEFICIOS (franja después del showroom) ----------
  // icono: "envio" | "cuotas" | "cambio" | "atencion" | "segura"
  beneficios: [
    { icono: "envio", titulo: "Envíos a todo el país", texto: "Por Correo Argentino, a domicilio o a sucursal. Retiro sin cargo" },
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
  // cartel: foto de la modelo SIN fondo (webp/png transparente) que gira parada sobre la base de la entrada. Si no está, se usa el cartel con marco.
  // destacado: false = no aparece en las bases giratorias del local (sí en el catálogo).
  // video: ruta de un video del conjunto girando 360° (ej "img/productos/polo-marino.mp4"). Pestaña "Giro 360°": se puede arrastrar para girarlo a mano.
  // desfile: ruta de un video de una modelo caminando con el conjunto puesto (ej "img/productos/polo-marino-desfile.mp4").
  //          Si está, es lo primero que se ve al abrir el producto (pestaña "Desfile"). Se pone por color, igual que foto y video.
  // arriba: "buzo" | "remera" | "polo" | "top" | "campera" | "ninguno"
  // abajo:  "jogger" | "recto" | "ancho" | "short" | "ninguno"
  // Cada color tiene: nombre, arriba (color de la parte de arriba), abajo, franja (detalle, o "" sin franja)
  // cuello (color del cuello, opcional) y foto (ruta de la foto de ese color). Si un color no tiene foto se muestra el modelo 3D.
  // fotos: fotos extra de ese color (otra pose/ángulo). Se pasan con flechas o deslizando en la pestaña "Foto". Ej: fotos: ["img/productos/x-2.jpg"]
  // stock: cantidad por talle de ese color (ver STOCK más arriba).
  // Cada prenda tiene 1 sola unidad: con stock 1 aparece el cartel "🔥 ¡Última unidad!".
  productos: [
    {
      id: "conjunto-puma-celeste", nombre: "Conjunto Puma celeste", precio: 38000, etiqueta: "", cartel: "img/carteles/conjunto-polo-celeste.webp",
      descripcion: "¿Querés verte arreglada sin dejar de estar cómoda? Polo corta con medio cierre y short haciendo juego: te lo ponés y ya tenés el look armado, sin pensar qué combinar. Liviano y fresco para el verano mendocino. Talle 3.",
      arriba: "polo", abajo: "short", talles: ["3"],
      colores: [
        { nombre: "Celeste", arriba: "#7f9fc4", abajo: "#7f9fc4", franja: "#dfe5ee", foto: "img/productos/conjunto-polo-celeste-modelo.jpg", fotos: ["img/productos/conjunto-polo-celeste-modelo-2.jpg"], video: "img/productos/conjunto-polo-celeste-360.mp4", stock: { "3": 1 } }
      ]
    },
    {
      id: "conjunto-adidas-negro", nombre: "Conjunto Adidas negro 3 piezas", precio: 40000, etiqueta: "", cartel: "img/carteles/conjunto-clasico-negro.webp",
      descripcion: "3 piezas, mil looks: remera corta tipo polo con cuello blanco, pantalón ancho con franjas y puño regulable, y vincha. El pantalón amplio no aprieta en ningún lado, ideal para todo el día afuera. El negro estiliza y combina con todo. Talle 1.",
      arriba: "polo", abajo: "ancho", talles: ["1"],
      colores: [
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "#f4f4f4", foto: "img/productos/conjunto-clasico-negro-modelo.jpg", video: "img/productos/conjunto-clasico-negro.mp4", cuello: "#f4f4f4", stock: { "1": 1 } }
      ]
    },
    {
      id: "conjunto-adidas-blanco", nombre: "Conjunto Adidas blanco 3 piezas", precio: 40000, etiqueta: "", cartel: "img/carteles/conjunto-3piezas-blanco.webp",
      descripcion: "El look retro que todas te van a preguntar dónde lo compraste. 3 piezas: remera corta tipo polo con detalles azul marino, pantalón ancho con franjas y puño regulable, y vincha. Cómodo como un jogging, lindo como para salir. Talle 3.",
      arriba: "polo", abajo: "ancho", talles: ["3"],
      colores: [
        { nombre: "Blanco y azul", arriba: "#f3efe6", abajo: "#f3efe6", franja: "#1d2a4f", foto: "img/productos/conjunto-3piezas-blanco-modelo.jpg", fotos: ["img/productos/conjunto-3piezas-blanco-modelo-2.jpg"], video: "img/productos/conjunto-3piezas-blanco-360.mp4", cuello: "#1d2a4f", stock: { "3": 0 } }
      ]
    },
    {
      id: "conjunto-adidas-azul-3", nombre: "Conjunto Adidas azul 3 piezas", precio: 40000, etiqueta: "", cartel: "img/carteles/conjunto-3piezas-azul.webp",
      descripcion: "Tres prendas, tres planes: con el pantalón largo para los días frescos, con la calza corta para el gym o el calor, y la remera corta que va con las dos. Pagás un conjunto y te vestís toda la semana. Calza pegadita y pantalón suelto con puño regulable. Talle 1.",
      arriba: "remera", abajo: "ancho", talles: ["1"],
      colores: [
        { nombre: "Azul marino", arriba: "#1d2a4f", abajo: "#1d2a4f", franja: "#f4f4f4", foto: "img/productos/conjunto-3piezas-azul-modelo.jpg", fotos: ["img/productos/conjunto-3piezas-azul-modelo-2.jpg"], video: "img/productos/conjunto-3piezas-azul-360.mp4", stock: { "1": 1 } }
      ]
    },
    {
      id: "conjunto-adidas-rosa", nombre: "Conjunto Adidas rosa", precio: 38000, etiqueta: "", cartel: "img/carteles/conjunto-rosa.webp",
      descripcion: "Para esos días en que querés andar cómoda pero con onda. Campera corta con capucha y short al tono: abrigás arriba sin pasar calor abajo, perfecto para la mañana fresca y el mediodía caluroso. Talle 1.",
      arriba: "campera", abajo: "short", talles: ["1"],
      colores: [
        { nombre: "Rosa", arriba: "#efb3c6", abajo: "#efb3c6", franja: "#ffffff", foto: "img/productos/conjunto-rosa-modelo.jpg", fotos: ["img/productos/conjunto-rosa-modelo-2.jpg"], video: "img/productos/conjunto-rosa-360.mp4", desfile: "img/productos/conjunto-rosa-desfile.mp4", stock: { "1": 1 } }
      ]
    },
    {
      id: "remeron-hello-kitty", nombre: "Remerón Hello Kitty", precio: 15000, etiqueta: "", cartel: "img/carteles/remeron-hello-kitty.webp",
      descripcion: "Un remerón amplio que no marca nada y queda divino. Estilo camiseta de fútbol a rayas con detalles de Hello Kitty: lo usás suelto con calza, short o como vestidito. Comodidad total y un look que llama la atención. Talle XL.",
      arriba: "remera", abajo: "ninguno", talles: ["XL"],
      colores: [
        { nombre: "Blanco y negro", arriba: "#f4f4f4", abajo: "#1b1c22", franja: "#1b1c22", foto: "img/productos/remeron-hello-kitty-modelo.jpg", fotos: ["img/productos/remeron-hello-kitty-modelo-2.jpg", "img/productos/remeron-hello-kitty-modelo-3.jpg"], video: "img/productos/remeron-hello-kitty-360.mp4", stock: { "XL": 1 } }
      ]
    },
    {
      id: "remeron-adidas-rosa", nombre: "Remerón Adidas rosa", precio: 15000, etiqueta: "", destacado: false,
      descripcion: "El remerón que resuelve el outfit en dos segundos: amplio, liviano y súper llamativo, estilo camiseta de fútbol a rayas rosas. Te tapa lo justo, no se pega al cuerpo y va con calza, short o jean. Talle XL.",
      arriba: "remera", abajo: "ninguno", talles: ["XL"],
      colores: [
        { nombre: "Rosa", arriba: "#efb3c6", abajo: "#efb3c6", franja: "#ffffff", foto: "img/productos/remeron-rosa-modelo.jpg", fotos: ["img/productos/remeron-rosa-modelo-2.jpg", "img/productos/remeron-rosa-modelo-3.jpg"], video: "img/productos/remeron-rosa-360.mp4", stock: { "XL": 0 } }
      ]
    },
    {
      id: "conjunto-puma-negro", nombre: "Conjunto Puma negro", precio: 38000, etiqueta: "", destacado: false,
      descripcion: "El conjunto comodín: polo corta con medio cierre y short haciendo juego. Negro, básico y fácil de combinar, para el gym, la facu o un mate en la plaza. Te sentís cómoda y bien vestida a la vez. Talle 2.",
      arriba: "polo", abajo: "short", talles: ["2"],
      colores: [
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "#e9e9ee", foto: "img/productos/conjunto-polo-negro-modelo.jpg", fotos: ["img/productos/conjunto-polo-negro-modelo-2.jpg", "img/productos/conjunto-polo-negro-modelo-3.jpg"], video: "img/productos/conjunto-polo-negro-360.mp4", stock: { "2": 1 } }
      ]
    },
    {
      id: "body-negro", nombre: "Body negro de algodón", precio: 18000, etiqueta: "", destacado: false,
      descripcion: "El body que no se sale del pantalón cuando te movés. De algodón suave, manga corta y estampa Puma: queda pegadito, marca la cintura y es la base perfecta para short, calza o pantalón ancho. Talle 2.",
      arriba: "remera", abajo: "ninguno", talles: ["2"],
      colores: [
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "", foto: "img/productos/body-negro-modelo.jpg", fotos: ["img/productos/body-negro-modelo-2.jpg"], video: "img/productos/body-negro-360.mp4", stock: { "2": 1 } }
      ]
    },
    {
      id: "short-adidas-blanco", nombre: "Short Adidas blanco", precio: 17000, etiqueta: "", destacado: false,
      descripcion: "Se vende solo el short. Fresco, liviano y con cintura elástica que no aprieta: el short para el calor que vas a querer usar todos los días. Blanco con franjas azules y bolsillos para el celu o las llaves. Talle 5.",
      arriba: "ninguno", abajo: "short", talles: ["5"],
      colores: [
        { nombre: "Blanco", arriba: "#f4f2ee", abajo: "#f4f2ee", franja: "#1d2a4f", foto: "img/productos/short-franjas-blanco-modelo.jpg", fotos: ["img/productos/short-franjas-blanco-modelo-2.jpg", "img/productos/short-franjas-blanco-modelo-3.jpg"], video: "img/productos/short-franjas-blanco-360.mp4", stock: { "5": 1 } }
      ]
    },
    {
      id: "short-adidas-azul", nombre: "Short Adidas azul marino", precio: 17000, etiqueta: "", destacado: false,
      descripcion: "Se vende solo el short. Cintura elástica, corte suelto y bolsillos de verdad: comodidad para el calor sin resignar onda. Azul marino con franjas blancas, combina con cualquier remera. Talle 5.",
      arriba: "ninguno", abajo: "short", talles: ["5"],
      colores: [
        { nombre: "Azul marino", arriba: "#1d2a4f", abajo: "#1d2a4f", franja: "#f4f4f4", foto: "img/productos/short-franjas-azul-modelo.jpg", fotos: ["img/productos/short-franjas-azul-modelo-2.jpg", "img/productos/short-franjas-azul-modelo-3.jpg"], video: "img/productos/short-franjas-azul-360.mp4", stock: { "5": 1 } }
      ]
    },
    {
      id: "conjunto-campera-short-verde", nombre: "Conjunto Adidas campera y short verde", precio: 45000, etiqueta: "Nuevo", destacado: false,
      descripcion: "El conjunto que te resuelve el look en un segundo: campera con cierre y short al tono, verde oliva con las tres tiras blancas. Liviano para el calor, abrigadito para la noche y cómodo para todo el día. Talle 3.",
      arriba: "campera", abajo: "short", talles: ["3"],
      colores: [
        { nombre: "Verde", arriba: "#2f3d2c", abajo: "#2f3d2c", franja: "#f4f4f4", foto: "img/productos/campera-short-verde-modelo.jpg", video: "img/productos/campera-short-verde-360.mp4", stock: { "3": 1 } }
      ]
    },
    {
      id: "conjunto-campera-short-beige", nombre: "Conjunto Adidas campera y short beige", precio: 45000, etiqueta: "Nuevo", destacado: false,
      descripcion: "Beige con detalles marrones: el combo más elegante de la temporada. Campera con cierre y short de cintura elástica que no marca ni aprieta, para salir arreglada sin dejar de estar cómoda. Talle 2.",
      arriba: "campera", abajo: "short", talles: ["2"],
      colores: [
        { nombre: "Beige", arriba: "#d8c8ad", abajo: "#d8c8ad", franja: "#5a3a22", foto: "img/productos/campera-short-beige-modelo.jpg", video: "img/productos/campera-short-beige-360.mp4", stock: { "2": 1 } }
      ]
    },
    {
      id: "conjunto-campera-short-azul", nombre: "Conjunto Adidas campera y short azul marino", precio: 45000, etiqueta: "Nuevo", destacado: false,
      descripcion: "Un clásico que nunca falla: campera y short azul marino con tiras blancas. Queda bien con zapatillas, sandalias o lo que tengas a mano, y te acompaña del mate al paseo sin cambiarte. Talle 2.",
      arriba: "campera", abajo: "short", talles: ["2"],
      colores: [
        { nombre: "Azul marino", arriba: "#1d2a4f", abajo: "#1d2a4f", franja: "#f4f4f4", foto: "img/productos/campera-short-azul-modelo.jpg", video: "img/productos/campera-short-azul-360.mp4", stock: { "2": 1 } }
      ]
    },
    {
      id: "conjunto-campera-short-negro", nombre: "Conjunto Adidas campera y short negro", precio: 45000, etiqueta: "Nuevo", destacado: false,
      descripcion: "Negro con tiras marrones estampadas: el conjunto con onda que se nota. Campera con cierre y short liviano y suelto, cómodo para moverte todo el día y fácil de combinar. Talles 4 y 5.",
      arriba: "campera", abajo: "short", talles: ["4", "5"],
      colores: [
        { nombre: "Negro", arriba: "#1b1c22", abajo: "#1b1c22", franja: "#8a5a34", foto: "img/productos/campera-short-negro-modelo.jpg", video: "img/productos/campera-short-negro-360.mp4", stock: { "4": 1, "5": 1 } }
      ]
    }
  ]
};
