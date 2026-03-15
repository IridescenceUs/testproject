// vue.config.js
const path = require('path')
// 加载路径
const resolve = dir => path.join(__dirname, dir)
// 开发环境
const IS_DEV = process.env.VUE_APP_ENV === 'DEV'
// 生产环境
const IS_PROD = process.env.VUE_APP_ENV === 'PROD'

module.exports = {
  // 公共路径
  publicPath: '/',
  // 'dist', 生产环境构建文件的目录
  outputDir: process.env.VUE_APP_OUTPUT,
  // 相对于outputDir的静态资源(js、css、img、fonts)目录
  assetsDir: './static',
  // 相对于打包路径index.html的路径
  indexPath: 'index.html',
  // dist 目录的静态资源的文件名多会追加上 hash 值
  filenameHashing: true,
  // 是否在开发环境下通过 eslint-loader 在每次保存时 lint 代码
  lintOnSave: false,
  // 如果你不需要生产环境的 source map，可以将其设置为 false 以加速生产环境构建。
  productionSourceMap: !IS_PROD,
  configureWebpack:{
    externals:{
        AMap:"AMap"
      }
  },

  // 接收一个基于 webpack-chain 的 ChainableConfig 实例
  // 允许对内部的 webpack 配置进行更细粒度的修改
  chainWebpack: config => {
    // 添加别名
    config.resolve.alias
      .set('@', resolve('src'))
      .set('@api', resolve('src/api'))
      .set('@assets', resolve('src/assets'))
      .set('@components', resolve('src/components'))
      .set('@views', resolve('src/views'))
      .set('@store', resolve('src/store'))
      .set('@utils', resolve('src/utils'))

    // 生产环境
    config.when(IS_PROD, config => {
      // 通过 externals 加载外部 CDN 资源
      config.set('externals', {
        Vue: 'Vue',
        'vue-router': 'VueRouter',
        vuex: 'Vuex',
        swiper: 'Swiper',
        echarts: 'echarts',
        'element-ui': 'ELEMENT'
      })

      // 生产环境的 isProd 为 true
      config.plugin('html').tap(args => {
        args[0].isProd = true
        return args
      })
    })

    // 开发环境
    config.when(IS_DEV, config => {
      // 开发模式的 isProd 为 false
      config.plugin('html').tap(args => {
        args[0].isProd = false
        return args
      })
    })
  },
  // css 配置相关
  css: {
    // 开启 CSS source maps
    sourceMap: !IS_PROD,
    sourceMap: true,
    loaderOptions: {
      sass: {
        prependData: '@import \'~@assets/styles/variable.scss\';'
      }
    }
  },
  // webpack-dev-server 相关配置
  devServer: {
    port: 8080, // 指定要监听请求的端口号
    open: true // 告诉 dev-server 在 server 启动后打开浏览器
  }
}
