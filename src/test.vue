<template>
	<div class="testbox">
    <gmap></gmap>
  </div>
</template>

<script>
  import gmap from '@components/gmap'
  export default {
    name: 'test',
    components:{gmap}
  }
</script>

<style scoped>
.testbox{
  width: 100%;
  height: 500px;
}
</style>
