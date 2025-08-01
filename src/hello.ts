
type Task = {
    id: number,
    title: String,
    isDo : boolean
}


interface IToDoList {
   addTask: (title: String) => Task;
   showTasks: () => Task[];
   filter: (fn: (task : Task) => boolean) => Task[];
   deleteTask: (id: number )=> void;
   changeStatus: (id: number , isDo: boolean )=> void;
   search: (text: String) => Task[];
}


class ToDoList implements IToDoList {
    private tasks : Task[] = []
    private nextId : number = 1


    addTask (title : String) : Task {
        const newTask : Task = {
            id : this.nextId++,
            title,
            isDo : false
        }
        this.tasks.push(newTask)
        return(newTask)
    }

    showTasks() : Task[] {
        return this.tasks
    }

    filter(fn:(task : Task) => boolean) : Task[] {
        return this.tasks.filter(fn)
    }

  deleteTask(id: number): void {
  this.tasks = this.tasks.filter(item => item.id !== id);
  }



    changeStatus(id: number, isDo: boolean) : void {
        const statusItem = this.tasks.find(function(item){
          return  item.id === id
        })
        if(statusItem){
            statusItem.isDo = isDo
        }
    }

    search(text: String): Task[] {
    return this.tasks.filter(function(item){
         item.title.toLowerCase().includes(text.toLowerCase())
    })
       
}
}

const newList = new ToDoList();

newList.addTask("read book");
newList.addTask("work out");

console.log(newList.filter(task => !task.isDo));

console.log(newList.showTasks());

newList.deleteTask(1);
console.log(newList.showTasks());


newList.changeStatus(2,true)

console.log(newList.showTasks());






