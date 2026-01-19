

export interface ScrambleWordsState {
    words: string[],
    currentWord: string,
    scrambleWord: string,
    guess: string,
    points: number,
    errorCounter: number,
    maxAllowErrors: number,
    skipCounter: number,
    maxSkips: number,
    isGameOver: boolean,
    //Para saber cuantos palabras se tendran
    totalWords: number
}

export type ScrambleWordsAction = 
| {type: 'SET_GUESS', payload: string}
| {type: 'CHECK_ANSWER'}
| {type: 'SKIP_WORD'}
| {type: 'PLAY_AGAIN', payload: ScrambleWordsState }


const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};


export const getInitialState = ():ScrambleWordsState => {
    

    //Mezclador de palabras
    const shuffleWords = shuffleArray([...GAME_WORDS]);

    //Definimos cada parte que debe tener nuestras properties
    return {
        words: shuffleWords,
        currentWord: shuffleWords[0] ,
        scrambleWord: scrambleWord(shuffleWords[0]),
        guess: '',
        points: 0,
        errorCounter: 0,
        maxAllowErrors: 3,
        skipCounter: 0,
        maxSkips: 3,
        isGameOver: false,
        totalWords: shuffleWords.length
    }
}


//creamos la funcion reducer
export const scrambleWordsReducer = (state: ScrambleWordsState, action: ScrambleWordsAction):ScrambleWordsState => {
    
    switch(action.type){

        case 'SET_GUESS':
            return {
                //Siempre queremos hacer un spread del estado actual
                ...state,
                guess: action.payload.trim().toUpperCase()

            }
        
        case 'CHECK_ANSWER': 
            //Hacemos la verificacion
            if(state.currentWord === state.guess){
                const newWords = state.words.slice(1)
                
                return{
                    ...state,
                    words: newWords,
                    points: state.points + 1,
                    guess: '',
                    currentWord: newWords[0],
                    scrambleWord: scrambleWord(newWords[0])
                } 
            }

            //En caso de que salga mal 
            return{
                ...state,
                guess: state.guess = '',
                errorCounter: state.errorCounter + 1,
                //Verificamos si se acabo el juego
                isGameOver: state.errorCounter + 1 >= state.maxAllowErrors,

            }


        case 'SKIP_WORD':
            //Siempre nos devolvera un state
            if(state.skipCounter >= state.maxSkips )return state;

            const skip = state.words.slice(1);
            return {
                ...state,
                skipCounter: state.skipCounter + 1,
                words: skip,
                currentWord: skip[0],
                scrambleWord: scrambleWord(skip[0]),
                guess: ''
            }
        
        case 'PLAY_AGAIN':
            //Mandamos el action.payloas del action que contiene un reset 
            return action.payload;



        default:
            return state;
    }
}