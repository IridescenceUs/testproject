const state = {
  // 切换首页平台介绍
  togglePlatform: null
}

const mutations = {
  ChangePlatform (state, params) {
    console.log(params)
    state.togglePlatform = params
  }
}

const actions = {
  ChangePlatformAsync (context, params) {
    context.commit('ChangePlatform', params)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
