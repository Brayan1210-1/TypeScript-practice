//import
import { heroes, type Hero} from "./data/heroes.data"

const getUserHeroById = (id: number):Hero => {

    const hero = heroes.find( (hero) => {
        return hero.id === id;
    });

    if (!hero){
        throw new Error(`No existe un heroe con el id ${id}`)
    }

    return hero;
} 

console.log(getUserHeroById(3));