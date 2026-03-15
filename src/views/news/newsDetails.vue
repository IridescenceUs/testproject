<template>
  <div class="home-container">
    <div class="context">
      <div class="title">{{data.title}}</div>
      <div class="time-source">
        <div class="source">来源: {{data.fieldStr}}</div>
        <div class="time">{{dateFormat(data.updateTime)}}</div>
      </div>
      <div class="main" v-html="data.content">
      </div>
    </div>
    <Footer></Footer>
  </div>
</template>

<script>
  const URL = 'http://api.sxmugu.com'
  import axios  from "axios"
  import Footer from '@components/Footer'
  export default {
    name: 'newsDetails',
    components:{
      Footer
    },
    data(){
      return {
        data:{}
      }
    },
    mounted() {
      this.init();
    },
    methods:{
      getContent(id){
        return axios({
          url: URL + "/news/getNewsNoticeById/" + id
        }).then(res=>{
          return res.data
        })
      },
      init(){
        let id = this.$route.query.id;
        this.getContent(id).then(res=>{
          this.data = res.data
        })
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

<style scoped lang="scss">
.context{
  padding-top: 54px;
  width: 1300px;
  margin: 0 auto;

  .title{
    font-size: 24px;
    font-weight: bold;
    color: #333333;
    text-align: center;
  }

  .time-source{
    margin-top: 42px;
    margin-bottom: 70px;
    font-size: 14px;
    color: #999999;
    display: flex;
    line-height: 18px;
    justify-content: flex-end;
    .source{
      margin-right: 15px;
    }
  }

  .main{
    padding-bottom: 200px;
    & > *{
      margin-bottom: 30px;
    }

    p{
      line-height: 18px;
      font-size: 14px;
      color: #333333;
    }
    img{
      width: 100%;
    }
  }
}
</style>
