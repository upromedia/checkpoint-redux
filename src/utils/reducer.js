import ACTION_TYPES from "./actionTypes"

const initState = {
    tasks: []
}

const reducer = (state = initState, action) => {
    switch(action.type){
        case ACTION_TYPES.ADD_TASK: 
            return {
                tasks: [
                    ...state.tasks,
                    action.payload
                ]
            }
        case ACTION_TYPES.DELETE_TASK: 
            return {
                tasks: state.tasks.filter(t => t.id != action.payload)
            }
        case ACTION_TYPES.UPDATE_STATUS: 
            return {
                tasks: state.tasks.map( t => t.id == action.payload ? {...t , isDone: !t.isDone} : t)
            }
        default:
            state
    }
}

export default reducer