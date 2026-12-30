interface Task {
    id: number;
    title: string;
    completed: boolean;
}

let tasks: Task[] = [
    {
        id: 1,
        title: "Learn HTML",
        completed: true
    },
    {
        id: 2,
        title: "Learn CSS",
        completed: false
    },
    {
        id: 3,
        title: "Learn TypeScript",
        completed: false
    }
];

function displayTasks(tasks: Task[]): void {
    for (let task of tasks) {
        console.log(task.title, task.completed);
    }
}

displayTasks(tasks);