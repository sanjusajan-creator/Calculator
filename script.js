let out = document.getElementById("out-element");
window.onload = function(){
let out = document.getElementById("out-element");
if("ontouchstart" in window){
    out.disabled = true;
}else{
     out.disabled = false;
     out.oninput = function(){
        out.value = out.value.replace(/[^0-9+\-*/.]/g, "");
     }
}}
function numberClick(num){
   out.value += num;
}


function del(){
    // console.log(out.value)

    if(out.value==0 || out.value<10){
        out.value='';
    }
    else{
    out.value = out.value.replace(/.$/, "")
    }
    
}

function ac(){
    out.value='';
}
function operators(op){
    let indexNo = out.value.length - 1;
    let penUltimateindex = indexNo-1;
    if(op=== '='){
        var result = eval(out.value);
        out.value = result;
    }else if( out.value[indexNo]=='+'|| out.value[indexNo]=='-'|| out.value[indexNo]=='*'|| out.value[indexNo]=='/'||out.value[indexNo]=='**'|| out.value[indexNo]=='**0.5'||out.value[indexNo]=='.'){

    }else if(op==='+'||op==='-'||op==='*'||op==='/'||op==='**'||op==='**0.5' || op==='.'){
        out.value+=op
     }
}

document.onkeydown = function(e){
    if(e.key === "Enter"){
        operators('=')
    }
}
