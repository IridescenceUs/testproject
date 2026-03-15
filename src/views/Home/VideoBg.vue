<template>
  <div class="video_box">
    <div class="float_top">
      <div class="float_top_img">
        <!-- <img src="@assets/img/home/zi.png" alt=""> -->
      </div>
      <div class="float_top_title">
        <!-- 山西牧谷农牧产业链综合服务平台 -->
      </div>
      <div class="float_top_btn">
        <div class="btn" v-show="false" @click="propWinShow=true">
          <!-- 弹框出来一个视频-->
          <i class="el-icon-video-play"></i>
          观看视频
        </div>
        <div class="btn" v-show="false">
          <!-- 公司简介是跳转-->
          <i class="el-icon-files"></i>
          公司简介
        </div>
      </div>
    </div>
    <div class="float_bottom">
      <img src="@assets/img/mugu.png" alt="">
      <!-- <video src="http://abc.sxmugu.com/assets/videos/official-website/home-bg.mp4" muted loop autoplay></video> -->
    </div>

    <div v-if="propWinShow" class="propWin">
      <div class="propWinShade">
        <div class="closeBtn" @click="propWinShow=false">
          <i class="el-icon-close"></i>
        </div>
        <div class="prop_video_box">
          <video controls src="http://abc.sxmugu.com/assets/videos/official-website/dialog-video.mp4" loop autoplay></video>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VideoBox',
  data () {
    return {
      propWinShow: false
    }
  },
  watch: {
    propWinShow (newVal) {
      // let html, body
      // eslint-disable-next-line prefer-const
      const html = document.querySelector('html')
      // eslint-disable-next-line prefer-const
      const body = document.querySelector('body')
      if (newVal) {
        html.style.overflow = 'hidden'
        html.style.height = '100%'
        body.style.overflow = 'hidden'
        body.style.height = '100%'
      } else {
        html.style.overflow = 'visible'
        html.style.height = 'auto'
        body.style.overflow = 'visible'
        body.style.height = 'auto'
      }
    }
  },
  beforeDestroy () {
    this.propWinShow = false
  }

}
</script>

<style scoped lang="scss">
  .video_box {
    position: relative;
    height: 860px;
    width: 100%;
    color: white;

    .float_top {

      .float_top_img {
        height: 69px;
        padding-top: 165px;
        margin-bottom: 37px;
      }

      .float_top_title {
        font-size: 26px;
        color: rgba(255, 255, 255, 1);
      }

      .float_top_btn {
        margin-top: 250px;

        .btn {
          width: 160px;
          height: 44px;
          line-height: 44px;
          margin: 0 10px;
          display: inline-block;
          background: #42B983;
          color: #fff;
          font-size: 16px;
          overflow: hidden;
          position: relative;
          cursor: pointer;

          &:hover::before {
            transform: translateX(0%);
          }

          &::before {
            content: "";
            position: absolute;
            width: 100%;
            height: 100%;
            display: block;
            background: rgba(0, 0, 0, 0.2);
            transform: translateX(-100%);
            transition: all .5s;
          }
        }
      }
    }

    &:before {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: -1;
      background: rgba(0, 0, 0, 0.3);
    }

    .float_bottom {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: -2;
      overflow: hidden;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }

  .propWin {
    position: fixed;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 2;
    background: rgba(0, 0, 0, .3);

    .closeBtn {
      position: absolute;
      right: 80px;
      top: 40px;
      font-size: 40px;
      cursor: pointer;
      transition: all 0.5s;

      &:hover {
        transform: rotate(180deg);
      }
    }

    .prop_video_box {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);

      video {
        animation: propShowAni 1s;
        /*width: 90%;*/
        height: 50%;
      }
    }
  }

  @keyframes propShowAni {
    0% {
      transform: scale(0, 0);
    }
    100% {
      transform: scale(1, 1);
    }
  }
</style>
