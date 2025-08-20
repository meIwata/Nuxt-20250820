<template>
  <div class="p-2 border-b">
    <div v-if="!isEditing" class="flex items-center">
      <input
        :id="id"
        type="checkbox"
        :checked="done"
        @change="onStatusChange"
        class="mr-2"
      />
      <label :for="id" :class="{ 'line-through': done }" class="flex-grow">{{ label }}</label>
      <button @click="toggleEdit" ref="editButton" class="bg-yellow-500 text-white p-1 rounded mr-2">編輯</button>
      <button @click="onDelete" class="bg-red-500 text-white p-1 rounded">刪除</button>
    </div>
    <ToDoItemEditForm
      v-else
      :todo-id="id"
      :current-label="label"
      @edit-finished="onEditFinished"
      @edit-cancelled="onEditCancelled"
    />
  </div>
</template>

<script>
import { useTodoStore } from '~/stores/todoStore'
import ToDoItemEditForm from './ToDoItemEditForm.vue'

export default {
  components: {
    ToDoItemEditForm,
  },
  props: {
    label: {
      type: String,
      required: true,
    },
    done: {
      type: Boolean,
      required: true,
    },
    id: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      isEditing: false,
    }
  },
  methods: {
    onStatusChange(event) {
      const store = useTodoStore()
      store.updateTodoStatus(this.id, event.target.checked)
    },
    onDelete() {
      const store = useTodoStore()
      store.deleteTodoItem(this.id)
    },
    toggleEdit() {
      this.isEditing = !this.isEditing
    },
    onEditFinished() {
      this.isEditing = false
      this.$nextTick(() => {
        this.$refs.editButton.focus()
      })
    },
    onEditCancelled() {
      this.isEditing = false
      this.$nextTick(() => {
        this.$refs.editButton.focus()
      })
    },
  },
}
</script>
