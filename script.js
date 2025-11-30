// Captura de Datos
const nombre = prompt('¿Cuál es tu nombre?');
const apellido = prompt('¿Cuál es tu apellido?');

// Verificar que el usuario ingresó ambos datos
if (nombre && apellido) {
    // Procesamiento de los Nombres
    // Inicial: primera letra del nombre
    const inicial = nombre.slice(0, 1).toLowerCase();

    // Apellido: primeras tres letras del apellido
    const apellidoParcial = apellido.slice(0, 3).toLowerCase();

    // Generación de Número Aleatorio
    // Número aleatorio de dos dígitos (entre 10 y 99)
    const numeroAleatorio = Math.floor(Math.random() * 90) + 10;

    // Ensamblaje del nombre de usuario
    const nombreUsuario = inicial + apellidoParcial + numeroAleatorio;

    // Mostrar resultado en la consola
    console.log('=== Generador de Nombres de Usuario ===');
    console.log('Nombre ingresado: ' + nombre);
    console.log('Apellido ingresado: ' + apellido);
    console.log('Inicial del nombre: ' + inicial);
    console.log('Primeras 3 letras del apellido: ' + apellidoParcial);
    console.log('Número aleatorio: ' + numeroAleatorio);
    console.log('=====================================');
    console.log('Tu nuevo nombre de usuario es: ' + nombreUsuario);
    console.log('=====================================');

    // Mostrar resultado en la página
    document.getElementById('username').textContent = nombreUsuario;
    document.getElementById('result').classList.add('show');
} else {
    console.log('❌ Debes ingresar tanto tu nombre como tu apellido.');
    alert('Por favor, ingresa tu nombre y apellido para continuar.');
}
