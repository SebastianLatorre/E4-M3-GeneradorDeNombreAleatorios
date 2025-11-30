# 🛠️ E4-M3 Ejercicio - Generador de Nombres de Usuario 🤖

## Objetivo

Practicar el uso de métodos de los objetos preconstruidos `String` y `Math` para manipular texto y generar números aleatorios, combinándolos para crear un resultado dinámico a partir de la entrada del usuario.

## Instrucciones

### 1. Captura de Datos

-   Solicita al usuario su nombre utilizando `prompt()` y guárdalo en una variable.
-   Solicita al usuario su apellido en un segundo `prompt()` y guárdalo en otra variable.

### 2. Procesamiento de los Nombres

-   **Inicial**: Toma la primera letra del nombre. Puedes usar `slice(0, 1)` o `charAt(0)`.
-   **Apellido**: Toma las primeras tres letras del apellido. Usa `slice(0, 3)`.
-   **Formato**: Convierte ambos fragmentos a minúsculas utilizando `toLowerCase()`.

### 3. Generación de Número Aleatorio

Genera un número aleatorio de dos dígitos. Para ello, puedes combinar `Math.random()` con `Math.floor()`.

> **Pista**: `Math.random()` da un número entre 0 y 0.99... Si lo multiplicas por 90 (`Math.random() * 90`), obtendrás un número entre 0 y 89.99... Al redondearlo hacia abajo con `Math.floor()` y sumarle 10, obtendrás un número entero entre 10 y 99.

### 4. Ensamblaje y Muestra del Resultado

-   Une la inicial del nombre, los primeros caracteres del apellido y el número aleatorio para formar el nombre de usuario final. Puedes usar el operador `+` o el método `concat()`.
-   Muestra el resultado final en la consola (`console.log()`) con un mensaje claro.

## Ejemplo de Salida en Consola

Si el usuario ingresa "Ana" y "De Armas":

```
Tu nuevo nombre de usuario es: adea87
```

## Conceptos a Aplicar

### Objetos Preconstruidos: String y Math

**Métodos de String**:

-   `toLowerCase()`: Para la conversión a minúsculas.
-   `slice()` o `charAt()`: Para extraer partes de un string.
-   `concat()` (o el operador `+`): Para la unión de strings.

**Métodos de Math**:

-   `Math.random()`: Para generar un número decimal aleatorio.
-   `Math.floor()`: Para redondear hacia el entero inferior.

**Entrada de Datos**:

-   `prompt()`: Para solicitar datos al usuario.

## Entrega

El trabajo deberá ser entregado a través de un repositorio público en GitHub. Por favor, comparte únicamente el enlace a dicho repositorio. 📤
