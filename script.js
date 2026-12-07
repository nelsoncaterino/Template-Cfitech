function toggle(){
    const incone = document.querySelector('#toggle');
    const hamberger = document.querySelector('.hamburger');

    if(incone.innerHTML == "menu"){
        icone.innerHTML = 'close';
        hamberger.style.transform = "translateX(0)";
    }else{
        icone.innerHTML = "menu";
        hamberger.style.transform = "translateX(-100%)";
    }
}