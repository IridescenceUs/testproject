<template>
  <div class="home">
    <swiper ref="mySwiper" class="swiper-no-swiping" :options="swiperOptions">
      <!-- slides -->
      <swiper-slide>
        <!--
          swiper-animate-effect 动画效果
          swiper-animate-duration 动画持续时间
          swiper-animate-delay 动画延迟时间
        -->
        <span
          class="ani"
          swiper-animate-effect="bounceInDown"
          swiper-animate-duration="1s"
          swiper-animate-delay="0s"
        >I'm Slide 1</span>
      </swiper-slide>
      <swiper-slide>I'm Slide 2</swiper-slide>
      <swiper-slide>I'm Slide 3</swiper-slide>
      <swiper-slide>
        <ICoutUp
          v-if="numOptions.isshow"
          :delay="numOptions.delay"
          :endVal="numOptions.endVal"
          :options="numOptions.options"
          @ready="ICoutUpOnread"
          ref="ICoutUp1"
        ></ICoutUp>

      </swiper-slide>
      <swiper-slide>
        <!-- 运营中心 -->
        <!-- <OperationsCenter></OperationsCenter> -->
      </swiper-slide>
      <swiper-slide class="webmap">导航地图</swiper-slide>
      <!-- Optional controls -->
      <div class="swiper-pagination" slot="pagination"></div>
    </swiper>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import ICoutUp from 'vue-countup-v2'
// import OperationsCenter from './OperationsCenter.vue'

export default {
  name: 'Home',
  components: {
    // 第三方：动态数字
    ICoutUp,
    // 组件：运营中心
    // OperationsCenter
  },
  data () {
    return {
      navColor: ['transparent', 'blue', 'pink', 'orange', 'green'],
      swiperOptions: {
        mousewheel: true, // 鼠标滚轮控制切换
        direction: 'vertical', // 竖向切换
        onlyExternal: true, // 禁止鼠标拖拽
        slidesPerView: 'auto', // 设置slider容器能够同时显示的slides数量(carousel模式)
        preventInteractionOnTransition: true,
        speed: 1000,
        on: {
          init: () => {
            this.$nextTick(() => {
              window.swiperAnimateCache(this.swiper) // 隐藏动画元素
              window.swiperAnimate(this.swiper) // 初始化完成开始动画
              this.ChangBac(this.navColor[this.swiper.activeIndex])
            })
          },
          slideChangeTransitionEnd: () => {
            window.swiperAnimate(this.swiper)
          },
          slideChangeTransitionStart: () => {
            console.log(this.swiper.activeIndex)
            let changeCountOut = null
            this.ChangBac(this.navColor[this.swiper.activeIndex])
            if (this.swiper.activeIndex === 3) {
              clearTimeout(changeCountOut)
              this.numOptions.isshow = true
            } else {
              clearTimeout(changeCountOut)
              changeCountOut = setTimeout(() => {
                this.numOptions.isshow = false
              }, this.swiperOptions.speed)
            }
          }
        }
      },
      numOptions: {
        isshow: false, // 判断是否出现(如果一开始就出现会没有动画或者说动画在你滑动到那一屏的时候就已经执行完了)
        delay: 1000, // 延时播放
        endVal: 120500, // 最终值
        options: {
          useEasing: true, // easy曲线动画
          useGrouping: true, // 使用分组
          separator: ',', // 分隔符
          decimal: '.', // 小数
          prefix: '', // 附加到前面的文本
          suffix: '' // 附加到后面的文本
        }
      }
    }
  },
  computed: {
    swiper () {
      return this.$refs.mySwiper.$swiper
    }
  },
  mounted () {
    // current swiper instance
    // 然后你就可以使用当前上下文内的swiper对象去做你想做的事了
    // console.log('this is current swiper instance object', this.swiper)
    // this.swiper.slideTo(3, 1000, false)
    // console.log(this.ChangBac)
  },
  methods: {
    ...mapMutations('Nav', ['ChangBac']),
    ICoutStart (instance, CountUp) {
      console.log('开始了')
      instance.start()
    },
    ICoutUpOnread (instance, CountUp) {
      instance.update(this.numOptions.endVal + 100)
    }
  }
}
</script>

<style lang="scss" scoped>
.home {
  width: 100%;
  height: 100%;
  color: #fff;

  .webmap {
    height: 600px;
  }
}

::v-deep {
  .swiper-container {
    width: 100%;
    height: 100%;
  }

  .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: url("~@assets/img/109951163554579568.jpg") no-repeat top left/100% auto;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  .swiper-slide:nth-child(2n) {
    background: url("~@assets/img/109951163159292434.jpg") no-repeat top left/100% auto;
  }
}
</style>
