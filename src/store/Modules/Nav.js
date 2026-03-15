const state = {
  // 改变导航栏背景色
  background: 'rgba(0, 0, 0, 0.3)'
}

const mutations = {
  ChangBac (state, res) {
    state.background = res
  }
}

const actions = {
  ChangBac (context, res) {
    context.commit('ChangBac', res)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
