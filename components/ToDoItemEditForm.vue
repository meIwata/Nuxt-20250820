<template>
  <form @submit.prevent="onSave" class="flex items-center">
    <input
      v-model.trim="newLabel"
      type="text"
      class="flex-grow p-2 border rounded-l"
    />
    <button type="submit" class="bg-green-500 text-white p-2">儲存</button>
    <button type="button" @click="onCancel" class="bg-gray-500 text-white p-2 rounded-r">取消</button>
  </form>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore'

export default {
  props: {
    todoId: {
      type: String,
      required: true,
    },
    currentLabel: {
      type: String,
      required: true,
    },
  },
  emits: ['edit-finished', 'edit-cancelled'],
  data() {
    return {
      newLabel: this.currentLabel,
    }
  },
  methods: {
    onSave() {
      if (this.newLabel) {
        const store = useTodoStore()
        store.editTodoItem(this.todoId, this.newLabel)
        this.$emit('edit-finished')
      }
    },
    onCancel() {
      this.$emit('edit-cancelled')
    },
  },
}
</script>
