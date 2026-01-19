console.log("Hola mundo")

//variables y constantes

const nombre = 'Fernando';
const apellido = 'Herrera';

let valorDado = 5;
valorDado = 3;
console.log(nombre, apellido, valorDado);


if(true){

  //El scope de esta variable vive entre estos parentesis
  let valorDado = 6;
  const nombre = 'Peter'
  console.log(nombre)
}

//En esta ocasion el scope se termina y ahora lee el valor de la variable que esta fuera de los parentesis
console.log(valorDado);
console.log(nombre)