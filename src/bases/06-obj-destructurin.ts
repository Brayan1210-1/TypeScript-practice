
const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman',
};


//const name = person.name // no es lo mejor

//destructurar
const { name: IronmanName } = person;

console.log({IronmanName});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
};

const useContext = (hero:Hero ) => {

    const {age, key, name, rank} = hero;
 

    return{
        keyName: key,
        user: {
          name,
          age,
        },
        rank: rank
    };
};

const { rank, keyName, user:{name}} = useContext(person);

const {}= useContext(person);

console.log();

