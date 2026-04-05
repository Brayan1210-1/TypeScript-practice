// interface

interface Person {
    firstName: string;
    lastName: string;
    age: number;

    address?: { //This mode is'nt recomendable because is very hard keep in long term
        postalCode: string,
        city: string;
    }
}


interface Person {
    firstName: string;
    lastName: string;
    age: number;

    address?: address //this mode is best because he reading is more easy 
}

//
interface address {
    postalCode: string,
    city: string;
}






const human: Person  = {
    firstName: "",
    lastName: "",
    age: 0
};



const person: Person = {
    firstName: 'hola',
    lastName: 'hola',
    age: 111,
    address: {
        postalCode: 'hola',
        city: 'sapa'
    }
};

//const hola = structuredClone(person);

//person.firstName = 'juan';

/** 
person = {
    firstName: 'sa',
    lastName: 'hi'

};
**/