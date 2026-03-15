<template>
  <!-- 顶部导航栏 -->
  <div class="header" :style="{ background: background }">
    <div class="header-container">
      <!-- logo -->
      <router-link class="logo" to="/">
        <img
          class="icon"
          src="@assets/img/logo/logo_white.png"
          alt="logo.png"
          title="山西牧谷 - 为耕者谋利，为逝者造福"
          draggable="false"
        />
      </router-link>
      <!-- 导航链接 -->
      <div class="nav">
        <router-link class="nav-url" to="/">首页</router-link> |
        <router-link class="nav-url" to="/TraceabilityService">农牧平台</router-link> |
        <router-link class="nav-url" to="/MonitoringService">公司介绍</router-link> |
        <router-link class="nav-url" to="/TradingSystem">生态与合作</router-link> |
        <router-link class="nav-url" to="/CreditService">加入我们</router-link> |
        <router-link class="nav-url" to="/FinancialServices">关于我们</router-link>
        <!--        <router-link class="nav-url" to="/Big-Data">大数据分析</router-link>-->
        <!-- <router-link to="" @click.native="openNewWindow">不跳转</router-link> -->
      </div>

      <div class="serch">
        <i class="el-icon-search"></i>
        |
        <span>EN</span>
      </div>
    </div>
  </div>
</template>

<script>
  import { mapState } from 'vuex'

  export default {
    name: 'Header',
    computed: {
      hello () {
        return '11'
      },
      ...mapState('Nav', { background: state => state.background })
    },
    methods: {
      openNewWindow () {
        location.href = 'https://www.baidu.com'
      }
    }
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
    background: rgba(0, 0, 0, 0.3);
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
        color: #c5c5c5;
        width: 90px;
        position: relative;
        text-align: center;

        &.router-link-exact-active {
          color: $white;
        }

        &:first-child::before{
          transform: translateX(100%);
        }

        &.router-link-exact-active::before {
          background: $white;
          transform: translateX(0px);
          opacity: 1;
        }

        &::before {
          transition: all 0.8s ease;
          content: "";
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 1px;
          transform: translateX(-100%);
          color: $white;
          opacity: 0;
          display: block;
        }
      }
    }
  }
</style>
