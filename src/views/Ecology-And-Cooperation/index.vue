<template>
  <div class="ecology-and-cooperation">
    <div class="ecology-and-cooperation-banner"></div>
    <!-- 生态链 -->
    <div class="ecological-chain">
      <div
        class="ecological-chain-item"
        v-for="item in ecologicalChain"
        :key="item.id"
      >
        <div class="icon" :style="`background-color: ${item.background}`">
          <img :src="item.icon" alt="icon" draggable="false"/>
        </div>
        <div class="info">
          <div class="name">{{ item.name }}</div>
          <div class="desc">{{ item.desc }}</div>
        </div>
      </div>
    </div>
    <!-- 合作企业 -->
    <div class="title-line">
      <img
        src="@assets/img/ecology_and_cooperation/cooperative_enterprise.png"
        alt="cooperative_enterprise"
      />
    </div>
    <div
      class="cooperative-enterprise"
      v-for="(item, index) in cooperativeEnterprise"
      :key="item.id"
    >
      <!-- 为偶数的时候，起始为 0 -->
      <template v-if="index % 2 === 0">
        <div class="icon-name">
          <div class="icon">{{ '0' + item.id }}</div>
          <div class="name" :style="item.left">
            <p class="cn-name">{{ item.name }}</p>
            <p class="en-name">{{ item.enName }}</p>
          </div>
        </div>
        <div class="desc-info" :style="`background: url(${ item.image })`">
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
      </template>

      <!-- 为奇数的时候，起始为 1 -->
      <template v-else>
        <div class="desc-info" :style="`background: url(${ item.image })`">
          <div class="desc">
            {{ item.desc }}
          </div>
        </div>
        <div class="icon-name">
          <div class="icon">{{ '0' + item.id }}</div>
          <div class="name" :style="item.left">
            <p class="cn-name">{{ item.name }}</p>
            <p class="en-name">{{ item.enName }}</p>
          </div>
        </div>
      </template>


    </div>
    <!-- 合作企业 -->
    <div class="title-line">
      <img
        src="@assets/img/ecology_and_cooperation/more_cooperation.png"
        alt="cooperative_enterprise"
        style="width: auto;"
      />
    </div>

    <div class="more">
      <template v-for="(item,index) in moreList">
        <a class="item" :href="item.href" :key="index" target="_blank">
          <img
            :src="item.imgUrl"
            alt="" >
        </a>
      </template>

      </div>
    <Footer/>
  </div>
</template>

<script>
  import Footer from '@components/Footer'

  export default {
    name: 'Ecology-And-Cooperation',
    components: {
      Footer
    },
    data() {
      return {
        // 生态链
        ecologicalChain: [
          {
            id: 1,
            icon: require('@assets/img/ecology_and_cooperation/ic_finance.png'),
            name: '金融合作',
            desc: '以金融合作为依托，改善农业信息化支付环境，着力解决农业贷款难题，形成金融服务对于农业产业整合与产业升级的有效促进。',
            background: '#AC96FB'
          },
          {
            id: 2,
            icon: require('@assets/img/ecology_and_cooperation/ic_industrial_chain.png'),
            name: '产业链合作',
            desc: '以产业链为纽带，将农牧产业链中的生产、供应链、渠道、营销等环节业务数据化和信息化，服务产业链，提升产业链效率。',
            background: '#66CAA0'
          },
          {
            id: 3,
            icon: require('@assets/img/ecology_and_cooperation/ic_platform.png'),
            name: '平台合作',
            desc:
              '以平台信息化为目标，建立起由“云”和“端”共同组成的服务系统，“云”是服务集中发出的地方，“端”是服务接收和受理的地方。',
            background: '#E16070'
          },
          {
            id: 4,
            icon: require('@assets/img/ecology_and_cooperation/ic_association.png'),
            name: '协会合作',
            desc: '以农牧协会为基础，鼓励加强农牧协会和平台建设之间的交流，协会为平台建设提供充足的信息和资源，平台为协会提供农牧大数据支持。',
            background: '#60A0F4'
          }
        ],
        // 合作企业
        cooperativeEnterprise: [
          {
            id: 1,
            name: '中国工商银行',
            enName: 'ZHONGGUO GONGSHANG YINHANG',
            desc: '中国工商银行成立于1984年1月1日。2005年10月28日，整体改制为股份有限公司。2006年10月27日，成功在上交所和香港联交所同日挂牌上市。将服务作为立行之本，坚持以服务创造价值，向全球810万公司客户和6.5亿多个人客户提供全面的金融产品和服务。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_1.png'),
            left: 'right: -50%;'
          },
          {
            id: 2,
            name: '山西大象农牧集团有限公司',
            enName: 'SHANXI DAXIANG NONGMUJITUAN YOUXIANGONGSI',
            desc: '山西大象农牧集团有限公司成立于1998年，总部位于太原市高新技术开发区，是农业产业化国家级重点龙头企业、全国农产品加工业示范企业、全国新农村建设百强示范企业、全国诚信守法乡镇企业、山西省“513”工程省级梯次重点龙头企业,企业产品通过ISO22000：2005食品安全管理体系认证。公司2011年预计销售收入突破30亿元。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_2.png'),
            left: 'left: -300px;'
          },
          {
            id: 3,
            name: '山西长荣科技股份有限公司',
            enName: 'SHANXI CHANGRONG KEJI GUFENYOUXIANGONGSI',
            desc: '山西长荣农业科技股份有限公司（以下简称“长荣”）,是一家以生猪育种为主营业务，以种养结合为主要经营方式的生态化农业公司，是山西省首家新三板挂牌农牧公司（股票代码：832479）公司。长荣现为中国畜牧业协会猪业分会副会长单位，国家级畜禽标准化示范场，全国猪联合育种协作组成员单位，中国农业国际合作促进会动物福利国际合作委员会会员单位，山西省猪业协会会长单位，山西省农业产业化龙头企业。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_3.png'),
            left: 'right: -50%;'
          },
          {
            id: 4,
            name: '山西省畜牧业协会',
            enName: 'SHANXISHENG XUMUYEXIEHUI',
            desc: '立足行业、企业、产业，深入开展政策解析、信息共享、渠道运营、产销对接和品牌建设，全方位提供第三方服务。',
            image: require('@assets/img/ecology_and_cooperation/img_enterprise_4.png'),
            left: 'left: -178px;'
          }
        ],
        // 更多合作
        moreList: [
          {
            imgUrl: require('@assets/img/ecology_and_cooperation/logo1.png'),
            href: 'http://www.icbc.com.cn/icbc/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo2.png'),
            href: 'http://www.abchina.com/cn/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo3.png'),
            href: 'http://www.ccb.com/cn/home/indexv3.html'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo4.png'),
            href: 'http://www.adbc.com.cn/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo5.png'),
            href: 'https://www.chinacoal-ins.com/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo6.png'),
            href: 'https://www.chinalife.com.cn/chinalife/index/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo7.png'),
            href: 'http://www.zhengbang.com/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo8.png'),
            href: 'https://www.wens.com.cn/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo9.png'),
            href: 'http://www.sxdxnm.com/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo10.png'),
            href: 'http://www.east-mind.com/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo11.png'),
            href: 'http://www.sxwntx.cn/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo12.png'),
            href: 'http://www.sxcrnk.com/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo13.png'),
            href: 'javascript:void(0);'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo14.png'),
            href: 'http://nynct.shanxi.gov.cn/nytwzq/sydw/snyygzx/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo15.png'),
            href: 'http://www.sxavfu.cn/'
          },{
            imgUrl: require('@assets/img/ecology_and_cooperation/logo16.png'),
            href: 'https://www.sxau.edu.cn/'
          }
        ]
      }
    }
  }
