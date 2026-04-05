
function hello(name: string):string {
    return `hola ${name}`;
}


const holaMundo = (name:string):string =>  {
  return `hola ${name}`;
}


const message = hello('hmm');

//console.log(message);

const message2 = holaMundo('sapo');

//console.log(message2);

interface User {
    uid: string;
    username: string;
}

function getUser(): User {
    return {
        uid: 'abc',
        username: 'hola',
    };
}


const getUser2 = () => {
    return {
        uid: 'ABC-123',
        username: 'El_Papi23',
    };
}

const user = getUser2();
console.log(user);

//function arrow 

const arrowF = (hi: string) => `hola ${hi}`;

const getUser3 = () => ({
    uid: 'ABC-123',
    username: 'El_papi23',
});