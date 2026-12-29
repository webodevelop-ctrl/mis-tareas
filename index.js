const tasks = [
  { id: 1, title: 'Comprar café', done: false },
  { id: 2, title: 'Llamar al dentista', done: true },
  { id: 3, title: 'Preparar la demo del viernes', done: false },
];

function formatTask({ id, title, done }) {
  return `${id}. ${done ? '[x]' : '[ ]'} ${title}`;
}

console.log('Mis tareas:');
const pendingTasks = tasks.filter((task) => !task.done);
const doneTasks = tasks.filter((task) => task.done);
for (const task of [...pendingTasks, ...doneTasks]) {
  console.log(formatTask(task));
}

console.log(`Tareas pendientes: ${pendingTasks.length}`);
