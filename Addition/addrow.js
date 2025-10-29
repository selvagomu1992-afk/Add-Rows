var BTN=document.querySelector('#btn');
var Result=document.querySelector('#result');

BTN.onclick=function(){
    var DIV=document.createElement('div');
    DIV.innerHTML=genaretIt();
    document.getElementById("box").appendChild(DIV);
}

function genaretIt(){
    return "<input type='text' class='txt'><button onclick='removeIT(this)'>Remove</button>"
}

function removeIT(btn){
    document.getElementById("box").removeChild(btn.parentNode);
}

Result.onclick=function(){
    var total=0;
    var X=document.querySelectorAll('.txt');
    for(i=0; i<X.length;i++){
        total=total+Number(X[i].value);
    }
    alert(total);
}