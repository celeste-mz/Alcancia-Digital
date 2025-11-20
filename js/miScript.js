document.getElementById('btnGuardar').addEventListener('click', ahorrar);
document.getElementById('btnRetirar').addEventListener('click', retirar);


//FUNCIÓN PARA AHORRAR
function ahorrar(){
    const monto= parseInt(document.getElementById('billetes').value);
    const mov= {tipo: "ahorro", cantidad: monto};

    let movimientos= JSON.parse(localStorage.getItem('movimientos')) || [];
    movimientos.push(mov);

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mostrarMovimientos();
}


//FUNCIÓN PARA RETIRAR
function retirar(){
    const cant= parseInt(document.getElementById('retiro').value);

    let movimientos= JSON.parse(localStorage.getItem('movimientos')) || [];

    const total= calcularTotal(movimientos);

    if(cant > total){
        alert("No tienes suficiente saldo para retirar");
        return;
    }

    const mov= {tipo: "retiro", cantidad: cant};
    movimientos.push(mov);

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    mostrarMovimientos();
}

//MOSTRAR MOVIMIENTOS
function mostrarMovimientos(){
    const lista= document.getElementById('listaMov');
    const totalP= document.getElementById('total');

    const movimientos= JSON.parse(localStorage.getItem('movimientos')) || [];

    let tabla= `<table border="1">
                    <tr>
                        <th>Tipo</th>
                        <th>Cantidad</th>
                    </tr>`;

    movimientos.forEach(m =>{
        tabla += `<tr>
                        <td>${m.tipo}</td>
                        <td>$${m.cantidad}</td>
                    </tr>`;
    });

    tabla += `</table>`
    lista.innerHTML= tabla;
    totalP.innerText= "$" + calcularTotal(movimientos);
}

//CALCULAR TOTAL
function calcularTotal(movs){
    let total=0;

    for(var i=0; i < movs.length; i++){
        if(movs[i].tipo==="ahorro"){
            total += movs[i].cantidad;
        }else{
            total-= movs[i].cantidad;
        }
    }
    return total;
}

//LLAMADA INICIAL
mostrarMovimientos();