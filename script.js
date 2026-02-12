

const dollars = [100, 150, 200, 250, 300, 350];

const soms = dollars.map(function (dollar) {
    return dollar * 89
})
console.log(soms)

////////////////////////////////////////////////////////////////////////////

const grades = [5, 4, 3, 4, 5, 3, 4, 3, 4, 5, 5];
const euroGrades = grades.map(function (grade) {
    if (grade === 5) {
        return "A"
    } else if (grade === 4) {
        return "B"
    } else if (grade === 3) {
        return "C"
    }
})
console.log(euroGrades);

/////////////////////////////////////////

const phoneNumbers =  ["🇺🇸 4155552671", "🇺🇸 2125558392", "🇺🇸 3055551299", "🇩🇪 0301234567", "🇩🇪 0897654321", "🇩🇪 0409876543", "🇰🇬 312123456", "🇰🇬 551987654", "🇰🇬 770456789", "🇷🇺 4951234567"];
const internationalCode = phoneNumbers.map(function (number) {
    return number
        .replace("🇺🇸", "+1")
        .replace("🇩🇪", "+49")
        .replace("🇰🇬", "+996")
        .replace("🇷🇺", "+7")
})
console.log(internationalCode)

///////////////////////////////////////////////////////////////////////

const numbersPhone =  ["0700 123 456", "0770 234 567", "0550 345 678", "0551 456 789", "0555 567 890", "0705 678 901", "0707 789 012", "0755 890 123", "0500 901 234", "0505 012 345"];
const result = numbersPhone.filter(function (number) {
    if (number[2] === "5") {
        return true;
    }else {
        return false;
    }
})
console.log(result);

//////////////////////////////////////////////////////////////

const autoNumbers =  ["01 KG 123 ABC", "02 KG 456 DEF", "03 KG 789 GHI", "01 KG 321 JKL", "05 KG 654 MNO", "06 KG 987 PQR", "07 KG 111 STU", "01 KG 222 VWX", "09 KG 333 YZA", "01 KG 444 BCD"];
const bishkekNum = autoNumbers.filter(function (number) {
    if (number.startsWith("01")) {
        return true
    } else  {
        return false
    }
})
console.log(bishkekNum);

//////////////////////////////////////////////////

const points = [8, 10, 7, 10, 8, 9, 4, 10];
const total = points.reduce(function (sum, current) {
    return sum + current
});
console.log(total);

///////////////////////////////////////////////////

const visits = [1, 0, 1, 1, "online", "online", 1, 0];
const totalVisit = visits.reduce(function (visit, item) {
    if (item === 1 || item === "online") {
        return visit +1
    } else  {
        return visit
    }
})
console.log(totalVisit);


