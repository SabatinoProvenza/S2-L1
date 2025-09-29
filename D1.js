/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/
/* 1 numeri*/ let numero = 2 /* questi sono i semplici numeri */
console.log("ESERCIZIO 1(NUMERI)", numero)

/* 2 stringhe */ let nome =
  "Alessio" /* queste possono essere frasi,parole o lettere che sono inserite in apici*/
console.log("ESERCIZIO 1(STRINGHE)", nome)

/* 3 booleani */
let sveglio = true
let addormentato = false
/* questi possono avere solo due stati, ovvero true, oppure false(vero o falso)*/
console.log("ESERCIZIO 1(BOOLEANI)", sveglio)
console.log("ESERCIZIO 1(BOOLEANI)", addormentato)

/* 4 undefined */
let regalo = undefined
/* questi sono dati ancora senza nessun valore*/
console.log("ESERCIZIO 1", regalo)

/* 5 null */
let soldi = null
/* questi sono dati in cui non ci vuoi mettere nulla di proposito */
console.log("ESERCIZIO 1", soldi)

/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let myName = "Sabatino"
console.log("ESERCIZIO 2", myName)

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

let somma = 12 + 20
console.log("ESERCIZIO 3", somma)

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

let x = 12
console.log("ESERCIZIO 4", x)

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/

myName = "Provenza"
console.log("ESERCIZIO 5", myName)

const myWrongSurname = "Pavarotti"
/* 
myWrongSurname = "Provenza";
console.log(myWrongSurname);
*/
// in questo caso darebbe errore

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

let sottrazione = x - 4
console.log("ESERCIZIO 6", sottrazione)

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/

let name1 = "john"
let name2 = "John"
let verify = name1 === name2
console.log("ESERCIZIO 7", verify)
// EXTRA
verify = name1.toLowerCase() === name2.toLowerCase()
console.log("EXTRA", verify)
