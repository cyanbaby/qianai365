<template>
  <tlbs-map
    ref="mapRef"
    api-key="C5YBZ-THCKC-DAG2H-AA7T5-7MUIO-QRBI2"
    :center="center"
    :zoom="zoom"
    :control="control"
    @click="onClick"
    @map_inited="onMapInited"
  >
    <tlbs-multi-marker
      ref="markerRef"
      :geometries="geometries"
      :styles="styles"
      :options="options"
    />
    <div class="control-container">
      <button @click.stop="getLayerInstance">
        打印点标记实例
      </button>
    </div>
  </tlbs-map>
</template>
<script>
    export default {
        data() {
            return {
                const mapRef = ref(null);
                const markerRef = ref(null);
                const center = ref({ lat: 39.91799, lng: 116.397027 });
                const zoom = ref(10);
            }
        },
        onLoad() {
        },
        // 从地图选点插件返回后，在页面的onShow生命周期函数中能够调用插件接口，取得选点结果对象
        onShow() {
        },
        onUnload() {
           
        },
        methods: {
				const onClick = (e: Event) => {
				  console.log(e);
				},
				const onMapInited = () => {
				  // 地图加载完成后，可以获取地图实例、点标记实例，调用地图实例、点标记实例方法
				  console.log(this.mapRef.map);
				  console.log(this.mapRef.marker);
				},
				const getLayerInstance = () => {
				  // 可以获取点标记实例，调用点标记实例方法
				  console.log(this.mapRef.marker);
				};
           
        }
    }
</script>

<style>

</style>