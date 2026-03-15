<template>
  <div class="contact-us">
    <div class="contact-us-title">
      <img
        src="@assets/img/home/contact_us.png"
        alt="联系我们"
        draggable="false"
      />
    </div>
    <div class="map">
      <div class="main">
        <gmap></gmap>
      <div class="mask"></div>
      <div class="map-container">
        <div class="address">{{ address }}</div>
        <div class="information">
          <span>联系电话：{{ telephone }}</span>
          <span>{{ email }}</span>
        </div>
      </div>
      </div>

    </div>
  </div>
</template>

<script>
  import gmap from '@components/gmap'
export default {
  name: 'Home-Contact-Us',
  components:{
    gmap
  },
  data() {
    return {
      address: '山西综改示范区太原学府园区科技街14号3号楼2层',
      telephone: '18636667821, 13935151995',
      email: 'service@sxmugu.com'
    }
  }
}
</script>

<style lang="scss" scoped>
.contact-us {
  width: 100%;
  height: 444px;
  background: url('~@assets/img/home/contact_us_bg.png') center no-repeat;
  position: relative;

  .contact-us-title {
    width: 271px;
    height: 49px;
    padding: 30px 0;
    margin: 0 auto;

    img {
      width: 100%;
      height: 100%;
      user-select: none;
    }
  }

  .map {
    width: 1472px;
    height: 388px;
    background: url('~@assets/img/home/home_bg.png');
    position: absolute;
    bottom: -12%;
    left: 50%;
    transform: translateX(-50%);
    overflow: hidden;

    .main{
      position: relative;
      margin: 45px 18px;
      height: calc(100% - 65px);
      overflow: hidden;
    }

    .mask{
      background: #fff;
      position: absolute;
      width: 50%;
      height: 100%;
      top: 0;
      right: -15%;
      transform: skewX(-45deg);
      box-shadow: 0 0 6px 6px rgba(0,0,0,0.1);
    }

    .map-container {
      position: absolute;
      top: 45%;
      right: 3%;

      .address {
        width: 450px;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding-bottom: 25px;
        border-bottom: 1px solid #ddd;
        padding-right: 10px;
        font-weight: bold;
        font-size: 16px;
        color: #666;

        &::before {
          content: '';
          width: 14px;
          height: 18px;
          display: inline-block;
          background: url('~@assets/img/home/icon/ic_address.png') no-repeat
            center / 100%;
          margin-right: 10px;
        }
      }

      .information {
        display: flex;
        flex-direction: column;
        margin-top: 20px;
        padding-right: 10px;
        text-align: right;
        line-height: 30px;
        font-size: 14px;
        color: #999;
      }
    }
  }
}
</style>
