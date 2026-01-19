// ====== DATI DI PARTENZA ======

const marco = {
  name: "Marco",
  lastName: "Rossi",
  isAmbassador: true,
}

const paul = {
  name: "Paul",
  lastName: "Flynn",
  isAmbassador: false,
}

const amy = {
  name: "Amy",
  lastName: "Reed",
  isAmbassador: false,
}

const prices = [34, 5, 2]
const shippingCost = 50
let utenteCheEffettuaLAcquisto = amy // cambia per testare

// ====== 1. CREO ARRAY UTENTI ======

const users = []
users.push(marco)
users.push(paul)
users.push(amy)

// ====== 2. STAMPO SE SONO AMBASSADOR ======

const ambassadors = []

for (let i = 0; i < users.length; i++) {
  const user = users[i]

  if (user.isAmbassador) {
    console.log(`${user.name} ${user.lastName} e' un ambassador`)
    ambassadors.push(user)
  } else {
    console.log(`${user.name} ${user.lastName} non e' un ambassador`)
  }
}

// ====== 3. CALCOLO TOTALE CARRELLO ======

// somma dei prezzi
let total = 0
for (let i = 0; i < prices.length; i++) {
  total += prices[i]
}

// sconto ambassador (30% PRIMA della spedizione)
if (utenteCheEffettuaLAcquisto.isAmbassador) {
  total = total * 0.7
}

// spedizione gratuita sopra 100
if (total <= 100) {
  total += shippingCost
}

console.log("Totale carrello:", total)
