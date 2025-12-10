import {tasks} from "../data/tasks.js";
import { craetTask } from "../models/Task.js";
import { findById, removeById } from "../utils/arrayUtils.js";

export function getAll() {
    return tasks
}

export function addTask(title, details, status) {
    const task = craetTask(title, details, status)
    tasks.push(task)
}

export function removeTask(id) {
    removeById(tasks, id) 
}

export function updateTaskById(id, title, details, status){
    const indexForUpdate = tasks.findIndex((task)=> task.id == id)
    if (indexForUpdate >= 0){
        if (typeof title === "string" && typeof details === "string" && (status === 'new' || status === 'in progress' || status === 'finished')) {   
            tasks[indexForUpdate].title = title 
            tasks[indexForUpdate].details = details 
            tasks[indexForUpdate].status = status 
        }else{throw new Error("type error");}
    }else{throw new Error("id not found.")}
}



