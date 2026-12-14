let pelaajat = [];
let vuoro = 0;
let kierrospisteet = 0;
let pisteet = [];
let noppienMaara = 0;
let tuplatPerakkain = 0;


const aloita = document.getElementById("aloita");
const nappi = document.getElementById("nappi");
const nimi = document.getElementById("nimi");
const heita = document.getElementById("heita");
const lopeta = document.getElementById("lopeta");
const tulos = document.getElementById("tulos");
const pelaajalista = document.getElementById("pelaajalista");
const pelaajiennimet = document.getElementById("pelaajiennimet");
const pelialue = document.getElementById("pelialue");
const pelimuoto = document.getElementById("pelimuoto");
const vuoroteksti = document.getElementById("vuoroteksti");
const kierrosteksti = document.getElementById("kierrosteksti");
const pistetilanne = document.getElementById("pistetilanne");
const yksinoppa = document.getElementById("yksinoppa");
const kaksinoppaa = document.getElementById("kaksinoppaa");


aloita.addEventListener("click", AloitaPelifunktio);
nappi.addEventListener("click", lisaapelaajafunktio);
heita.addEventListener("click", nappifunktio);
lopeta.addEventListener("click", lopetavuorofunktio);
yksinoppa.addEventListener("click", valitseYksi)
kaksinoppaa.addEventListener("click", valitseKaksi)

function lisaapelaajafunktio() {
    if (nimi.value !== ""){
        pelaajat.push(nimi.value);

        pelaajalista.innerHTML = "";
        for (let pelaaja of pelaajat) {
            pelaajalista.innerHTML += "<li>" + pelaaja + "</li>";
        }

        nimi.value = "";
    }
}

function AloitaPelifunktio() {
    if (pelaajat.length >= 2) {
        pelaajiennimet.style.display = "none";
        pelimuoto.style.display = "none";
        aloita.style.display = "none"
        pelialue.style.display = "block";

         for(let i = 0; i < pelaajat.length; i++) {
        pisteet.push(0);
        }
        paivitaTilanne();
    } else {
        alert("Lisää vähintän kaksi pelaajaa!")

    }
    
}

function valitseYksi() {
    noppienMaara = 1;
}

function valitseKaksi() {
    noppienMaara = 2;
}

function nappifunktio() {
    if (noppienMaara === 1) {
        let nopanLuku = Math.floor(Math.random() * 6) + 1;
        tulos.innerHTML = "Heitit: " + nopanLuku;

        if (nopanLuku === 1) {
            kierrospisteet = 0;
            lopetavuorofunktio();
        } else {
            kierrospisteet += nopanLuku;
            paivitaTilanne();
    } 
    } else {
        let noppa1 = Math.floor(Math.random() * 6) + 1;
        let noppa2 = Math.floor(Math.random() * 6) + 1;
        tulos.innerHTML = "Heitit: " + noppa1 + " ja " + noppa2;
     
    
        if (noppa1 === 1 && noppa2 === 1) {
            tuplatPerakkain ++;
                if (tuplatPerakkain === 3) {
                    tuplatPerakkain = 0;
                    kierrospisteet = 0;
                    lopetavuorofunktio();
                } else {
                    kierrospisteet += 25;
                }

            paivitaTilanne()
        } else if (noppa1 === 1 || noppa2 === 1) {
            tuplatPerakkain = 0;
            kierrospisteet = 0;
            lopetavuorofunktio();
        } else if (noppa1 === noppa2) {
            tuplatPerakkain ++;
                if (tuplatPerakkain === 3) {
                    tuplatPerakkain = 0;
                    kierrospisteet = 0;
                    lopetavuorofunktio();
                } else {
                    kierrospisteet += (noppa1 + noppa2) * 2;
                }

            paivitaTilanne();
        } else {
            kierrospisteet += noppa1 + noppa2;
            tuplatPerakkain = 0;
            paivitaTilanne();
        }
    }
}

function lopetavuorofunktio() {
    tuplatPerakkain = 0;
    pisteet[vuoro] += kierrospisteet;
    kierrospisteet = 0;
    if (pisteet[vuoro] >= 100){
        alert(pelaajat[vuoro] + " voitti pelin!");
        return;
    }
    vuoro++;
    if (vuoro >= pelaajat.length) {
        vuoro = 0;
    }
    paivitaTilanne();
}

function paivitaTilanne() {
    vuoroteksti.innerHTML = "Vuorossa: " + pelaajat[vuoro];
    kierrosteksti.innerHTML = "Kierrospisteet: " + kierrospisteet;

    pistetilanne.innerHTML = "";
    for (let i = 0; i < pelaajat.length; i++) {
        pistetilanne.innerHTML += "<li>" + pelaajat[i] + ": " + pisteet[i] + " pistettä</li>";
    }
}
