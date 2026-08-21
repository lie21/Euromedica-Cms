import { createApp } from 'vue'
// import './css/adminlte.css'
// import './css/tabulator_bootstrap5.min.css'
// import './css/tom-select.bootstrap5.min.css'
import App from './App.vue'
import router from './router'

createApp(App)
.use(router)
.mount('#app')
