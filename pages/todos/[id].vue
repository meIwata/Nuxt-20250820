<template>
  <div>
    <div v-if="todo">
      <h1 class="text-2xl font-bold mb-4">待辦詳情</h1>
      <p><span class="font-bold">名稱:</span> {{ todo.label }}</p>
      <p><span class="font-bold">狀態:</span> {{ todo.done ? '已完成' : '未完成' }}</p>
      <p><span class="font-bold">建立時間:</span> {{ todo.createdAt }}</p>

      <div class="mt-4">
        <ToDoItemEditForm
          :todo-id="todo.id"
          :current-label="todo.label"
          @edit-finished="onEditFinished"
          @edit-cancelled="onEditCancelled"
        />
      </div>

      <button @click="onDelete" class="bg-red-500 text-white p-2 rounded mt-4">刪除</button>
    </div>
    <div v-else>
      <p>找不到該待辦事項。</p>
    </div>
    <NuxtLink to="/todos" class="text-blue-500 hover:underline mt-4 inline-block">返回所有待辦事項</NuxtLink>
  </div>
</template>

<script setup>
import { useTodoStore } from '~/stores/todoStore'
import { useRoute, useRouter } from 'vue-router'
import ToDoItemEditForm from '~/components/ToDoItemEditForm.vue'

const store = useTodoStore()
const route = useRoute()
const router = useRouter()

const todo = store.getTodoById(route.params.id)

const onDelete = () => {
  store.deleteTodoItem(route.params.id)
  router.push('/todos')
}

const onEditFinished = () => {
  // No need to do anything here as the store is already updated
  // and the form will be hidden by the component itself.
}

const onEditCancelled = () => {
  // No need to do anything here as the form will be hidden by the component itself.
}
</script>
