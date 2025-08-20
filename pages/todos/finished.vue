<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">已完成事項</h1>
    <div>
      <ToDoItem
        v-for="todo in store.finishedTodos"
        :key="todo.id"
        :id="todo.id"
        :label="todo.label"
        :done="todo.done"
      />
    </div>
    <NuxtLink to="/todos" class="text-blue-500 hover:underline mt-4 inline-block">返回所有待辦事項</NuxtLink>
  </div>
</template>

<script setup>
import { useTodoStore } from '~/stores/todoStore'
import ToDoItem from '~/components/ToDoItem.vue'

const store = useTodoStore()
</script>
