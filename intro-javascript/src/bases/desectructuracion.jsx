//Desestructuracion de objetos
//Asignacion desestructurante

const persona = {
  nombre : 'Tony',
  edad: 45,
  clave: 'Ironman',
  ranfo: 'Solado'
}

//const {nombre, edad, clave} = persona;


const retornaPersona = ({nombre, edad, clave, rango='Capitan'}) => {

  return {
    nombreClave: clave,
    anios: edad,
    latlng: {
      lat: 23.443,
      lng: -34.43
    }
  }
}

//Desetructuracion
// De esta manera podemos extraer objetos anidados
const {nombreClave, anios, latlng:{lat, lng}} = retornaPersona(persona);
console.log(lat, lng);