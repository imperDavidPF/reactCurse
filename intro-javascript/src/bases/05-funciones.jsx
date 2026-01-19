const saludar = function(nombre)
{
  return  `Hola, ${nombre}`
}
//Funcion flecha
const saludar2 = nombre => {
  return  `Hola, ${nombre}`
}
//Es una funcion flecha cuando solo se tiene un return
const saludar3 = nombre => `Hola, ${nombre}`;


const getUser = () => (
  {
    uid: 'SJN32',
    username: 'king344km'
  }
);

const user = getUser();


const getUsuarioActivo = (nombre) => (
  {
    uid: 'DDNKE3',
    username: nombre
  }
)
const usuarioActivo = getUsuarioActivo('Fernando');
console.log(usuarioActivo);