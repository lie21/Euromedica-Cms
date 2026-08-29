import { createRouter, createWebHistory } from "vue-router"
import AdminLayout from "../layouts/AdminLayout.vue"
import DashboardView from "../views/DashboardView.vue"
import HelloView from "../views/HelloView.vue"
import LoginLayout from "../layouts/LoginLayout.vue"

const router = createRouter({
    history: createWebHistory(),
    routes:[
        {
            path:"/",
            component: AdminLayout,
            children:[
                {
                    path:"",
                    component: DashboardView
                },
                {
                    path:"hello",
                    component: HelloView
                }
            ]
        },
        {
            path:"/login",
            component: LoginLayout
        }
    ]
})

export default router