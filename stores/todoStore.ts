import { defineStore } from 'pinia'
import { nanoid } from 'nanoid'

export const useTodoStore = defineStore('todoStore', {
  state: () => ({
    todoItems: [
      { id: 'todo-' + nanoid(), label: 'Learn Vue.js', done: true, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Learn Nuxt.js', done: false, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Build a cool app', done: false, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Deploy the app', done: false, createdAt: new Date() },
    ],
  }),
  actions: {
    addTodoItem(label: string) {
      this.todoItems.push({
        id: 'todo-' + nanoid(),
        label,
        done: false,
        createdAt: new Date(),
      })
    },
    updateTodoStatus(id: string, done: boolean) {
      const todo = this.getTodoById(id)
      if (todo) {
        todo.done = done
      }
    },
    editTodoItem(id: string, newLabel: string) {
      const todo = this.getTodoById(id)
      if (todo) {
        todo.label = newLabel
      }
    },
    deleteTodoItem(id: string) {
      this.todoItems = this.todoItems.filter((item) => item.id !== id)
    },
  },
  getters: {
    completedCount: (state) => state.todoItems.filter((item) => item.done).length,
    totalCount: (state) => state.todoItems.length,
    finishedTodos: (state) => state.todoItems.filter((item) => item.done),
    getTodoById: (state) => (id: string) => state.todoItems.find((item) => item.id === id),
  },
})
