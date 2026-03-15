<template>
  <div class="company-profile">
    <!-- 公司简介头部广告背景 -->
    <div class="company-profile-banner"></div>
    <!-- 简介内容 -->
    <div class="company-profile-content">
      <div class="left">
        <img src="@assets/img/company-profile/img_company.png" alt="company_profile" draggable="false">
      </div>
      <div class="right">
        <img src="@assets/img/company-profile/company_profile.png" alt="company_profile" draggable="false">
        <p class="content">山西牧谷农牧产业链综合服务平台，专注于山西农畜牧产业的资源整合与模式创新。主要以闭环交易为核心，利用物联网、云计算、大数据、区块链等技术，打造从生产流通、种养技术、金融投资到政策对接为一体的多元化综合服务平台，为农牧业产业链中的经营主体提供新型社会化服务。<br /><span></span>平台运营主体山西兆亨信达科技有限公司，成立于2018年10月，是山西兆信集团涉农领域信息化运营的核心支点。公司依托兆信集团聚合的产业链核心资源，凝练出以“牧谷平台”为产业运营抓手的综合服务新模式，旨在为山西农牧产业发展提供新方案，注入新动能！</p>
      </div>
    </div>
    <!-- 公司历程 -->
    <div class="company-history">
      <img src="@assets/img/company-profile/company_history.png" alt="company_history" draggable="false">
      <h4>山西牧谷农牧产业链综合服务平台项目计划投资2.43亿元，分为三个阶段，五年实施完成。</h4>
      <div class="content" v-if="selectTypeId === 1">
        <p style="text-indent: 0;">第一阶段平台雏形期（2020.3 - 2021.9）</p>
        <p>充分调研山西农牧产业链和供应链现状，梳理山西农牧供应链节点，确立符合山西市场环境的运行机制，搭建六大服务系统。与国家行业标准、政策法规进行对接、梳理，逐步完善农牧业标准知识数据库和农牧业标准基因数据库，同时与高等院校、科研机构、行业专家进行对接，完善农牧业专家知识数据库。</p>
        <p>加强太原产品研发中心的产品研发力度，从产业链和供应链节点中寻找突破点，系统性研究解决产业运行中存在的问题。与高校、科研机构和龙头企业共建农牧产业工程技术研究中心，为平台建设提供技术和业务支撑。</p>
        <p>快速建立晋北畜牧运营中心，充分利用大同、朔州畜牧产业基础，快速上量成型，打造区域样板，发挥示范带动效应，形成平台运行商业模式，逐步完善智慧畜牧业体系。稳步创建晋南果品运营中心，结合区域特色农产品特点，形成运营数据，梳理智慧农业体系。</p>
      </div>
      <div class="content" v-else-if="selectTypeId === 2">
        <p style="text-indent: 0;">第二阶段平台成长期（2021.9 - 2023.12）</p>
        <p>在已搭建的六大服务系统的基础上，结合市场运行，逐步完善服务系统功能，创建更符合市场、更贴近用户的平台运行系统。利用农牧业知识库和基因库形成的海量数据和样本，与业务服务系统贯通，实现数据共享。充分利用农牧业专家库为用户提供网上咨询、远程诊断服务，最终形成的诊断资源素材再反补专家库。</p>
        <p>利用太原产品研发中心和农牧产业工程技术研究中心的研发成果，通过平台运行为用户实现减本增效、规避风险、提升品牌价值。最终使太原研发中心和农牧产业工程技术研究中心成为山西农牧产业的聚焦点，形成聚合产业链的能力，为山西农牧业高质量发展提供技术和服务保障。</p>
        <p>创新发展晋北畜牧运营中心，在已成规模的畜牧产业体系基础上，充分利用农牧产业工程技术研究中心的研发成果，探索农业和畜牧业相结合的产业协同发展模式。</p>
        <p>持续创建晋南果品和晋中小杂粮运营中心，完善特色农产品产业平台，优化农产品产业链条，形成特色农副产品集散地，同时利用积累的运营经验和太原产品研发中心共同搭建智慧农业体系。结合我省“南果中粮北肉”、“圳品”等相关政策，成立粤港澳山西特色农副产品贸易中心和一带一路山西农副产品贸易中心，为我省特优农产品打通出口贸易渠道。</p>
      </div>
      <div class="content" v-else>
        <p style="text-indent: 0;">第三阶段平台成熟期（2024.1 - 2025.12）</p>
        <p>结合国内外农牧业行业数据，引入大数据分析、人工智能等先进信息技术，为政府提供的决策依据、为企业发展提供信息支撑、为用户提供技术保障和良好的产销渠道。</p>
        <p>经过平台长期的稳定运营和大量经验积累，聚合产业和生产要素资源，最终构建“农帮牧”“牧助农”互补互助的新模式，打造牧农互惠互利的新业态。</p>
      </div>
      <div class="toggle-content">
        <div
          class="toggle-item"
          v-for="(item, index) in companyHistory"
          :key="item.id"
          :class="{ 'select': item.select }"
          @click="handleClick(index)"
        >
          <div class="icon">
            <i class="iconfont icon-circle"></i>
          </div>
          <p>{{ item.time }}</p>
          <p>{{ item.name }}</p>
        </div>
      </div>
    </div>
    <!-- 企业愿景 -->
    <div class="enterprise-vision">
      <img class="title-line" src="@assets/img/company-profile/enterprise_vision.png" alt="enterprise_vision" draggable="false">
      <div class="vision-container">
        <div class="vision-item" v-for="item in enterpriseVision" :key="item.id">
          <img :src="item.icon" alt="icon">
          <div class="content">{{ item.content }}</div>
        </div>
      </div>
    </div>
    <!-- 底部区域 -->
    <Footer />
  </div>
