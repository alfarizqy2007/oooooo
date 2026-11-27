let music =
document.getElementById("music");
function createLove(){

    const love = document.createElement("div");

    love.className = "love";

    const hearts = ["❤️","💖","💕","💗","💘"];

    love.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    love.style.left = Math.random() * window.innerWidth + "px";
    love.style.fontSize = (20 + Math.random() * 25) + "px";
    love.style.animationDuration = (4 + Math.random() * 3) + "s";

    document.body.appendChild(love);

    setTimeout(() => {
        love.remove();
    }, 7000);

}

setInterval(createLove, 300);



function openLove(){

document.querySelector(".intro")
.style.display="none";


document.querySelector(".love")
.style.display="block";


music.play();



typing();

}



let pesan = `

Selamat ulang tahun Nazwa Azahraa ❤️


Hari ini adalah hari spesial untuk seseorang
yang sangat berarti.


Semoga kamu selalu diberikan kesehatan,
kebahagiaan, dan semua impianmu tercapai.


Terima kasih sudah menjadi warna indah
dalam cerita hidup Alfa.


Tetap tersenyum yaa...


Karena senyummu adalah salah satu
hal yang paling aku suka.


❤️ Alfa

`;



let i=0;


function typing(){

if(i < pesan.length){

document.getElementById("text").innerHTML
+= pesan.charAt(i);

i++;

setTimeout(typing,50);

}

}


// Hati beterbangan

setInterval(()=>{

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.className="fly";


heart.style.left=
Math.random()*100+"vw";


document.body.appendChild(heart);


setTimeout(()=>{

heart.remove();

},5000);


},500);
