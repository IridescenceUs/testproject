<template>
  <div class="farming-news">
    <div class="farming-news-title">
      <img src="@assets/img/home/farming_news.png" alt="农牧新闻" draggable="false">
    </div>
    <div class="farming-news-container">
      <div
        class="container-item"
        v-for="item in farmingNews"
        :key="item.id"
        @click="jumpDetails(item)"
      >
        <div class="top-image">
          <img :src="item.attached_picture" alt="新闻图片" draggable="false">
        </div>
        <div class="bottom-content">
          <h4 :title="item.title" class="hidden2">{{ item.title }}</h4>
          <div class="news-content hidden3" :title="item.sketch">{{ item.sketch }}</div>
          <h5>{{ item.time }} <span style="float:right;">{{item.type}}</span></h5>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import axios from 'axios'
  import newsImage01 from '@assets/img/home/news_01.png'
  import newsImage02 from '@assets/img/home/news_02.png'
  import newsImage03 from '@assets/img/home/news_03.png'
  import newsImage04 from '@assets/img/home/news_04.png'

  const imgList = [newsImage01, newsImage02, newsImage03, newsImage04]
  const URL = 'http://api.sxmugu.com'
  const IDLIST = [
    {
      id: 2,
      type: '行业资讯'
    }, {
      id: 3,
      type: '公告通知'
    }, {
      id: 4,
      type: '政策信息'
    }, {
      id: 5,
      type: '合作伙伴'
    }
  ]
  export default {
    name: 'Farming-News',
    data() {
      return {
        // 农牧新闻数据
        farmingNews: []
      }
    },
    mounted() {
      this.init()
    },
    methods: {
      // 获取新闻列表的接口
      getList(type) {
        return axios({
          url: URL + '/news/findNewsList/1/1/' + type
        }).then(res => {
          return res.data
        })
      },
      // 初始化
      init() {
        for (let i = 0; i < IDLIST.length; i++) {
          this.getList(IDLIST[i].id).then((res) => {
            let data = res.data
            if (!data.list.length) {
              return
            }
            if (!data.list[0].attached_picture) {
              data.list[0].attached_picture = imgList[i]
            }
            this.farmingNews.push({ ...data.list[0], type: IDLIST[i].type,time: this.dateFormat(data.list[0].update_time) })
          })
        }
      },
      // 新闻跳转
      jumpDetails(data){
        let routeData = this.$router.resolve({
          name:"newsDetails",
          query:{
            id:data.id
          }
        })
        window.open(routeData.href, '_blank');
      },
      // 日期格式化
      dateFormat(date ,fmt="YYYY-mm-dd" ) {
        date = new Date(+date)
        let ret
        const opt = {
          'Y+': date.getFullYear().toString(),        // 年
          'm+': (date.getMonth() + 1).toString(),     // 月
          'd+': date.getDate().toString(),            // 日
          'H+': date.getHours().toString(),           // 时
          'M+': date.getMinutes().toString(),         // 分
          'S+': date.getSeconds().toString()          // 秒
          // 有其他格式化字符需求可以继续添加，必须转化成字符串
        }
        for (let k in opt) {
          ret = new RegExp('(' + k + ')').exec(fmt)
          if (ret) {
            fmt = fmt.replace(ret[1], (ret[1].length == 1) ? (opt[k]) : (opt[k].padStart(ret[1].length, '0')))
          }

        }

        return fmt
      }
    }
  }
</script>

<style lang="scss" scope>
  .farming-news {
    width: 100%;
    height: 520px;
    background: rgb(249, 249, 249);

    .farming-news-title {
      width: 375px;
      height: 56px;
      padding: 30px 0;
      margin: 0 auto;

      img {
        width: 100%;
        height: 100%;
        user-select: none;
      }
    }

    .farming-news-container {
      width: 1400px;
      display: flex;
      justify-content: space-between;
      margin: 0 auto;

      .container-item {
        width: 250px;
        height: 380px;
        background: rgba(255, 255, 255, 1);
        box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.1);
        border-radius: 5px;
        overflow: hidden;
        transition: all 0.5s;
        position: relative;

        &:hover {
          transform: scale(1.02);
          background: rgba(41, 159, 117, 1);
          color: white;
          cursor: pointer;
        }

        .top-image {
          width: 250px;
          height: 190px;

          img {
            width: 100%;
            height: 100%;
            user-select: none;
          }
        }

        .bottom-content {
          text-align: left;
          padding: 20px;

          h4 {
            font-size: 16px;
          }

          .news-content {
            font-size: 12px;
            margin: 12px 0;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 4;
            -webkit-box-orient: vertical;
          }

          h5 {
            font-size: 12px;
            position: absolute;
            box-sizing: border-box;
            bottom: 8px;
            left: 0;
            right: 0;
            padding: 0 20px;
            line-height: 32px;

            span{
              line-height: normal;
              display: inline-block;
              background:  rgba(41, 159, 117, 1);
              color: #fff;
              padding: 6px;
              border-radius: 6px;
            }
          }
        }
      }
    }
  }
</style>
