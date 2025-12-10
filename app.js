import input from 'analiza-sync';
import { addTask, updateTaskById, getAll, removeTask } from "./services/taskService.js";
import { findByTitle } from './utils/arrayUtils.js';


const menu = `==menu==\n1. add task\n2. get all tasks\n3. update task\n4. remove task\n5. exit`
const getAllMenu = `==options==\n1. Sorted\n2. Sorted by date from oldest to newest\n3. Sorted by status\n4. find by title`
let flag = true
let id = null
let title = null
let details = null
let status = null
let choice = null
while (flag) {
    console.log(menu);
    choice = input('your choice: ')
    switch (choice) {
        case '1':
            title = input('title: ')
            details = input('details: ')
            status = input('status: ')
            addTask(title, details, status)
            break;
        case '2':
            let tasks = getAll()
            console.log(getAllMenu);
            choice = input('your choice: ')
            switch (choice) {
                case '1':
                    tasks.sort((a,b)=>{
                        return a.date - b.date})
                    console.log(tasks);
                    
                    break;
                case '2':
                    tasks.sort((a,b)=>{
                        return a.date + b.date})
                    console.log(tasks);
                    break;
                case '3':
                    tasks.sort((a,b)=>{
                        return a.status - b.status})
                    console.log(tasks);
                    break;
                case '4':
                    title = input('title: ')
                    console.log(findByTitle(tasks, title));
                    break;
            
                default:
                    break;
            }
            
            break;
        case '3':
            id = input('id: ')
            title = input('title: ')
            details = input('details: ')
            status = input('status: ')
            updateTaskById(id, title, details, status)
            break;
        case '4':
            id = input('id: ')
            removeTask(id)
            break;
        case '5':
            flag = false
            break;
    
        default:
            break;
    }

    
}
