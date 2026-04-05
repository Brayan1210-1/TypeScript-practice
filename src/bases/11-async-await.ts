import type { Gif, GiphyReponse } from "./data/giphy.response";

const API_KEY = 'ZMzCFxIWbK4ENEOmu5cPUxz4k55MaSbX';

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);

//SRP
const createImageInsideDOM = (url:string) =>{
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}

//async-await
//async: función asíncrona y que devuelve una promesa

const getRandomGifUrl = async () => {

  const response = await fetch(
      `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
    );

    const {data}: GiphyReponse = await response.json();
  
    return data.images.original.url;

}

getRandomGifUrl().then((url) => createImageInsideDOM(url));