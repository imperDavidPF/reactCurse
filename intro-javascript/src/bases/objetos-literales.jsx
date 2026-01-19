//Objetos literales

const persona = {
  nombre: 'Tony',
  apellido: 'Stark',
  edad: 45,
  //Podemos anidar objetos dentro de objetos
  //Agregar funciones etc
  direccion: {
    ciudad: 'New York',
    zip: 3444333,
    lat: 34.433,
    lng: 34.4544
  }
}

//Cuando tenemos un objeto podemos añadirle
// Los valores de ese objeto, si este objeto 
//tiene el mismo nombre se da por implicito
console.log({
  persona
})

//Si queremos crear un clon de un objeto se indica que es mejor hacerlo
// de la siguiente manera, extrayendo el contenido de un objeto ya realizado
// con spread operator
const persona2 = {...persona}
console.log(persona2)

 