"use strict";
class ToDoList {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }
    addTask(title) {
        const newTask = {
            id: this.nextId++,
            title,
            isDo: false
        };
        this.tasks.push(newTask);
        return (newTask);
    }
    showTasks() {
        return this.tasks;
    }
    filter(fn) {
        return this.tasks.filter(fn);
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter(item => item.id !== id);
    }
    changeStatus(id, isDo) {
        const statusItem = this.tasks.find(function (item) {
            return item.id === id;
        });
        if (statusItem) {
            statusItem.isDo = isDo;
        }
    }
    search(text) {
        return this.tasks.filter(function (item) {
            item.title.toLowerCase().includes(text.toLowerCase());
        });
    }
}
const newList = new ToDoList();
newList.addTask("read book");
newList.addTask("work out");
console.log(newList.filter(task => !task.isDo));
console.log(newList.showTasks());
newList.deleteTask(1);
console.log(newList.showTasks());
newList.changeStatus(2, true);
console.log(newList.showTasks());
