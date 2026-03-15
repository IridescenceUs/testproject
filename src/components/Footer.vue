<template>
  <!-- 底部区域 -->
  <footer>
    <div class="footer-container">
      <div class="top">CopyRight ©{{ year }} {{ company }}版权所有</div>
      <div class="bottom">备案号:晋ICP备19003775号-1 &nbsp;&nbsp;&nbsp; <div class="beianbox"><img class="beianimg" src="../assets/img/beian.png" alt="">公安网站联网备案号：<a :href="jumpLink" target="_blank">{{ caseNumber }}</a></div></div>
    </div>
  </footer>
</template>

<script>
export default {
  data () {
    return {
      // 版权年限
      year: new Date().getFullYear(),
      // 公司名称
      company: '山西兆亨信达科技有限公司',
      // 备案号
      caseNumber: 14019202000514,
      // 备案信息跳转链接
      jumpLink: 'http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=14019202000514'
    }
  }
}
</script>

<style lang="scss" scope>
footer {
  width: 100%;
  background: rgba(30, 29, 11, 1);

  .footer-container {
    width: 1400px;
    height: 160px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    div.top, div.bottom {
      text-align: center;
      font-size: 14px;
      color: white;
    }

    .beianbox {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    div.top {
      margin-bottom: 15px;
      .beianimg {
        width: 20px;
        height: 20px;
        margin-right: 5px;
      }
    }

    div.bottom {
      a {
        color: white;
      }
    }
  }
}
</style>