</template>

<script>
import Footer from '@components/Footer'

export default {
  name: 'Company-Profile',
  components: {
    Footer
  },
  data () {
    return {
      // 公司历程
      companyHistory: [
        {
          id: 1,
          name: '平台雏形期',
          time: '2020.3 - 2021.9',
          select: true
        },
        {
          id: 2,
          name: '平台成长期',
          time: '2021.9 - 2023.12',
          select: false
        },
        {
          id: 3,
          name: '平台成熟期',
          time: '2024.1 - 2025.12',
          select: false
        }
      ],
      // 企业愿景
      enterpriseVision: [
        {
          id: 1,
          icon: require('@assets/img/company-profile/ic_consumer.png'),
          content: '带动贫困地区人口脱贫致富'
        },
        {
          id: 2,
          icon: require('@assets/img/company-profile/ic_farm.png'),
          content: '帮助农业经营主体提质增效'
        },
        {
          id: 3,
          icon: require('@assets/img/company-profile/ic_government.png'),
          content: '成为政策的出口和抓手'
        },
        {
          id: 4,
          icon: require('@assets/img/company-profile/ic_poor.png'),
          content: '为消费者提供安全优质食品'
        }
      ],
      // 选中的类型 ID
      selectTypeId: 1
    }
  },
  methods: {
    handleClick (index) {
      this.companyHistory.map((item) => {
        item.select = false
      })
      this.companyHistory[index].select = true
      this.selectTypeId = this.companyHistory[index].id
    }
  }
}
</script>

<style lang="scss" scoped>
.company-profile-banner {
  width: 100%;
  height: 500px;
  background: url('~@assets/img/company-profile/company_profile_banner.png') center no-repeat;
  margin: 0 auto;
}

.company-profile-content {
  width: 1340px;
  display: flex;
  justify-content: space-between;
  margin: 84px auto 72px;

  .left {
    width: 589px;
    height: 386px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .right {
    width: 634px;

    img {
      width: 430px;
      height: 57px;
      margin-bottom: 57px;
      user-select: none;
    }

    p.content {
      width: 634px;
      height: 230px;
      font-size: 14px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #343434;
      text-indent: 2em;
      line-height: 36px;

      span {
        margin-right: 2em;
      }
    }
  }
}

.company-history {
  width: 100%;
  height: 754px;
  background: url('~@assets/img/company-profile/company_history_bg.png') center no-repeat;
  margin: 0 auto;

  img {
    width: 449px;
    height: 57px;
    display: block;
    margin: 0 auto;
    padding-top: 75px;
    padding-bottom: 30px;
    user-select: none;
  }

  h4 {
    font-size: 16px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    color: #28965E;
    text-align: center;
    line-height: 60px;
    margin-bottom: 35px;
  }

  .content {
    width: 1138px;
    height: 254px;
    margin: 0 auto 85px;

    p {
      font-size: 14px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #343434;
      text-indent: 2em;
      line-height: 40px;
    }
  }

  .toggle-content {
    display: flex;
    justify-content: center;
    align-items: center;

    .toggle-item {
      width: 255px;
      cursor: pointer;

      .icon {
        width: 111px;
        position: relative;
        left: 45%;

        .icon-circle {
          color: #9A9A9A;
          font-size: 25px;
        }

        &::before {
          content: "";
          display: block;
          width: 100%;
          height: 1px;
          background: #DEDEDE;
          position: absolute;
          top: 50%;
          left: -105%;
          transform: translateY(-50%);
        }

        &::after {
          content: "";
          display: block;
          width: 100%;
          height: 1px;
          background: #DEDEDE;
          position: absolute;
          top: 50%;
          right: -26%;
          transform: translateY(-50%);
        }
      }

      p {
        font-size: 16px;
        font-family: Microsoft YaHei;
        font-weight: 400;
        color: #343434;
        text-align: center;
        margin-top: 10px;
      }

      &.select {
        .icon-circle {
          color: #28965E;
        }

        p {
          font-weight: bold;
          color: #28965E;
        }
      }
    }
  }
}

.enterprise-vision {
  height: 469px;

  img.title-line {
    width: 441px;
    height: 55px;
    display: block;
    margin: 0 auto;
    padding-top: 81px;
    padding-bottom: 60px;
    user-select: none;
  }

  .vision-container {
    width: 1200px;
    display: flex;
    justify-content: space-between;
    margin: 0 auto;

    .vision-item {
      width: 270px;
      height: 186px;
      background: #F3F6FB;
      border-radius: 10px;
      display: flex;
      justify-content: space-around;
      align-items: center;

      img {
        width: 53px;
        height: 53px;
        margin-left: 20px;
      }

      .content {
        width: 103px;
        font-size: 16px;
        color: #343434;
        line-height: 32px;
      }
    }
  }
}
</style>
