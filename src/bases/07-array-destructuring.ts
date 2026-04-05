
const characterNames = ['Goku', 'Vegeta', 'Trunks'];

const [ , , character3 ] = characterNames;

//console.log({character3});

const returnArrays = () => {
 
   return ['ABC', 123] as const;

};

const [letters, num] = returnArrays();

console.log(letters + 10 , num + 11111);