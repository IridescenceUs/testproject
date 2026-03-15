<template>
  <div id="app">
    <Header></Header>
    <div class="container_box">
      <router-view />
    </div>
  </div>
</template>

<script>
import Header from '@components/Header'
export default {
  components: {
    Header
  },
  watch: {
    $route: {
      handler () {
        // console.log('触发')
        if (this.$route.hash === '#platform') {
          this.$nextTick(() => {
            const hash = this.$route.hash
            const scrollElement = document.querySelector(hash)
            const scrollTop = scrollElement.offsetTop - 90
            this.ScrollTop(scrollTop, 500)
          })
        } else {
          this.ScrollTop(0, 500)
        }
      },
      deep: true
    }
  },
  methods: {
    ScrollTop (number = 0, time) {
      if (!time) {
        document.body.scrollTop = document.documentElement.scrollTop = number
        return number
      }
      const spacingTime = 1000 / 60 // 设置循环的间隔时间  值越小消耗性能越高
      let spacingInex = time / spacingTime // 计算循环的次数
      let nowTop = document.body.scrollTop + document.documentElement.scrollTop // 获取当前滚动条位置
      const everTop = (number - nowTop) / spacingInex // 计算每次滑动的距离
      const scrollTimer = setInterval(() => {
        if (spacingInex > 0) {
          spacingInex--
          this.ScrollTop(nowTop += everTop)
        } else {
          clearInterval(scrollTimer) // 清除计时器
        }
      }, spacingTime)
    }

  }
}
</script>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  width: 100%;
  height: 100%;
}

.container_box {
  padding-top: 90px;
  /*height: calc(100% - 90px);*/
  /*overflow: auto;*/
  /*box-sizing: border-box;*/
}
</style>
