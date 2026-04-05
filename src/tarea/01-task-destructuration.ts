


const useState = (name:string ) => {
    return [
     name,
     (newName: string) => {
        console.log(newName);
     },
    ] as const;
};

const [name, setName] = useState('goku');

console.log(name);
setName('vegeta');
