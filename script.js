
let einkaeufe = JSON.parse(localStorage.getItem("einkaeufe")) || [];

let form = document.getElementById("einkaufsForm");
let artikel = document.getElementById("artikel");
let menge = document.getElementById("menge");
let datum = document.getElementById("datum");
let wichtigkeit = document.getElementById("wichtigkeit");
let editId = document.getElementById("editId");

let liste = document.getElementById("einkaufsListe");
let counter = document.getElementById("counter");
let emptyMessage = document.getElementById("emptyMessage");
let submitBtn = document.getElementById("submitBtn");
let cancelBtn = document.getElementById("cancelBtn");


function speichern() {
    localStorage.setItem("einkaeufe", JSON.stringify(einkaeufe));
}


function anzeigen() {

    liste.innerHTML = "";

    for (let i = 0; i < einkaeufe.length; i++) {

        let tr = document.createElement("tr");
        if (einkaeufe[i].erledigt == true) {
            tr.classList.add("completed");
        }

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = einkaeufe[i].erledigt;

        check.onclick = function() {
            erledigen(i);
        };

        let checkZelle = document.createElement("td");
        checkZelle.appendChild(check);

        let artikelZelle = document.createElement("td");
        artikelZelle.textContent = einkaeufe[i].artikel;

        let mengeZelle = document.createElement("td");
        mengeZelle.textContent = einkaeufe[i].menge;

        let datumZelle = document.createElement("td");
        datumZelle.textContent = einkaeufe[i].datum;

        let wichtigkeitZelle = document.createElement("td");
        let badge = document.createElement("span");

        badge.textContent = einkaeufe[i].wichtigkeit;
        badge.classList.add("priority");
        badge.classList.add(einkaeufe[i].wichtigkeit);

        wichtigkeitZelle.appendChild(badge);

        let bearbeitenButton = document.createElement("button");
        bearbeitenButton.textContent = "Bearbeiten";
        bearbeitenButton.classList.add("edit-btn");

        bearbeitenButton.onclick = function() {
            bearbeiten(i);
        };

        let loeschenButton = document.createElement("button");
        loeschenButton.textContent = "Löschen";
        loeschenButton.classList.add("delete-btn");

        loeschenButton.onclick = function() {
            loeschen(i);
        };

        let aktionenZelle = document.createElement("td");

        aktionenZelle.appendChild(bearbeitenButton);
        aktionenZelle.appendChild(loeschenButton);

        // Alle Zellen in die Tabellenzeile setzen
        tr.appendChild(checkZelle);
        tr.appendChild(artikelZelle);
        tr.appendChild(mengeZelle);
        tr.appendChild(datumZelle);
        tr.appendChild(wichtigkeitZelle);
        tr.appendChild(aktionenZelle);

        liste.appendChild(tr);
    }

    let offeneArtikel = 0;

    for (let i = 0; i < einkaeufe.length; i++) {
        if (einkaeufe[i].erledigt == false) {
            offeneArtikel++;
        }
    }

    counter.textContent = offeneArtikel + " offen / " + einkaeufe.length + " gesamt";

    if (einkaeufe.length == 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}


form.onsubmit = function(event) {

    event.preventDefault();

    let neuerArtikel = {
        artikel: artikel.value,
        menge: menge.value,
        datum: datum.value,
        wichtigkeit: wichtigkeit.value
    };

    if (editId.value != "") {

        for (let i = 0; i < einkaeufe.length; i++) {

            if (einkaeufe[i].id == editId.value) {

                einkaeufe[i].artikel = neuerArtikel.artikel;
                einkaeufe[i].menge = neuerArtikel.menge;
                einkaeufe[i].datum = neuerArtikel.datum;
                einkaeufe[i].wichtigkeit = neuerArtikel.wichtigkeit;
            }
        }

    } else {

        let neuerEintrag = {
            id: Date.now().toString(),
            artikel: neuerArtikel.artikel,
            menge: neuerArtikel.menge,
            datum: neuerArtikel.datum,
            wichtigkeit: neuerArtikel.wichtigkeit,
            erledigt: false
        };

        einkaeufe.push(neuerEintrag);
    }

    speichern();
    anzeigen();

    form.reset();
    resetForm();
};


function bearbeiten(index) {

    artikel.value = einkaeufe[index].artikel;
    menge.value = einkaeufe[index].menge;
    datum.value = einkaeufe[index].datum;
    wichtigkeit.value = einkaeufe[index].wichtigkeit;

    editId.value = einkaeufe[index].id;

    submitBtn.textContent = "Änderungen speichern";
    cancelBtn.classList.remove("hidden");
}


function loeschen(index) {

    let sicher = confirm("Möchtest du diesen Artikel wirklich löschen?");

    if (sicher == true) {

        einkaeufe.splice(index, 1);

        speichern();
        anzeigen();

        if (editId.value != "" && einkaeufe[index] == undefined) {
            form.reset();
            resetForm();
        }
    }
}


function erledigen(index) {

    if (einkaeufe[index].erledigt == true) {
        einkaeufe[index].erledigt = false;
    } else {
        einkaeufe[index].erledigt = true;
    }

    speichern();
    anzeigen();
}


function resetForm() {

    editId.value = "";

    submitBtn.textContent = "+ Hinzufügen";
    cancelBtn.classList.add("hidden");
}


cancelBtn.onclick = function() {

    form.reset();
    resetForm();
};


anzeigen();
