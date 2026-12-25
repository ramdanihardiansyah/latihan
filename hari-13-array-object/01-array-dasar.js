const hobi = ['membaca', 'menulis', 'berenang', 'bersepeda', 'coding'];

console.log(hobi);

hobi.push('memasak', 'menyanyi');
console.log(hobi);

hobi.shift();
console.log(hobi);

const includesBerenang = hobi.includes('berenang');
const slicedHobi = hobi.slice(1, 4);

console.log(slicedHobi);

const kalimatAwal = 'belajar, javascript, itu, menyenangkan';
const kalimatArray = kalimatAwal.split(', ');
console.log(kalimatArray);

const joinedKalimat = kalimatArray.join(' ');
console.log(joinedKalimat);

