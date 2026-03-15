import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 重置系统样式
import '@assets/styles/reset.css'
// 引入elementui
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
/* Swiper */
import VueAwesomeSwiper from 'vue-awesome-swiper'
// import style
import 'swiper/css/swiper.css'

import echarts from 'echarts'
Vue.prototype.$echarts = echarts

Vue.use(ElementUI)

Vue.use(VueAwesomeSwiper)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
