import Vue from 'vue'
import Vuex from 'vuex'

// 导航栏的颜色控制
import Nav from './Modules/Nav'
// 首页平台介绍切换
import Platform from './Modules/Platform'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
  },
  mutations: {
  },
  actions: {
  },
  modules: {
    Nav,
    Platform
  }
})
