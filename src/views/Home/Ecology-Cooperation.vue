<template>
  <div class="ecology-cooperation">
    <div class="ecology-cooperation-title">
      <img src="@assets/img/home/ecology_cooperation.png" alt="生态与合作" draggable="false">
    </div>
    <div class="ecology-cooperation-container">
      <div
        class="ecology-cooperation-item"
        v-for="item in ContainerList"
        :key="item.id"
      >
        <div class="item-left">
          <img :src="item.image" alt="默认图片" draggable="false">
          <img
            class="player-icon"
            v-if="item.video"
            src="@assets/img/home/player_icon.png"
            alt="播放按钮"
            draggable="false"
          >
        </div>
        <div class="item-right">
          <div class="item-right-title">{{ item.title }}</div>
          <div class="item-right-content">{{ item.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Ecology-Cooperation',
  data () {
    return {
      ContainerList: [
        {
            id: 1,
            title: '中国工商银行',
            enName: 'ZHONGGUO GONGSHANG YINHANG',
            content: '中国工商银行成立于1984年1月1日。2005年10月28日，整体改制为股份有限公司。2006年10月27日，成功在上交所和香港联交所同日挂牌上市。将服务作为立行之本，坚持以服务创造价值，向全球810万公司客户和6.5亿多个人客户提供全面的金融产品和服务。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_1.png'),
            left: 'right: -50%;'
          },
          {
            id: 2,
            title: '山西大象农牧集团有限公司',
            enName: 'SHANXI DAXIANG NONGMUJITUAN YOUXIANGONGSI',
            content: '山西大象农牧集团有限公司成立于1998年，总部位于太原市高新技术开发区，是农业产业化国家级重点龙头企业、全国农产品加工业示范企业、全国新农村建设百强示范企业、全国诚信守法乡镇企业、山西省“513”工程省级梯次重点龙头企业,企业产品通过ISO22000：2005食品安全管理体系认证。公司2011年预计销售收入突破30亿元。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_2.png'),
            left: 'left: -300px;'
          },
          {
            id: 3,
            title: '山西长荣科技股份有限公司',
            enName: 'SHANXI CHANGRONG KEJI GUFENYOUXIANGONGSI',
            content: '山西长荣农业科技股份有限公司（以下简称“长荣”）,是一家以生猪育种为主营业务，以种养结合为主要经营方式的生态化农业公司，是山西省首家新三板挂牌农牧公司（股票代码：832479）公司。长荣现为中国畜牧业协会猪业分会副会长单位，国家级畜禽标准化示范场，全国猪联合育种协作组成员单位，中国农业国际合作促进会动物福利国际合作委员会会员单位，山西省猪业协会会长单位，山西省农业产业化龙头企业。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_3.png'),
            left: 'right: -50%;'
          },
          {
            id: 4,
            title: '山西省畜牧业协会',
            enName: 'SHANXISHENG XUMUYEXIEHUI',
            content: '立足行业、企业、产业，深入开展政策解析、信息共享、渠道运营、产销对接和品牌建设，全方位提供第三方服务。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_4.png'),
            left: 'left: -178px;'
          }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.ecology-cooperation {
  width: 100%;
  padding-bottom: 90px;
  background: rgba(250, 250, 250, 1);

  .ecology-cooperation-title {
    width: 657px;
    height: 56px;
    padding: 30px 0;
    margin: 0 auto;

    img {
      width: 100%;
      height: 100%;
      user-select: none;
    }
  }
}

.ecology-cooperation-container {
  width: 1400px;
  margin: 0 auto;
}

.ecology-cooperation-item {
  width: 1400px;
  height: 201px;
  background: rgba(255,255,255,1);
  box-sizing: border-box;
  box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40px 32px;
  margin-bottom: 18px;
  cursor: pointer;
  transition: all 0.5s;

  &:hover {
    transform: scale(1.02);
  }

  .item-left {
    width: 170px;
    height: 120px;
    position: relative;

    img {
      width: 100%;
      height: 100%;
      user-select: none;
    }

    img.player-icon {
      width: 37px;
      height: 37px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }

  .item-right {
    width: 1130px;
    font-family: "PingFang SC";
    text-align: left;
    letter-spacing: 1px;

    .item-right-title {
      font-size: 16px;
      font-weight: bold;
      color: rgba(103,103,103,1);
    }

    .item-right-content {
      font-size: 14px;
      color: rgba(153,153,153,1);
      text-indent: 2em;
      margin-top: 20px;
      line-height: 2em;
    }
  }
}
</style>
