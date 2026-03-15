<template>
  <div class="company-profile">
    <h2>公司介绍</h2>
    <div class="company-desc" v-html="companyDesc"></div>
    <button @click="$router.push('/Company-Profile')">查看更多</button>
  </div>
</template>

<script>
export default {
  name: 'Company-Profile',
  data() {
    return {
      companyDesc: `
        <p>项目总体建设目标高度概括为“12366 + 混合云”</p>
        <p>即，搭建山西牧谷农牧产业链综合服务平台、构建农业和畜牧业两大产业链体系、完善农牧业三个标准数据库、重构六个维度的服务系统</p>
        <p>赋能六个功能性的运营中心，以及搭设安全稳定运行的公有云和私有云相结合的硬件环境</p>
        <p>通过平台的服务体系和产业进行有机结合，最终形成山西农牧业的新模式、新业态</p>
      `
    }
  }
}
</script>

<style lang="scss" scoped>
.company-profile {
  width: 100%;
  height: 438px;
  background: url('~@assets/img/home/company_profile_bg.png') center no-repeat;
  font-family: 'PingFang SC';
  font-weight: bold;
  color: rgba(255, 255, 255, 1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  h2 {
    font-size: 34px;
  }

  .company-desc {
    font-size: 16px;
    font-weight: normal;
    line-height: 30px;
    margin-top: 50px;
    margin-bottom: 55px;
  }

  button {
    width: 126px;
    height: 42px;
    border: none;
    outline: none;
    background: linear-gradient(
      92deg,
      rgba(29, 155, 110, 1),
      rgba(67, 188, 145, 1),
      rgba(29, 155, 109, 1)
    );
    font-weight: normal;
    border-radius: 6px;
    transition: 0.2s transform;

    &:hover {
      transform: scale(1.02);
      cursor: pointer;
    }

    &:active {
      transform: scale(0.98);
      cursor: pointer;
    }
  }
}
</style>
