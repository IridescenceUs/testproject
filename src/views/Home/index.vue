<template>
  <div class="home-container">
    <!-- 视频 -->
    <VideoBox></VideoBox>
    <!-- 农牧新闻 -->
    <!--    <FarmingNews></FarmingNews>-->
    <!-- 平台介绍 -->
    <PlatformIntroduction id="platform"></PlatformIntroduction>

    <!-- 公司介绍 -->
    <CompanyProfile></CompanyProfile>

    <!-- 生态与合作 -->
    <EcologyCooperation></EcologyCooperation>
    <!-- 联系我们 -->
    <ContactUs></ContactUs>
    <!-- 底部信息区域 -->
    <Footer></Footer>
  </div>
</template>
<script>
  import VideoBox from './VideoBg'
  import FarmingNews from './Farming-News'
  import CompanyProfile from './Company-Profile'
  import PlatformIntroduction from './Platform-Introduction'
  import EcologyCooperation from './Ecology-Cooperation'
  import ContactUs from './Contact-Us'
  import Footer from '@components/Footer'

  // 引入全局状态管理平台介绍内容
  import { mapState } from 'vuex'

  export default {
    components: {
      // 最上方视频
      VideoBox,
      // 农牧新闻
      FarmingNews,
      // 公司介绍
      CompanyProfile,
      // 平台介绍
      PlatformIntroduction,
      // 生态与合作
      EcologyCooperation,
      // 联系我们
      ContactUs,
      // 底部信息区域
      Footer
    },
    computed: {
      ...mapState('Platform', { togglePlatform: state => state.togglePlatform })
    }
  }
</script>

<style lang="scss" scoped>
  .home-container {
    text-align: center;
  }
</style>
