<template>
  <!-- 顶部导航栏 -->
  <div class="header">
    <div class="header-container">
      <!-- logo -->
      <router-link class="logo" to="/">
        <!-- <img
          class="icon"
          src="@assets/img/logo/logo_green.png"
          alt="logo.png"
          title="山西牧谷 - 为耕者谋利，为逝者造福"
          draggable="false"
        /> -->
        <img
          class="icon"
          src="@assets/img/logo/logo_green.png"
          alt="logo.png"
          title="山西牧谷 - 为耕者谋利，为逝者造福"
          draggable="false"
          @click="tabNav"
        />
      </router-link>
      <!-- 导航链接 -->
      <div class="nav">
        <router-link
          class="nav-url"
          :class="[$route.path === '/zhxd/' ? 'router-link-exact-active' : '']"
          to="/"
          >首页</router-link
        >
        <div
          class="nav-url hasdown"
          :class="[
            $route.path === '/TraceabilityService'
              ? 'router-link-exact-active'
              : '',
          ]"
          to="/TraceabilityService"
        >
          农牧平台
          <div class="bottom_show_box_parent">
            <div class="bottom_show_box">
              <router-link
                to="/?#platform"
                @click.native="ChangePlatformAsync(0)"
              >
                <img
                  src="@assets/img/home/icon/jiaoyi_nor_icon.png"
                  alt="icon"
                />
                <span>农牧电子交易系统</span>
              </router-link>
              <router-link
                to="/?#platform"
                @click.native="ChangePlatformAsync(1)"
              >
                <img
                  src="@assets/img/home/icon/suyan_nor_icon.png"
                  alt="icon"
                />
                <span>农牧产品追溯系统</span>
              </router-link>
              <router-link
                to="/?#platform"
                @click.native="ChangePlatformAsync(2)"
              >
                <img
                  src="@assets/img/home/icon/xinyong_nor_icon.png"
                  alt="icon"
                />
                <span>农牧经营主体信用系统</span>
              </router-link>
              <router-link
                to="/?#platform"
                @click.native="ChangePlatformAsync(3)"
              >
                <img
                  src="@assets/img/home/icon/jinrong_nor_icon.png"
                  alt="icon"
                />
                <span>农牧供应链金融服务系统</span>
              </router-link>
              <router-link
                to="/?#platform"
                @click.native="ChangePlatformAsync(4)"
              >
                <img
                  src="@assets/img/home/icon/bigdate_nor_icon.png"
                  alt="icon"
                />
                <span>农牧大数据智能分析系统</span>
              </router-link>
              <router-link
                to="/?#platform"
                @click.native="ChangePlatformAsync(5)"
              >
                <img
                  src="@assets/img/home/icon/jiance_nor_icon.png"
                  alt="icon"
                />
                <span>农牧检测监测服务系统</span>
              </router-link>
            </div>
          </div>
        </div>

        <router-link
          class="nav-url"
          :class="[
            $route.path === '/Company-Profile'
              ? 'router-link-exact-active'
              : '',
          ]"
          to="/Company-Profile"
          >公司介绍</router-link
        >
        <router-link
          class="nav-url"
          :class="[
            $route.path === '/Ecology-And-Cooperation'
              ? 'router-link-exact-active'
              : '',
          ]"
          to="/Ecology-And-Cooperation"
          >生态与合作</router-link
        >
        <div
          class="nav-url hasdown"
          :class="[
            $route.path === '/CreditService' ? 'router-link-exact-active' : '',
          ]"
          to="/CreditService"
        >
          加入我们
          <div class="bottom_show_box_parent">
            <div class="bottom_show_box">
              <router-link to="/JoinUs/Recruitment">社会招聘</router-link>
              <router-link to="/JoinUs/Cooperation">商务合作</router-link>
            </div>
          </div>
        </div>
        <router-link
          class="nav-url"
          :class="[
            $route.path === '/AboutUs' ? 'router-link-exact-active' : '',
          ]"
          to="/AboutUs"
          >关于我们</router-link
        >
        <div
          class="nav-url hasdown"
          :class="[
            $route.path === '/TraceabilityService'
              ? 'router-link-exact-active'
              : '',
          ]"
          to="/TraceabilityService"
          v-if="tabNum == 3"
          @click="goCentserver"
        >
          解决方式
          <!-- <div class="bottom_show_box_parent_shh">
            <div class="bottom_show_box_shh">
              <router-link to="/?#platform" @click.native="goProject">
                <img
                  src="@assets/img/home/icon/jiaoyi_nor_icon.png"
                  alt="icon"
                />
                <span>社会化后台管理系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="bigData">
                <img
                  src="@assets/img/home/icon/suyan_nor_icon.png"
                  alt="icon"
                />
                <span>社会化大数据</span>
              </router-link>
              <router-link to="/?#platform" @click.native="bigDataNongMu">
                <img
                  src="@assets/img/home/icon/xinyong_nor_icon.png"
                  alt="icon"
                />
                <span>农牧大数据</span>
              </router-link>
              <router-link to="/?#platform" @click.native="newShhBigData">
                <img
                  src="@assets/img/home/icon/suyan_nor_icon.png"
                  alt="icon"
                />
                <span>新社会化大数据</span>
              </router-link>
              <router-link to="/?#platform" @click.native="nmJianCe">
                <img
                  src="@assets/img/home/icon/jinrong_nor_icon.png"
                  alt="icon"
                />
                <span>农牧检测监测服务系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="huoTiJianGuan">
                <img
                  src="@assets/img/home/icon/bigdate_nor_icon.png"
                  alt="icon"
                />
                <span>活体监管系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="eShouTong">
                <img
                  src="@assets/img/home/icon/jiance_nor_icon.png"
                  alt="icon"
                />
                <span>易售通管理系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="nmJingYing">
                <img
                  src="@assets/img/home/icon/suyan_nor_icon.png"
                  alt="icon"
                />
                <span>农牧经营主体信用系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="nmJinRong">
                <img
                  src="@assets/img/home/icon/bigdate_nor_icon.png"
                  alt="icon"
                />
                <span>农牧金融服务系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="suYuan">
                <img
                  src="@assets/img/home/icon/jiance_nor_icon.png"
                  alt="icon"
                />
                <span>溯源系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="suYuan">
                <img
                  src="@assets/img/home/icon/jinrong_nor_icon.png"
                  alt="icon"
                />
                <span>溯源系统</span>
              </router-link>
              <router-link to="/?#platform" @click.native="suYuanHoutai">
                <img
                  src="@assets/img/home/icon/suyan_nor_icon.png"
                  alt="icon"
                />
                <span>溯源后台</span>
              </router-link>
              <router-link to="/?#platform" @click.native="sxMuGuJy">
                <img
                  src="@assets/img/home/icon/jiaoyi_nor_icon.png"
                  alt="icon"
                />
                <span>山西牧谷交易平台</span>
              </router-link>
            </div>
          </div> -->
        </div>
        <!--        <router-link class="nav-url" to="/Big-Data">大数据分析</router-link>-->
        <!-- <router-link to="" @click.native="openNewWindow">不跳转</router-link> -->
      </div>

      <div class="search">
        <div class="input_box">
          <i
            class="el-icon-search"
            @click="searchClick"
            :class="{ 'input-open': inputShow, 'input-close': !inputShow }"
          ></i>
          <el-input
            @blur="searchBlur"
            ref="searchInputdom"
            :class="{
              'input-open__inner': inputShow,
              'input-close__inner': !inputShow,
            }"
            v-model="searchVal"
            placeholder="请输入搜索内容"
          ></el-input>
        </div>
        |
        <span>EN</span>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Header',
  data() {
    return {
      searchVal: '',
      inputShow: false,
      tabListFlag: false,
      tabNum: 0,
    }
  },
  methods: {
    ...mapActions('Platform', ['ChangePlatformAsync']),

    //山西农牧产业链综合服务平台
    goCentserver() {
      window.open('http://centserver.zhxdkj.net')
    },

    searchClick() {
      this.inputShow = true
      this.$refs.searchInputdom.focus()
    },
    searchBlur() {
      if (!this.searchVal) {
        this.inputShow = false
      }
    },
    tabNav() {
      this.tabNum += 1
      if (this.tabNum == 3) {
        this.tabListFlag = true
      } else {
        this.tabListFlag = false
        if (this.tabNum > 3) {
          this.tabNum = 0
        }
      }
    },
    goProject() {
      window.open('http://shh.zhxdkj.net')
    },
    bigData() {
      window.open('http://shhs.zhxdkj.net')
    },
    newShhBigData() {
      window.open(
        'http://39.102.45.83:8075/webroot/decision/view/form?viewlet=%25E7%25A4%25BE%25E4%25BC%259A%25E5%258C%2596%25E6%259C%258D%25E5%258A%25A1.frm'
      )
    },
    bigDataNongMu() {
      window.open('http://dsj.sxmugu.com')
    },
    nmJianCe() {
      window.open('http://jg.sxmugu.com')
    },
    huoTiJianGuan() {
      window.open('http://jgyj.sxmugu.com')
    },
    eShouTong() {
      window.open('http://ests.zhxdkj.net')
    },
    nmJingYing() {
      window.open('http://xy.sxmugu.com')
    },
    nmJinRong() {
      window.open('http://jr.sxmugu.com')
    },
    suYuan() {
      window.open('http://demo.daodikeji.com')
    },
    suYuanHoutai() {
      window.open('http://demo.manage.daodikeji.com')
    },
    sxMuGuJy() {
      window.open('http://hlnm.sxmugu.com')
    },
  },
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  background: #fff;
  transition: background-color 1s;
}

