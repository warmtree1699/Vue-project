<script setup>
import { ref, computed, watch } from "vue";
import draggable from "vuedraggable";

const newTodo = ref("");
const todos = ref([]);
const currentTab = ref("all");
let todosId = 1;

watch(todos, (newTodos) => {
  console.log('todos 陣列:', newTodos);
}, { deep: true });

const filteredTodos = computed(() => {
  if (currentTab.value === "active") {
    return todos.value.filter((todo) => !todo.completed);
  } else if (currentTab.value === "completed") {
    return todos.value.filter((todo) => todo.completed);
  }
  return todos.value;
});

function addTodo() {
  if (newTodo.value.trim()) {
    todos.value.push({
      // id: Date.now(),
      id: todosId++,
      text: newTodo.value.trim(),
      completed: false,
    });
    newTodo.value = "";
  }
}

function removeTodo(id) {
  todos.value = todos.value.filter((todo) => todo.id !== id);
}

function toggleTodo(id) {
  const todo = todos.value.find((todo) => todo.id === id);
  if (todo) todo.completed = !todo.completed;
}
</script>

<template>
  <div class="container">
    <h1>Todo List</h1>

    <div class="input-group">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        placeholder="新增待辦事項..."
      />
      <button @click="addTodo">新增</button>
    </div>

    <div class="tabs">
      <button
        :class="{ active: currentTab === 'all' }"
        @click="currentTab = 'all'"
      >
        全部
      </button>
      <button
        :class="{ active: currentTab === 'active' }"
        @click="currentTab = 'active'"
      >
        進行中
      </button>
      <button
        :class="{ active: currentTab === 'completed' }"
        @click="currentTab = 'completed'"
      >
        已完成
      </button>
    </div>

    <draggable
      v-model="todos"
      item-key="id"
      tag="ul"
      class="todo-list"
      ghost-class="ghost"
      :disabled="currentTab !== 'all'"
    >
      <template #item="{ element: todo }">
        <li
          v-show="
            currentTab === 'all' ||
            (currentTab === 'active' && !todo.completed) ||
            (currentTab === 'completed' && todo.completed)
          "
          :class="{ completed: todo.completed }"
        >
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="toggleTodo(todo.id)"
          />
          <span>{{ todo.text }}</span>
          <button class="delete" @click="removeTodo(todo.id)">刪除</button>
        </li>
      </template>
    </draggable>

    <p v-if="todos.length === 0" class="empty">目前沒有待辦事項</p>
  </div>
</template>

<style scoped>
.container {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  font-family: sans-serif;
}

h1 {
  text-align: center;
  color: #333;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input[type="text"],
.input-group input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

button {
  padding: 10px 20px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.input-group button:hover {
  background: #3aa876;
}

.tabs {
  display: flex;
  gap: 5px;
  margin-bottom: 20px;
}

.tabs button {
  flex: 1;
  background: #eee;
  color: #333;
}

.tabs button:hover {
  background: #ddd;
}

.tabs button.active {
  background: #42b883;
  color: white;
}

.tabs button.active:hover {
  background: #3aa876;
}

.todo-list {
  list-style: none;
  padding: 0;
}

.todo-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-bottom: 1px solid #eee;
  cursor: grab;
}

.todo-list li:active {
  cursor: grabbing;
}

.todo-list li.completed span {
  text-decoration: line-through;
  color: #999;
}

.todo-list li .delete {
  margin-left: auto;
  background: #e74c3c;
  padding: 5px 10px;
}

.todo-list li .delete:hover {
  background: #c0392b;
}

.empty {
  text-align: center;
  color: #999;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
