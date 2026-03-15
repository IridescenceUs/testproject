<template>
  <div class="business-cooperation">
    <!-- 广告图 -->
    <div class="cooperation"></div>
    <hr />
    <!-- 产品体系 -->
    <h2 class="title">产品体系</h2>
    <p class="product-desc">山西牧谷农牧产业链综合服务平台，利用信息化手段将农牧业的产业链和供应链相结合，助力山西农牧业数字化转型，为产业链上的各环节节点提供高效、便捷、智能的技术服务，</p>
    <p class="product-desc">为供应链上的各企业提供准确、实时、安全的供给体系保障服务。</p>
    <!-- 申请合作 -->
    <div class="product-show">
      <div class="apply-for-cooperation">
        <div class="info">
          <p>平台的两大体系分别为智慧农业体系和智慧畜牧业体系。两大体系通过互联网技术、物联网技术和信息手段在农牧业中全面综合应用，涵盖了养殖（种植）、屠宰（生产）、加工、仓储、物流及销售等体系。以实现更完备的信息化基础支撑、更透彻的农牧业信息感知、更集中的数据资源、更广泛的互联互通、更深入的智能控制、更贴心的公众服务，进而推动农牧产业链改造升级，从传统人力走向现代智能，由单一营销方式转向突出个性化与差异性营销方式；实现农牧业标准化、精细化、高效化、绿色化发展，推动资源永续利用和农业可持续发展，最终通过资源聚合实现农业新业态。</p>
          <button>申请合作</button>
        </div>
      </div>
    </div>
    <!-- 我们的优势 -->
    <div class="title-advantage"></div>
    <div class="advantage-text">
      <p>帮助“养殖户+养殖企业/合作社”获得更大经济效益，巩固扶贫成果，打造山西地区农牧业可持续发展的生态圈。</p>
      <p>建设贯穿养殖产业的大数据云平台，通过大数据云计算，为参与平台的企业和个人提供精准数据，帮助企业和个人进行决策。</p>
      <p>技术服务、金融，通过技术服务保证经济利益，建立行业标准，把握产品质量；接入金融服务，化解养殖企业和合作社融资难、融资贵难题。</p>
    </div>
    <!-- 申请流程 -->
    <div class="title-condition"></div>
    <div class="condition-container">
      <div class="condition-item" v-for="item in conditionInfo" :key="item.id">
        <h3>{{ item.id }}. {{ item.title }}</h3>
        <p>{{ item.desc }}</p>
        <img :src="item.image" alt="image_tip">
      </div>
    </div>
    <!-- 底部区域 -->
    <Footer />
  </div>
</template>

<script>
import Footer from '@components/Footer'

export default {
  name: 'Business-Cooperation',
  components: {
    Footer
  },
  data () {
    return {
      // 申请流程
      conditionInfo: [
        {
          id: 1,
          title: '填写表单，上传资质',
          desc: '填写表单内容，上传资质进行审核，或者拨打客服电话帮助填写审核。',
          image: require('@assets/img/join_us/business_form.png')
        },
        {
          id: 2,
          title: '系统审核',
          desc: '核实资质，对基本条件进行审核。',
          image: require('@assets/img/join_us/business_examine.png')
        },
        {
          id: 3,
          title: '审核通过',
          desc: '审核通过后平台发消息通知审核成功。',
          image: require('@assets/img/join_us/business_adopt.png')
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.cooperation {
  width: 100%;
  height: 500px;
  background: url('~@assets/img/join_us/business_banner.png') center no-repeat;
  margin: 0 auto;
}

hr {
  width: 300px;
  height: 2px;
  background: #28965e;
  margin-top: 30px;
}

h2.title {
  font-size: 24px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  color: #343434;
  text-align: center;
  line-height: 60px;
  margin-bottom: 18px;
}

p.product-desc {
  font-size: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  color: #666666;
  text-align: center;
  line-height: 36px;
}

.product-show {
  width: 1394px;
  height: 576px;
  background: url('~@assets/img/join_us/business_prd.png') center/ 100% no-repeat;
  margin: 0 auto;
  position: relative;
  margin-top: 42px;

  .apply-for-cooperation {
    width: 795px;
    height: 411px;
    border: 2px solid rgba($color: #26945C, $alpha: 0.73);
    position: absolute;
    top: 65px;
    left: -8px;

    .info {
      width: 795px;
      height: 411px;
      background: rgba(38, 148, 92, 0.73);
      position: absolute;
      top: -16px;
      left: -16px;
      color: white;

      p {
        font-size: 20px;
        font-family: Microsoft YaHei;;
        font-weight: 400;
        line-height: 32px;
        padding: 35px 46px 0px 60px;
        text-indent: 2em;
      }

      button {
        width: 135px;
        height: 49px;
        background: transparent;
        border: 2px solid #FFFFFF;
        margin-top: 21px;
        margin-left: 60px;
      }
    }
  }
}

.title-advantage {
  width: 286px;
  height: 56px;
  background: url('~@assets/img/join_us/title_advantage.png');
  margin: 56px auto 42px;
}

.title-condition {
  width: 248px;
  height: 50px;
  background: url('~@assets/img/join_us/title_condition.png');
  margin: 69px auto 67px;
}

.advantage-text {
  font-size: 14px;
  font-family: Microsoft YaHei;
  font-weight: 400;
  color: #666666;
  text-align: center;
  line-height: 36px;
}

.condition-container {
  display: flex;
  justify-content: center;
  margin-bottom: 250px;

  .condition-item {
    position: relative;
    margin: 0 50px;

    h3 {
      font-size: 20px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #343434;
      line-height: 60px;
    }

    p {
      width: 192px;
      height: 62px;
      font-size: 14px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #343434;
      line-height: 24px;
    }

    img {
      width: 320px;
      height: 86px;
      position: absolute;
      top: 160px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
</style>
