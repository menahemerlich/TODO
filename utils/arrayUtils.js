
export function findById(list, id){
    for (const task of list) {
        if (task.id === id){
            return task
        }
    }
}

export function findByTitle(list, title){
    for (const task of list) {
        if (task.title === title){
            return task
        }
    }
}



export function removeById(list, id){
    const indexForRemov = list.findIndex((task)=> task.id == id)
    if (indexForRemov >= 0){
        list.splice(indexForRemov, 1)
    }else{throw new Error("id not found.")}
    
}

