
let einkaeufe = JSON.parse(localStorage.getItem("einkaeufe")) || [];

// HTML Elemente auswählen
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


// Einkaufsliste speichern
function speichern() {
    localStorage.setItem("einkaeufe", JSON.stringify(einkaeufe));
}


// Einkaufsliste anzeigen
function anzeigen() {

    liste.innerHTML = "";

    for (let i = 0; i < einkaeufe.length; i++) {

        let tr = document.createElement("tr");

        // Prüfen, ob Artikel erledigt ist
        if (einkaeufe[i].erledigt == true) {
            tr.classList.add("completed");
        }

        // Checkbox erstellen
        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = einkaeufe[i].erledigt;

        check.onclick = function() {
            erledigen(i);
        };

        let checkZelle = document.createElement("td");
        checkZelle.appendChild(check);

        // Artikel anzeigen
        let artikelZelle = document.createElement("td");
        artikelZelle.textContent = einkaeufe[i].artikel;

        // Menge anzeigen
        let mengeZelle = document.createElement("td");
        mengeZelle.textContent = einkaeufe[i].menge;

        // Datum anzeigen
        let datumZelle = document.createElement("td");
        datumZelle.textContent = einkaeufe[i].datum;

        // Wichtigkeit anzeigen
        let wichtigkeitZelle = document.createElement("td");
        let badge = document.createElement("span");

        badge.textContent = einkaeufe[i].wichtigkeit;
        badge.classList.add("priority");
        badge.classList.add(einkaeufe[i].wichtigkeit);

        wichtigkeitZelle.appendChild(badge);

        // Bearbeiten Button
        let bearbeitenButton = document.createElement("button");
        bearbeitenButton.textContent = "Bearbeiten";
        bearbeitenButton.classList.add("edit-btn");

        bearbeitenButton.onclick = function() {
            bearbeiten(i);
        };

        // Löschen Button
        let loeschenButton = document.createElement("button");
        loeschenButton.textContent = "Löschen";
        loeschenButton.classList.add("delete-btn");

        loeschenButton.onclick = function() {
            loeschen(i);
        };

        // Buttons in eine Zelle setzen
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

        // Zeile in die Tabelle einfügen
        liste.appendChild(tr);
    }

    // Anzahl der offenen Artikel zählen
    let offeneArtikel = 0;

    for (let i = 0; i < einkaeufe.length; i++) {
        if (einkaeufe[i].erledigt == false) {
            offeneArtikel++;
        }
    }

    counter.textContent = offeneArtikel + " offen / " + einkaeufe.length + " gesamt";

    // Nachricht anzeigen, wenn Liste leer ist
    if (einkaeufe.length == 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}


// Formular absenden
form.onsubmit = function(event) {

    event.preventDefault();

    let neuerArtikel = {
        artikel: artikel.value,
        menge: menge.value,
        datum: datum.value,
        wichtigkeit: wichtigkeit.value
    };

    // Prüfen, ob ein Artikel bearbeitet wird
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

        // Neuen Artikel hinzufügen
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


// Artikel bearbeiten
function bearbeiten(index) {

    artikel.value = einkaeufe[index].artikel;
    menge.value = einkaeufe[index].menge;
    datum.value = einkaeufe[index].datum;
    wichtigkeit.value = einkaeufe[index].wichtigkeit;

    editId.value = einkaeufe[index].id;

    submitBtn.textContent = "Änderungen speichern";
    cancelBtn.classList.remove("hidden");
}


// Artikel löschen
function loeschen(index) {

    let sicher = confirm("Möchtest du diesen Artikel wirklich löschen?");

    if (sicher == true) {

        einkaeufe.splice(index, 1);

        speichern();
        anzeigen();

        // Formular zurücksetzen, falls dieser Artikel bearbeitet wurde
        if (editId.value != "" && einkaeufe[index] == undefined) {
            form.reset();
            resetForm();
        }
    }
}


// Artikel als erledigt markieren
function erledigen(index) {

    if (einkaeufe[index].erledigt == true) {
        einkaeufe[index].erledigt = false;
    } else {
        einkaeufe[index].erledigt = true;
    }

    speichern();
    anzeigen();
}


// Formular zurücksetzen
function resetForm() {

    editId.value = "";

    submitBtn.textContent = "+ Hinzufügen";
    cancelBtn.classList.add("hidden");
}


// Bearbeitung abbrechen
cancelBtn.onclick = function() {

    form.reset();
    resetForm();
};


// Einkaufsliste beim Start anzeigen
anzeigen();
