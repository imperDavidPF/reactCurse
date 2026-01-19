import * as z from 'zod';


interface Todo {
  id: number;
  text: string;
  completed: boolean;
}


interface TaskState {
    todos: Todo[];
    length: number;
    pending: number;
    completed: number;
    
}

export type TaskAction = 
| {type: 'ADD_TODO', payload: string}
| {type: 'TOGGLE_TODO', payload: number}
| {type: 'DELETE_TODO', payload: number}

//Le decimos a Zod como luce nuestro objeto
const TodosSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});

const TaskStateSchema = z.object({
    todos: z.array(TodosSchema),
    length: z.number(),
    pending: z.number(),
    completed: z.number()
})

//Inicializamos nuestro useReducer, se hace al final
export const getTasksInitialState = ():TaskState => {

    const localStorageState = localStorage.getItem('tasks-state');

    //Si el localstorage no existe entonces que nos regrese nuestro stado como esta construido
    if(!localStorageState){
        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0
        }        
    }

    //Validar mediante Zod
    const result = TaskStateSchema.safeParse(JSON.parse(localStorageState))
    if(result.error){
        console.log(result.error);
        //Regresamos nuestros estado inicial para que la aplicacion no se rompa
        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0
        } 
    }

    //Pero si si, entonces que nos regrese lo que contiene el localStoarage y lo parseamos
    //Cuidado porque el objeto puede ser manipulado
    //return JSON.parse(localStorageState);
    return result.data;


}

// Es una funcion que nos retorna un objeto
//siempre tiene que regresar algo de tipo state
export const taskReducer = (state:TaskState, action:TaskAction):TaskState => {

    switch(action.type){
        case 'ADD_TODO': {

            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload,
                completed: false
            }
            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: state.todos.length + 1,
                pending: state.pending + 1
            }
        }

        case 'TOGGLE_TODO': {
            const updateTodos = state.todos.map( todo => {
                if(todo.id === action.payload) {
                    //Si coincide entonces lo marca como no completado
                    return {...todo, completed: !todo.completed };
                }
                // Si no, entonces me regresa el todo tal y como esta
                return todo;
            })

            return {
                ...state,
                todos: updateTodos,
                completed: updateTodos.filter(todo => todo.completed).length,
                pending: updateTodos.filter(todo => !todo.completed).length
            }
        }

        case 'DELETE_TODO':  {

            const currentTodos = state.todos.filter(todo => todo.id !== action.payload);

            
            return {
                ...state,
                todos: currentTodos,
                length: currentTodos.length,
                completed: currentTodos.filter(todo => todo.completed).length,
                pending: currentTodos.filter(todo => !todo.completed).length  
            }
        }   
        default: 
        return state;
    }


    
}