<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">所有待辦事項</h1>
    <p class="mb-4">{{ store.completedCount }} / {{ store.totalCount }} 已完成</p>
    <ToDoForm />
    <div>
      <ToDoItem
        v-for="todo in store.todoItems"
        :key="todo.id"
        :id="todo.id"
        :label="todo.label"
        :done="todo.done"
      />
    </div>
    <NuxtLink to="/todos/finished" class="text-blue-500 hover:underline mt-4 inline-block">查看已完成事項</NuxtLink>
  </div>
</template>

<script setup>
import { useTodoStore } from '~/stores/todoStore'
import ToDoForm from '~/components/ToDoForm.vue'
import ToDoItem from '~/components/ToDoItem.vue'

const store = useTodoStore()
</script>
