import ACTION_TYPES from "./actionTypes";

export function addTask(task){
    return {
        type: ACTION_TYPES.ADD_TASK,
        payload: task
    }
}

export function deleteTask(id){
    return {
        type: ACTION_TYPES.DELETE_TASK,
        payload: id
    }
}

export function updateStatus(id){
    return {
        type: ACTION_TYPES.UPDATE_STATUS,
        payload: id
    }
}