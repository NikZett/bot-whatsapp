const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, {small: true});
    console.log('Escanea este QR con tu WhatsApp');
});

client.on('ready', () => {
    console.log('¡Bot conectado y escuchando mensajes!');
});

client.on('message', message => {
    const remitente = message.from;
    console.log('Llegó un mensaje de:', remitente);

    // 1. Aquí pones el número exacto de tu papá (sin el + y con @c.us al final)
    const contactosPermitidos = [
        '56927750137@c.us' 
        // Si quisieras agregar a Francisca o Harry después, los pones aquí abajo separados por comas
    ];

    if (!contactosPermitidos.includes(remitente)) {
        return; // Ignora el mensaje si no es tu papá
    }

    const texto = message.body.toLowerCase();

    if (texto.includes('buenos dias') || texto.includes('buenos días')) {
        
        console.log(`Mensaje válido. Esperando 1 minuto para responder a ${remitente}...`);

        // 2. Creamos una lista (Array) con varias opciones de respuesta
        const respuestasPosibles = [
            '¡Buenos días papá! Que tengas un excelente día, te mando un abrazo enorme.',
            'Hola, muy buenos días. Espero que todo salga super hoy un abrazo <3.',
            '¡Buen día! Aquí empezando la jornada, un abrazo.',
            'Buenos días, que tengas una muy buena mañana un abrazo :D.',
            '¡Hola, buenos días! Todo bien por acá, ojalá tú también que tengas una buena jornada <3.'
        ];

        // 3. Esta línea es pura "magia": elige un número al azar entre 0 y la cantidad de respuestas que haya
        const indiceAleatorio = Math.floor(Math.random() * respuestasPosibles.length);
        
       
        const respuestaElegida = respuestasPosibles[indiceAleatorio];

        setTimeout(() => {
            
            message.reply(respuestaElegida);
            console.log('Respuesta enviada:', respuestaElegida);
        }, 60000); 
    }
});

client.initialize();