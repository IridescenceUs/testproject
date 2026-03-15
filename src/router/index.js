import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    /* 总览页面 */
    path: '/',
    redirect: '/zhxd/'
  },
  // 首页
  {
    path: '/zhxd/',
    name: 'Home',
    component: () => import(/* webpackChunkName: "Home" */ '@views/Home')
  },
  // 公司介绍
  {
    path: '/Company-Profile',
    name: 'Company-Profile',
    component: () => import(/* webpackChunkName: "Company-Profile" */ '@views/Company-Profile')
  },
  // 生态与合作
  {
    path: '/Ecology-And-Cooperation',
    name: 'Ecology-And-Cooperation',
    component: () => import(/* webpackChunkName: "Ecology-And-Cooperation" */ '@views/Ecology-And-Cooperation')
  },
  // 加入我们
  {
    path: '/JoinUs',
    component: () => import(/* webpackChunkName: "JoinUs" */ '@views/JoinUs'),
    children: [
      // 社会招聘
      {
        path: 'Recruitment',
        name: 'Recruitment',
        component: () => import(/* webpackChunkName: "JoinUs" */ '@views/JoinUs/Recruitment')
      },
      // 商务合作
      {
        path: 'Cooperation',
        name: 'Cooperation',
        component: () => import(/* webpackChunkName: "JoinUs" */ '@views/JoinUs/Cooperation')
      }
    ]
  },
  // 关于我们
  {
    path: '/AboutUs',
    name: 'AboutUs',
    component: () => import(/* webpackChunkName: "AboutUs" */ '@views/AboutUs')
  },
  // 关于我们
  {
    path: '/news',
    name: 'newsDetails',
    component: () => import(/* webpackChunkName: "AboutUs" */ '@views/news/newsDetails')
  },
  {
    path: '/test',
    name: 'test',
    component: () => import(/* webpackChunkName: "AboutUs" */ '@/test')
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
