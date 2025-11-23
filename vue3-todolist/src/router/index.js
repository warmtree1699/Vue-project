import { createRouter, createWebHistory } from 'vue-router'
import Todo from '../Pages/Todo.vue'
import About from '../Pages/About.vue'
import Home from '../Pages/Home.vue'
import Test from '../Pages/Test.vue'


const routes = [
  {
    path: '/',
    component: Home
    // redirect: '/todo'
  },
  {
    path: '/todo',
    name: 'Todo',
    component: Todo
  },
  {
    path: "/about",
    component: About
  },
  {
    path: "/test",
    component: Test
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

export default router