.header-container {
  max-width: 1400px;
  min-width: 860px;
  height: 90px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .logo {
    img {
      user-select: none;
      cursor: pointer;
    }
  }

  .nav {
    .nav-url {
      display: inline-block;
      padding: 20px 0;
      border-bottom: 1px solid transparent;
      font-size: 16px;
      color: #8e8e8e;
      width: 90px;
      position: relative;
      text-align: center;
      cursor: pointer;
      margin-right: 30px;

      &:hover,
      &.router-link-exact-active {
        color: #000;
      }

      &:hover::before,
      &:first-child::before {
        transform: translateX(100%);
      }

      &:hover::before,
      &.router-link-exact-active::before {
        background: #000;
        transform: translateX(0px);
        opacity: 1;
      }

      &::before {
        transition: all 0.8s ease;
        content: '';
        position: absolute;
        bottom: 0;
        width: 100%;
        height: 1px;
        transform: translateX(-100%);
        color: #000;
        opacity: 0;
        display: block;
      }

      &.hasdown {
        &:hover {
          .bottom_show_box_parent {
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0%);
          }
          .bottom_show_box_parent_shh {
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0%);
          }
        }
      }

      .bottom_show_box_parent {
        width: 100%;
        position: fixed;
        top: 75px;
        left: 0;
        height: 80px;
        background: white;
        transition: opacity 0.6s 0.2s, transform 0.8s;
        transform: translateY(-50%);
        opacity: 0;
        pointer-events: none;
      }
      .bottom_show_box {
        // width: 2400px;
        width: 100%;
        height: 100%;
        justify-content: space-around;
        display: flex;
        cursor: auto;
        margin: 0 auto;
        a {
          padding: 0 8px;
          line-height: 80px;
          color: #8e8e8e;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;

          img {
            width: 24px;
            height: 18px;
          }

          span {
            margin-left: 5px;
          }

          &:hover {
            color: #000;
          }
        }
      }
      .bottom_show_box_parent_shh {
        width: 100%;
        position: fixed;
        top: 75px;
        left: 0;
        height: 90px;
        background: white;
        transition: opacity 0.6s 0.2s, transform 0.8s;
        transform: translateY(-50%);
        opacity: 0;
        pointer-events: none;
        overflow-x: scroll;
        z-index: 99999;
        // -webkit-scrollbar {
        //   display: none;
        // }
      }
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
        background-color: rgba(240, 240, 240, 1);
      }

      /*定义滚动条轨道 内阴影+圆角*/
      ::-webkit-scrollbar-track {
        -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
        border-radius: 10px;
        background-color: #f4f5f5;
      }

      /*定义滑块 内阴影+圆角*/
      ::-webkit-scrollbar-thumb {
        border-radius: 10px;
        -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
        background-color: #9999;
      }
      .bottom_show_box_shh {
        width: 2400px;
        // width: 100%;
        height: 100%;
        justify-content: space-around;
        display: flex;
        cursor: auto;
        margin: 0 auto;
        a {
          padding: 0 8px;
          line-height: 80px;
          color: #8e8e8e;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;

          img {
            width: 24px;
            height: 18px;
          }

          span {
            margin-left: 5px;
          }

          &:hover {
            color: #000;
          }
        }
      }
    }
  }
}

.search {
  display: flex;
  line-height: 40px;
  width: 250px;

  .input_box {
    position: relative;
    margin-right: 20px;

    i {
      position: absolute;
      z-index: 1;
      top: 50%;
      cursor: pointer;

      transform: translateY(-50%);
      transition: all 0.5s;

      &.input-open {
        left: 10px;
      }

      &.input-close {
        left: 100%;
        transform: translate(-50%, -50%);
      }
    }

    /deep/ .el-input {
      transition: all 0.5s;
      transform-origin: left top;
      .el-input__inner {
        border-radius: 20px;
        padding-left: 35px;
        transition: all 0.5s;

        &:focus {
          border-color: #dcdfe6;
        }
      }

      &.input-open__inner {
        transform: translateX(0%) scaleX(1);
      }

      &.input-close__inner {
        transform: translateX(100%) scaleX(0);

        /*width: 0%;*/
        opacity: 0;
        pointer-events: none;
      }
    }
  }

  span {
    margin-left: 20px;
  }
}
</style>