</script>

<style lang="scss" scoped>
  .ecology-and-cooperation-banner {
    width: 100%;
    height: 500px;
    background: url('~@assets/img/ecology_and_cooperation/cooperation_banner.png') center no-repeat;
    margin: 0 auto;
  }

  .ecological-chain {
    width: 1333px;
    display: flex;
    justify-content: space-between;
    margin: 64px auto 80px;

    .ecological-chain-item {
      position: relative;

      .icon {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);

        img {
          width: 35px;
          height: 35px;
          user-select: none;
        }
      }

      .info {
        width: 290px;
        height: 180px;
        background: #f4f4f4;
        border-radius: 5px;
        transition: 0.6s;
        padding-top: 50px;
        box-sizing: border-box;
        cursor: default;

        &:hover {
          box-shadow: 1px 7px 16px 0px rgba(61, 61, 61, 0.23);
        }

        .name {
          font-size: 16px;
          font-weight: 400;
          color: #343434;
          text-align: center;
        }

        .desc {
          font-size: 12px;
          font-weight: 400;
          color: #666666;
          width: 252px;
          line-height: 24px;
          margin: 10px auto 0;
        }
      }
    }
  }

  .title-line {
    display: flex;
    justify-content: center;

    img {
      width: 600px;
      height: 56px;
    }
  }

  .cooperative-enterprise {
    width: 1333px;
    display: flex;
    justify-content: space-between;
    margin: 58px auto 100px;

    .icon-name {
      width: 302px;
      height: 349px;
      background: url('~@assets/img/ecology_and_cooperation/polygon.png') center center / 100% no-repeat;
      position: relative;

      .icon {
        font-size: 50px;
        font-family: Microsoft YaHei;
        font-weight: bold;
        font-style: italic;
        color: #FFE065;
        line-height: 72px;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-100%, -50%);
      }

      .name {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1;
        font-weight: bold;
        color: #666666;

        .cn-name {
          font-size: 18px;
          text-align: center;
        }

        .en-name {
          font-size: 12px;
          transform: scale(0.9);
        }
      }
    }

    .desc-info {
      width: 614px;
      height: 404px;
      position: relative;
      border-radius: 6px;

      &:hover {
        box-shadow: 1px 7px 16px 0px rgba(61, 61, 61, 0.23);
      }

      .desc {
        width: 558px;
        background: #FFFFFF;
        box-shadow: 1px 7px 16px 0px rgba(61, 61, 61, 0.23);
        border-radius: 6px;
        position: absolute;
        top: 50%;
        right: -68px;
        transform: translateY(-50%);
        padding: 47px 62px;
        box-sizing: border-box;
        font-size: 14px;
        line-height: 36px;
        color: #343434;
      }
    }
  }

  .more {
    width: 1333px;
    margin: 0 auto;
    padding-bottom: 80px;
    margin-top: 50px;
    & .item{
      width: 24%;
      height: 154px;
      display: inline-block;
      box-shadow: 0 0 6px 0px rgba(0,0,0,0.2);
        margin-right: 1.333333%;
      margin-bottom: 40px;

      &:nth-child(4n){
        margin-right: 0;
      }

      img{
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }
  }
</style>
