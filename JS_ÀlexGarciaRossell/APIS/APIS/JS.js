
function compararTextos () {
    let x = document.getElementById("myText").value;
    let y = document.getElementById("myText2").value;

    if (x === y) {
    document.getElementById("resultado").innerHTML = 'Son iguales'
    }
    else {
    document.getElementById("resultado").innerHTML = 'No son iguales'
    }
}

function contarLetras () {

    let palabra = document.getElementById("Contar").value;
    let letras = palabra.length;
    let numero = false;

    for (let letra of palabra) {
        if (letra !== " " && !isNaN(letra)) {
            numero = true;
            break;
        }
    }
    
    if (palabra.length > 30) {
        document.getElementById("resultado2").innerHTML = 'ERROR: Pon menos letras';
    }
    else if (numero == true) {
        document.getElementById("resultado2").innerHTML = 'ERROR: No pongas un numero';
    } else {
        document.getElementById("resultado2").innerHTML = 'La palabra tiene ' + palabra.length + ' letras';
    }
}


function colorChange(elementTag, colorName) {
    let element = document.querySelector(elementTag);
    
    if (element) {
        element.style.backgroundColor = colorName;
    }
}

function raizCuadrada() {
    let x = parseFloat(document.getElementById("RQ").value);
    let Element = document.getElementById("raiz");

    if (x >= 0) {
        document.getElementById("raiz").value = Math.sqrt(x);
    } else {
        document.getElementById("resultado3").innerHTML = 'No puede hacer raíz cuadrada';
    }
}
function changeSize() {
    let Ancho = document.getElementById("Ancho").value;
    let Alto = document.getElementById("Alto").value;

    let img = document.getElementById("Skeleton");
    img.style.maxWidth = "2000px";
    img.style.maxHeight = "2000px";
    img.style.width = Ancho + "px";
    img.style.height = Alto + "px";
}

function café () {
    let img = document.getElementById("bebida");
    
    if (document.getElementById("Te").checked) {
        img.src = "images/Tea.jpg"; 
    } else if (document.getElementById("Cafe").checked) {
        img.src = "images/Cafe.jpg"; 
    }
    let complement = document.getElementById("complemento");
    
    if (document.getElementById("Cafe").checked && document.getElementById("Leche").checked) {
        complement.src = "images/Cafe-con-leche.jpg";
    } else if (document.getElementById("Te").checked && document.getElementById("Leche").checked) {
        complement.src = "images/Tea-milk.jpg"; 
    } else {
        complement.src = ""; 
    }
}

function extra() {
    let img = document.getElementById("extra");

    if (document.getElementById("Cookie").checked) {
        img.src = "images/Cookie.jpg"; 
    } else if (document.getElementById("Muffin").checked) {
        img.src = "images/Muffin.png"; 
    } else {
        img.src = "";
    }
}