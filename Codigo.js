function calculo(){
var a=parseInt(document .getElementById("n1") .value);
var b=parseInt(document .getElementById("n2") .value);
var op=document.getElementById("operar").value;
var resultado;

if(op=="1"){
resultado=a+b;
}
if(op=="2"){
resultado=a-b;
}
if(op=="3"){
   resultado=a*b;
}

document.getElementById("resultado2").textContent="el resultado es: "+resultado;
}
function validar(){
var usuario=document.getElementById("usuario").value;
var clave=document.getElementById("password").value;
if(usuario=="luca" && clave=="1234"){
    window.location.href="/pagina.html"
}else{
    alert("USUARIO INVALIDO")
}

}
function limpiar(){
document.getElementById("usuario").value="";
document.getElementById("password").value="";

}
function afiliar(){
var ema=document.getElementById("correo").value;
document.getElementById("nombre").value="";
document.getElementById("apellido").value="";
document.getElementById("edad").value="";
document.getElementById("correo").value="";
document.getElementById("telefono").value="";

if (ema=="2213899@ucc.edu.ar"){
    document.getElementById("resultado3").textContent="Usuario ya existente";
}else{
    document.getElementById("resultado3").textContent="Informacion enviada";
}

}
function comprar(){
var pa=document.getElementById("pais").value;
var ub=document.getElementById("ubi").value;

if(pa=="1" && ub=="1"){
    document.getElementById("resultado4").textContent=" $60 entrada en campo en Fra";

}
if(pa=="1" && ub=="2"){
    document.getElementById("resultado4").textContent=" $70 entrada en platea 1 Fra";

}
if(pa=="1" && ub=="3"){
    document.getElementById("resultado4").textContent=" $75 entrada en platea 2 Fra";

}
if(pa=="1" && ub=="4"){
    document.getElementById("resultado4").textContent=" $120 entrada en VIP Fra";

}
if(pa=="2" && ub=="1"){
    document.getElementById("resultado4").textContent=" $55 entrada en campo en Esp";

}
if(pa=="2" && ub=="2"){
    document.getElementById("resultado4").textContent=" $65 entrada en platea 1 Esp";

}
if(pa=="2" && ub=="3"){
    document.getElementById("resultado4").textContent=" $70 entrada en platea 2 Esp";

}
if(pa=="2" && ub=="4"){
    document.getElementById("resultado4").textContent=" $110 entrada en VIP Esp";

}
if(pa=="3" && ub=="1"){
    document.getElementById("resultado4").textContent=" $65 entrada en campo en Ger";

}
if(pa=="3" && ub=="2"){
    document.getElementById("resultado4").textContent=" $80 entrada en platea 1 Ger";

}
if(pa=="3" && ub=="3"){
    document.getElementById("resultado4").textContent=" $85 entrada en platea 2 Ger";

}
if(pa=="3" && ub=="4"){
    document.getElementById("resultado4").textContent=" $150 entrada en VIP Ger";

}
if(pa=="4" && ub=="1"){
    document.getElementById("resultado4").textContent=" $60 entrada en campo en Pol";

}
if(pa=="4" && ub=="2"){
    document.getElementById("resultado4").textContent=" $70 entrada en platea 1 Pol";

}
if(pa=="4" && ub=="3"){
    document.getElementById("resultado4").textContent=" $75 entrada en platea 2 Pol";

}
if(pa=="4" && ub=="4"){
    document.getElementById("resultado4").textContent=" $120 entrada en VIP Pol";

}


}