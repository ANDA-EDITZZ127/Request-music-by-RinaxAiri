emailjs.init("mhNeDAUHh_CPF75rt");

const form = document.getElementById("requestForm");
const popup = document.getElementById("successPopup");

const musicButton = document.getElementById("musicButton");
const bgm = document.getElementById("bgm");
const sendSound = document.getElementById("sendSound");

const musicPopup = document.getElementById("musicPopup");
const musicCover = document.getElementById("musicCover");
const musicTitle = document.getElementById("musicTitle");
const musicArtist = document.getElementById("musicArtist");

const playlist = [

    {
        file: "music1.mp3",
        title: "If I Could Be A Constellation",
        artist: "Kessoku Band",
        image: "kessoku.png"
    },

    {
        file: "music2.mp3",
        title: "Time Left",
        artist: "ZUTOMAYO",
        image: "zutomayo.png"
    },

    {
        file: "music3.mp3",
        title: "Void",
        artist: "Diamond Dust",
        image: "diamond_dust.png"
    }

];

let currentSong = 0;
let isPlaying = false;

bgm.src = playlist[currentSong].file;

document.addEventListener(
    "contextmenu",
    e => e.preventDefault()
);

function showMusicPopup(){

    musicCover.src =
        playlist[currentSong].image;

    musicTitle.innerText =
        playlist[currentSong].title;

    musicArtist.innerText =
        playlist[currentSong].artist;

    musicPopup.classList.add("show");

    setTimeout(() => {
        musicPopup.classList.remove("show");
    }, 2500);

}

musicButton.addEventListener(
    "click",
    async () => {

        if(!isPlaying){

            await bgm.play();

            isPlaying = true;

            musicButton.innerHTML = "🔊";

            musicButton.classList.remove(
                "musicOff"
            );

            musicButton.classList.add(
                "musicOn"
            );

            showMusicPopup();

        }else{

            bgm.pause();

            isPlaying = false;

            musicButton.innerHTML = "🔇";

            musicButton.classList.remove(
                "musicOn"
            );

            musicButton.classList.add(
                "musicOff"
            );

        }

    }
);

bgm.addEventListener(
    "ended",
    () => {

        currentSong++;

        if(
            currentSong >=
            playlist.length
        ){
            currentSong = 0;
        }

        bgm.src =
            playlist[currentSong].file;

        if(isPlaying){

            bgm.play();

            showMusicPopup();

        }

    }
);

form.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if(
            !emailRegex.test(
                from_email.value
            )
        ){

            alert(
                "Please enter a valid email address."
            );

            return;

        }

        const templateParams = {

            from_name:
                from_name.value,

            from_email:
                from_email.value,

            song_name:
                song_name.value,

            message:
                message.value

        };

        emailjs.send(
            "service_0s19fjk",
            "template_7a6i0wx",
            templateParams
        )

        .then(() => {

            popup.classList.add(
                "show"
            );

            sendSound.currentTime = 0;
            sendSound.play();

            if(
                navigator.vibrate
            ){
                navigator.vibrate(
                    200
                );
            }

            form.reset();

            setTimeout(() => {

                popup.classList.remove(
                    "show"
                );

            },3200);

        })

        .catch((error) => {

            console.log(error);

            alert(
                "Failed to send request."
            );

        });

    }
);