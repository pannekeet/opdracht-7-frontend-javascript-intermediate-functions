// Je gaat functies schrijven die we kunnen hergebruiken om sommige emailadressen te checken. Nu zul je gaan merken hoe handig functies kunnen zijn!
// Je zult hier methoden van het String Object voor nodig hebben, dus pak de paragraaf op EdHub over het String Object er even bij.


/* Opdracht  1 */
// Schrijf een functie genaamd getEmailDomain, die een emailadres verwacht en de domeinnaam teruggeeft. Een domeinnaam is hetgeen dat na het @ in het adres staat
// ---- Verwachte uitkomsten:
// getEmailDomain("n.eeken@novi-education.nl") geeft novi-education.nl
// getEmailDomain("t.mellink@novi.nl") geeft novi.nl
// getEmailDomain("a.wiersma@outlook.com") geeft outlook.com

console.log(`Opdracht 1`);

function getEmailDomain(emailaddress) {
    const indexOfAtSign = emailaddress.indexOf('@');
    return emailaddress.substring(indexOfAtSign + 1);
}

const domain_001 = getEmailDomain(`n.eeken@novi-education.nl`);
const domain_002 = getEmailDomain(`t.mellink@novi.nl`)
const domain_003 = getEmailDomain(`a.wiersma@outlook.com`)

console.log(domain_001, domain_002, domain_003);


/* Opdracht  2 */
// Schrijf een functie genaamd typeOfEmail, die een emailadres verwacht. De functie checkt of het emailadres een novi domein heeft (medewerker), een novi-education domein (student), of extern domein (zoals gmail of outlook)
// ---- Verwachte uitkomsten:
// typeOfEmail("n.eeken@novi-education.nl") geeft "Student"
// typeOfEmail("t.mellink@novi.nl") geeft geeft "Medewerker"
// typeOfEmail("novi.nlaapjesk@outlook.com") geeft geeft "Extern" <-- deze moet het ook doen!
// typeOfEmail("a.wiersma@outlook.com") geeft "Extern"

console.log(` `);
console.log(`Opdracht 2`);

function typeOfEmail(emailaddress) {
    if (getEmailDomain(emailaddress) === `novi-education.nl`) {
        return `Student`;
    } else if (getEmailDomain(emailaddress) === `novi.nl`) {
        return `Medewerker`;
    } else {
        return `Extern`;
    }
}

const type_001 = typeOfEmail(`n.eeken@novi-education.nl`);
const type_002 = typeOfEmail(`t.mellink@novi.nl`);
const type_003 = typeOfEmail(`novi.nlaapjesk@outlook.com`);
const type_004 = typeOfEmail(`a.wiersma@outlook.com`);

console.log(type_001, type_002, type_003, type_004);


/* Opdracht  3 */
// Schrijf een functie genaamd checkEmailValidity, die een emailadres verwacht en checkt of het emailadres valide is. De functie returned true of false, afhankelijk van de uitkomst.
// Een emailadres is valide wanneer:
// * Er een @ in voorkomt
// * Er géén , in voorkomt
// * Er géén . in voorkomt als allerlaatste karakter (dus hotmail.com is valide, net als outlook.nl, maar outlooknl. niet)
// ---- Verwachte uitkomsten:
// checkEmailValidity("n.eeken@novi.nl") geeft true - want @ en punt op de juiste plek
// checkEmailValidity("tessmellink@novi.nl") geeft true - want @ en punt op de juiste plek
// checkEmailValidity("n.eekenanovi.nl") geeft false - want geen @
// checkEmailValidity("n.eeken@novinl.") geeft false - want de punt mag niet als laatst
// checkEmailValidity("tessmellink@novi,nl") geeft false - want er staat een komma in

console.log(` `);
console.log(`Opdracht 3`);

function checkEmailValidity(emailaddress) {
    const containsAtSign = emailaddress.includes(`@`);
    const containsComma = emailaddress.includes(`,`);
    const indexOfLastDot = emailaddress.lastIndexOf(`.`);
    const containsNoDotEnd = indexOfLastDot !== emailaddress.length - 1;

    if (containsAtSign && !containsComma && containsNoDotEnd) {
        return true;
    } else {
        return false;
    }
}

const check_001 = checkEmailValidity("n.eeken@novi.nl");
const check_002 = checkEmailValidity("tessmellink@novi.nl");
const check_003 = checkEmailValidity("n.eekenanovi.nl");
const check_004 = checkEmailValidity("n.eeken@novinl.");
const check_005 = checkEmailValidity("tessmellink@novi,nl");

console.log(check_001, check_002, check_003, check_004, check_005);