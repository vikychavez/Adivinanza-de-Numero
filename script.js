let numeroAzar=Math.floor(Math.random()*100)+1
let numeroEntrada=document.getElementById("numeroEntrada")
let mensaje=document.getElementById("mensaje")
function CheckearResultado()
{
    let numeroIngresado=parseInt(numeroEntrada.value)
    if (numeroIngresado<1 || numeroIngresado>100 || isNaN(numeroIngresado))
    {
        mensaje.textContent="Ingresar número válido entre 1 y 100"
        return
    }
    if (numeroIngresado==numeroAzar)
    {
        mensaje.textContent="Felicitaciones!! Número Correcto"
        mensaje.style.color='green'
        numeroEntrada.disabled=true
        
    }else if (numeroIngresado<numeroAzar)
            {
                mensaje.textContent="Ingresar un Nro mas alto"
                mensaje.style.color='red'
            }
            else{
                  mensaje.textContent="Ingresar un Nro Menor"
                  mensaje.style.color='red'
                }

}