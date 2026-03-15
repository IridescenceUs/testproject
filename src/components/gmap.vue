<template>
  <div class="mapBox" id="mapbox"></div>
</template>

<script>
  import AMap from "AMap"
  export default {
    name: 'gmap',
    data(){
      return {
        map:null
      }
    },
    mounted(){
      this.initMap()
    },
    methods:{
      initMap(){
        let lngLat = new AMap.LngLat(112.559905,37.79572,false)
        this.map = new AMap.Map("mapbox",{
          zoom:18,
          resizeEnable:true,
          center:lngLat
        })
        let marker = new AMap.Marker({
          icon:"http://a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-default.png",
          position: lngLat,
           offset: new AMap.Pixel(-13, -30)
        })

        marker.setMap(this.map);

      }
    }
  }
</script>

<style scoped>
.mapBox{
  width: 100%;
  height: 100%;
}
  >>> .amap-icon img, .amap-marker-content img {
    width: 25px;
    height: 34px;
}
</style>
