const apiUrl = '/api/v1';

const userRoles = {
    ADMIN: 0,
    USER: 1,
    DIREKTOR: 2,
    SEKRETAR: 3,
    PEDAGOG: 4,
    PROFESOR: 5,
    UCENIK: 6,
    RODITELJ: 7
};

const studentConduct = {
    NEZADOVOLJAVAJUCE: 1,
    ZADOVOLJAVAJUCE: 2,
    DOBRO: 3,
    VRLO_DOBRO: 4,
    PRIMJERNO: 5
};

const studentGrade = {
    NEDOVOLJAN: 1,
    DOVOLJAN: 2,
    DOBAR: 3,
    VRLO_DOBAR: 4,
    ODLICAN: 5
};

const schoolPropertyType = {
    PRIVATNA: 1,
    DRZAVNA: 2
};

const schoolType = {
    GIMNAZIJA: 1,
    TEHNICKA: 2,
    MEDRESA: 3,
    OSNOVNA: 4,
    MJESOVITA: 5,
    TRGOVACKA: 6,
    ZANATSKA: 7,
    MEDICINSKA: 8,
    ELEKTROTEHNICKA: 9,
    MUZICKA: 10
};

const schoolSubdivision = {
    GIMNAZIJA_SMJER_INFORMATICKI: 1,
    ELEKTROTEHNICKA_SMJER_AUTOMATIKA: 2,
    ELEKTROTEHNICKA_SMJER_RACUNARSTVO_INFORMATIKA: 3,
    GIMNAZIJA_SMJER_MATEMATIKA_INFORMATIKA: 4,
    EKONOMSKA_SMJER_EKONOMSKI_TEHNICAR: 5,
    TRGOVACKA_SMJER_HOTELSKO_TURISTICKI_TEHNICAR: 6,
    ZANATSKA_SMJER_AUTOMEHANICAR: 7,
    TEHNICKA_SMJER_TEHNICAR_DRUMSKOG_SAOBRACAJA: 8,
    ELEKTROTEHNICKA_SMJER_ELEKTROMEHANICAR: 9,
    TEHNICKA_SMJER_ARHITEKTONSKI_TEHNICAR: 10,
    MEDICINSKA_SMJER_OPCI: 11,
    EKONOMSKA_SMJER_BANKAR: 12
};

const schoolSubject = {
    MATEMATIKA: 1,
    GEOGRAFIJA: 2,
    HISTORIJA: 3,
    BIOLOGIJA: 4,
    ENGLESKI: 5,
    BOSANSKI: 6,
    LIKOVNA_UMJETNOST: 7,
    FIZICKA_AKTIVNOST: 8,
    MUZICKO: 9,
    INFORMATIKA: 10,
    HEMIJA: 11,
    FIZIKA: 12
};

const testCategory = {
    KONTROLNI_TEST: 1,
    USMENI_TEST: 2,
    PISMENA_ZADACA: 3,
    PROJEKTNI_RAD: 4
};

module.exports = {
    apiUrl,
    userRoles,
    studentConduct,
    studentGrade,
    schoolPropertyType,
    schoolType,
    schoolSubdivision,
    schoolSubject,
    testCategory
};