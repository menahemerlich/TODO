import { nanoid } from 'nanoid'

export function craetTask(title, details, status){
    const task = {}
    if (typeof title === "string" && typeof details === "string" && (status === 'new' || status === 'in progress' || status === 'finished')) {   
        task.id = nanoid(5)
        task.title = title
        task.details = details
        task.status = status
        task.date = new Date()
        return task
    }else{
        throw new Error("tyoe error!"); 
    }
}

