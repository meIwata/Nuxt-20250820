<template>
  <form @submit.prevent="onSubmit" class="mb-4">
    <label for="new-todo-input" class="block mb-2">新增待辦事項</label>
    <div class="flex">
      <input
        id="new-todo-input"
        v-model.lazy.trim="newTodoLabel"
        type="text"
        autocomplete="off"
        class="flex-grow p-2 border rounded-l"
      />
      <button type="submit" class="bg-blue-500 text-white p-2 rounded-r">新增</button>
    </div>
  </form>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore'

export default {
  data() {
    return {
      newTodoLabel: '',
    }
  },
  methods: {
    onSubmit() {
      if (this.newTodoLabel) {
        const store = useTodoStore()
        store.addTodoItem(this.newTodoLabel)
        this.newTodoLabel = ''
      }
    },
  },
}
</script>
