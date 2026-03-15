<template>
  <div :style="style" ref="lavContainer"></div>
</template>

<script>

export default {
  name: 'loading',
  data () {
    return {
      style: { // 设置容器的样式
        width: this.width ? `${this.width}px` : '40%', // 如果父元素有传参则使用传参的值，没有则=40%
        height: this.height ? `${this.height}px` : '100%', // 如果父元素有传参则使用传参的值，没有则=100%
        overflow: 'hidden', // 超出容器隐藏
        margin: '0 auto' // 水平居中
      }
    }
  },
  mounted () {

  }
}
</script>

<style scoped>

</style>
