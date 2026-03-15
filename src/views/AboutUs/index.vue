<template>
  <div class="about-us">
    <div class="about-banner"></div>
    <hr />
    <div class="introduction">
      <p>开发运营“特色农牧产业链平台”的科技公司</p>
      <p>
        利用互联网、物联网、大数据技术将农牧产业链中的生产、供应链、渠道、营销等环节业务数据化和信息化，依据大数据服务产业链，提升产业链效率，优化产业结构，
      </p>
      <p>
        制定行业标准，提升产品质量，打造产业品牌，增强产品附加值，提高农业经济主体的经济效益和社会效益。
      </p>
    </div>
    <div class="content-us">
      <img
        class="title"
        src="@assets/img/about_us/contact_us.png"
        alt="contact_us"
        draggable="false"
      />
      <div class="map">
        <gmap></gmap>
      </div>

    </div>
    <div class="content-info">
      <div class="item-info" v-for="item in contentUs" :key="item.id">
        <img :src="item.icon" alt="icon" draggable="false">
        <p class="info">{{ item.info }}</p>
        <p class="msg">{{ item.msg }}</p>
      </div>
    </div>
    <!-- 底部区域 -->
    <Footer />
  </div>
</template>

<script>
import Footer from '@components/Footer'
import gmap from '@components/gmap'
export default {
  name: 'AboutUs',
  components: {
    Footer,
    gmap
  },
  data() {
    return {
      contentUs: [
        {
          id: 1,
          icon: require('@assets/img/about_us/ic_phone.png'),
          info: '18636667821,    13935151995',
          msg: '联系电话'
        },
        {
          id: 2,
          icon: require('@assets/img/about_us/ic_email.png'),
          info: 'service@sxmugu.com',
          msg: '电子邮箱'
        },
        {
          id: 3,
          icon: require('@assets/img/about_us/ic_address.png'),
          info: '山西综改示范区太原学府园区科技街14号3号楼2层',
          msg: '公司地址'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.about-banner {
  width: 100%;
  height: 500px;
  background: url('~@assets/img/about_us/about_us_banner.png') center no-repeat;
  margin: 0 auto;
}

hr {
  width: 300px;
  height: 2px;
  background: #28965e;
  margin-top: 30px;
}

.introduction {
  text-align: center;
  margin-top: 40px;

  p {
    font-size: 14px;
    margin-top: 20px;
    color: #343434;
  }
}

.content-us {
  width: 1132px;
  margin: 96px auto 85px;

  img {
    display: block;
    margin: 0 auto;
    user-select: none;
  }

  img.title {
    width: 271px;
    height: 54px;
    margin-bottom: 40px;
  }

  .map {
    width: 1132px;
    height: 391px;
  }
}

.content-info {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 73px;

  .item-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 350px;
    height: 169px;

    &:nth-of-type(2) {
      border: 1px solid #DEDEDE;
      border-top: none;
      border-bottom: none;
    }

    img {
      width: 44px;
      height: 44px;
      user-select: none;
    }

    .info {
      font-size: 18px;
      font-weight: bold;
      font-style: italic;
      color: #343434;
      max-width: 297px;
      margin-top: 30px;
      margin-bottom: 20px;
      text-align: center;
    }

    .msg {
      font-size: 16px;
      font-weight: 400;
      color: #666;
    }
  }
}
</style>
