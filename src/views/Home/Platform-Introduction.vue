<template>
  <div class="platform-introduction">
    <div class="platform-introduction-title">
      <img src="@assets/img/home/farming_platform.png" alt="农牧平台" draggable="false" />
    </div>
    <div class="platform-introduction-container">
      <!-- 左侧图示 -->
      <div class="left-content">
        <div class="north" @click="ChangePlatformAsync(1)">
          <div class="icon"></div>
          <div class="text">产品追溯系统</div>
        </div>
        <div class="northwest" @click="ChangePlatformAsync(5)">
          <div class="icon"></div>
          <div class="text">检测监测服务系统</div>
        </div>
        <div class="northeast" @click="ChangePlatformAsync(3)">
          <div class="icon"></div>
          <div class="text">供应链金融服务系统</div>
        </div>
        <div class="center" @click="ChangePlatformAsync(0)">
          <div class="center-content">
            <div class="icon"></div>
            <div class="text">电子交易系统</div>
          </div>
        </div>
        <div class="southwest" @click="ChangePlatformAsync(4)">
          <div class="icon"></div>
          <div class="text">大数据智能分析系统</div>
        </div>
        <div class="southeast" @click="ChangePlatformAsync(2)">
          <div class="icon"></div>
          <div class="text">经营主体信用系统</div>
        </div>
      </div>
      <!-- 平台介绍 -->
      <div class="right-content" v-if="togglePlatform !== null">
        <div class="title" v-if="platformInfoList">{{ platformInfoList[togglePlatform].name }}</div>
        <div class="desc" v-if="platformInfoList">{{ platformInfoList[togglePlatform].desc }}</div>
        <a class="more" :href="platformInfoList[togglePlatform].link" target="_blank">查看更多</a>
      </div>
      <div class="right-content" v-else>
        <div class="title">山西牧谷 · 六大功能服务系统</div>
        <div class="desc">
          六个功能服务系统主要包括
          <span>农牧产品追溯系统、农牧检测监测服务系统、农牧电子交易系统、农牧经营主体信用系统、农牧供应链金融服务系统、农牧大数据智能分析系统。</span>六个系统也构成了平台最核心的服务功能
        </div>
        <a class="more" style="cursor: default;">点击图标，查看详情</a>
      </div>
    </div>
  </div>
</template>

<script>
// 引入平台介绍列表
import platformInfoList from '@assets/data/home/platform-introduction.js'
// 引入全局状态管理平台选择
import { mapState, mapActions } from 'vuex'

export default {
  data() {
    return {
      ...platformInfoList
    }
  },
  computed: {
    ...mapState('Platform', { togglePlatform: state => state.togglePlatform })
  },
  methods: {
    ...mapActions('Platform', ['ChangePlatformAsync'])
  }
}
</script>

<style lang="scss" scope>
.platform-introduction {
  width: 100%;
  height: 600px;
  background: rgba(250, 250, 250, 1);

  .platform-introduction-title {
    width: 451px;
    height: 57px;
    padding: 30px 0;
    margin: 0 auto;

    img {
      width: 100%;
      height: 100%;
      user-select: none;
    }
  }

  .platform-introduction-container {
    width: 1400px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;

    .left-content {
      width: 440px;
      height: 440px;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-right: 170px;
      position: relative;

      .north,
      .northwest,
      .northeast,
      .southwest,
      .southeast,
      .center {
        position: absolute;
        width: 170px;
        height: 164px;
        background: url('~@assets/img/home/pt_bg_nor.png');
        transition: transform 0.5s;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;

        &:hover {
          background: url('~@assets/img/home/pt_bg_pre.png') center center /
            100%;
          transform: scale(1.1);
        }

        .icon {
          width: 56px;
          height: 46px;
          margin-bottom: 5px;
        }

        .text {
          width: 85px;
          font-size: 14px;
        }
      }

      .north {
        top: -4%;
        left: 50%;
        transform: translateX(-50%);

        .icon {
          background: url('~@assets/img/home/icon/suyan_nor_icon.png');
        }

        &:hover {
          transform: scale(1.1) translateX(-45%);

          .icon {
            background: url('~@assets/img/home/icon/suyuan_pre_icon.png');
          }

          .text {
            color: white;
          }
        }
      }
      .northwest {
        top: 18%;
        left: 0;

        .icon {
          background: url('~@assets/img/home/icon/jiance_nor_icon.png');
        }

        &:hover {
          .icon {
            background: url('~@assets/img/home/icon/jiance_pre_icon.png');
          }

          .text {
            color: white;
          }
        }
      }
      .northeast {
        top: 18%;
        right: 0;

        .icon {
          background: url('~@assets/img/home/icon/jinrong_nor_icon.png');
        }

        &:hover {
          .icon {
            background: url('~@assets/img/home/icon/jinrong_pre_icon.png');
          }

          .text {
            color: white;
          }
        }
      }
      .center {
        transform: rotate(180deg);

        .center-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          transform: translate(-50%, -50%);
          transform: rotate(180deg);
          padding-bottom: 20px;

          .icon {
            background: url('~@assets/img/home/icon/jiaoyi_nor_icon.png');
          }
        }

        &:hover {
          transform: scale(1.1) rotate(180deg);

          .icon {
            background: url('~@assets/img/home/icon/jiaoyi_pre_icon.png');
          }

          .text {
            color: white;
          }
        }
      }
      .southwest {
        bottom: 7%;
        left: 12%;

        .icon {
          background: url('~@assets/img/home/icon/bigdate_nor_icon.png');
        }

        &:hover {
          .icon {
            background: url('~@assets/img/home/icon/bigdate_pre_icon.png');
          }

          .text {
            color: white;
          }
        }
      }
      .southeast {
        bottom: 7%;
        right: 12%;

        .icon {
          background: url('~@assets/img/home/icon/xinyong_nor_icon.png');
        }

        &:hover {
          .icon {
            background: url('~@assets/img/home/icon/xinyong_pre_icon.png');
          }

          .text {
            color: white;
          }
        }
      }
    }

    .right-content {
      width: 560px;
      font-family: PingFang SC;
      font-weight: bold;
      color: rgba(103, 103, 103, 1);
      text-align: left;

      .title {
        font-size: 30px;
      }

      .desc {
        font-size: 16px;
        font-weight: normal;
        line-height: 24px;
        text-indent: 2em;
        margin-top: 25px;
        margin-bottom: 25px;

        span {
          font-weight: bold;
          color: $theme-color;
        }
      }

      .more {
        display: block;
        max-width: 175px;
        height: 35px;
        font-size: 14px;
        background-color: rgba(29, 154, 109, 1);
        border-radius: 25px;
        color: white;
        text-align: center;
        line-height: 35px;
      }
    }
  }
}
</style>
