import type { GiphyReponse } from "./data/giphy.response";

const API_KEY = 'ZMzCFxIWbK4ENEOmu5cPUxz4k55MaSbX';

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);

//SRP
const createImageInsideDOM = (url:string) =>{
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}


myRequest
.then( (response) => response.json())
.then(({ data }: GiphyReponse) => {
    
    const imageUrl = data.images.original.url;
    createImageInsideDOM(imageUrl);
    
})
.catch((err) => {
    console.error(err);
});
   
