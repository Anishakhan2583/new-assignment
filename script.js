function deleterow(btn){
    var row = btn.parentNode.parentNode;
    row.remove();
}
function changeImage(){
   document.getElementById("img").src="SMIT LOGO.jpg"
}


function removeImage(){
   document.getElementById("img").src="SMIT Wallpaper.jpg"
}
let counter=0;
function increase(){
    counter++;
    document.getElementById("btn").innerText= counter;
    console.log(counter)
}
function decrease(){
    counter--;
    document.getElementById("btn1").innerText= counter;
    console.log(counter)
}