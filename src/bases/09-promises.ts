
//call back porque se pasa un método como arg

const myPromise = new Promise<number>((resolve, reject) => {

      setTimeout(() => {
        //quiero mi plata
       // resolve(100);
       reject('Me golearon la plata');
      }, 2000);

});

//Then cuando se cumple, reject para rechazarla 
//Finally siempre se ejecuta aunque se resuelva o rechace
myPromise
.then((myMoney) => {
    console.log(`tengo mi plata ${myMoney}`)
}).catch( (reason) => {
    console.warn(reason);
})
 .finally(() => {
    console.log("que tristeza ole")
 })