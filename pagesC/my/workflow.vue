<template>
<view>
	<block >
		<form @submit="subform">
			<view class="apply_box" v-if="!bset.nearby">
				<view class="apply_item">
					<view>分类<text style="color:red"> *</text></view>
					<view>
						<picker @change="cateChange" :value="cindex" :range="cateArr">
							<view class="picker">{{cateArr[cindex]}}</view>
						</picker>
					</view>
				</view>
				<view class="apply_item">
					<view>文案</view>
					<view class="flex-y-center"><input type="text" name="name" :value="info.name" placeholder="请输入文案"></input></view>
				</view>
			</view>
			    <view style="padding:30rpx 0">
					<button  form-type="submit" class="set-btn" :style="'background:linear-gradient(90deg,'+t('color1')+' 0%,rgba('+t('color1rgb')+',0.8) 100%)'">
						下载视频
					</button>
				</view>
			</form>
	</block>
	<dp-tabbar :opt="opt"></dp-tabbar>
	<popmsg ref="popmsg"></popmsg>
	<wxxieyi></wxxieyi>
</view>
</template>

<script>
var app = getApp();
export default {
  data() {
    return {
	show:false,
				opt:{},
				loading:false,
	isload: false,
				menuindex:-1,
				
				pre_url:app.globalData.pre_url,
	datalist: [],
	pagenum: 1,
	cateArr: [],
	cindex: 0,
	clist:[],
	isagree: false,
	showxieyi: false,
				pic:[],
				pics:[],
				zhengming:[],
	info: {},
				bset:{},
	latitude: '',
	longitude: '',
	address:'',
	min_bpic_num:3,
	max_bpic_num:5,
	queue_free_set:[],
	//自定义表单Start
	has_custom:0,
	show_custom_field:false,
	regiondata:'',
	editorFormdata:{},
	test:'',
	formfields:[],
	custom_formdata:[],
	items: [],
	formvaldata:{},
	submitDisabled:false,
	register_forms:[],
	  current: {
	  				poster: 'https://wj.qianaicm.cn/upload/1/20250823/51b79ee69be116daece9eb373ab4f5ee_thumb.png',
	  				name: '商户录音',
	  				author: '暂无',
	  				src: '',
	  			},
	  			audioAction: {
	  				method: 'pause'
	  			}
    };
  },

  onLoad: function (opt) {
		this.opt = app.getopts(opt);
		this.getdata();
  },
	onPullDownRefresh: function () {
		this.getdata();
	},
  methods: {
		getdata: function () {
				var that = this;
				that.loading = true;
				app.get('ApiWorkerLeasing/workflow', {}, function (res) {
					that.loading = false;
					console.log(res)
					var clist = res.clist;
					console.log(clist)
					var cateArr = [];
					var cateArrRatio = [];
					for (var i in clist) {
						cateArr.push(clist[i].description);
					}
					that.clist=clist
					that.cateArr = cateArr;
					that.loaded();
				});
			},
		cateChange: function (e) {
		  this.cindex = e.detail.value;
		},
    subform: function (e) {
      var that = this;
      var info = e.detail.value;
	  console.log(that.clist)
	  info.cid = that.clist[that.cindex].id;
	  //自定义表单end
	  app.showLoading('提交中');
      app.post("ApiWorkerLeasing/addWork", {info: info}, function (res) {
		  console.log(res)
        location.href = res.data;
      });
    },
		uploadFile: function (e) {
			var that = this;
			var idx = e.currentTarget.dataset.idx;
			var tplindex = e.currentTarget.dataset.tplindex;
			var editorFormdata = this.editorFormdata;
			if(!editorFormdata) editorFormdata = [];
			app.chooseFile(function(data){
				
		    that.current.src=data
			console.log(that.current)
			})
		},
		removeimgzdy:function(e){
			var that = this;
			var idx = e.currentTarget.dataset.idx;
			var tplindex = e.currentTarget.dataset.tplindex;
			var field = e.currentTarget.dataset.formidx;
			var editorFormdata = this.editorFormdata;
			if(!editorFormdata) editorFormdata = [];
			editorFormdata[idx] = '';
			that.editorFormdata = editorFormdata
			that.test = Math.random();
			that.formvaldata[field] = '';
		},
  }
}
</script>
<style>
radio{transform: scale(0.6);}
checkbox{transform: scale(0.6);}
.apply_box{ padding:2rpx 24rpx 0 24rpx; background: #fff;margin: 24rpx;border-radius: 10rpx}
.apply_title { background: #fff}
.apply_title .qr_goback{ width:18rpx;height:32rpx; margin-left:24rpx;     margin-top: 34rpx;}
.apply_title .qr_title{ font-size: 36rpx; color: #242424;   font-weight:bold;margin: 0 auto; line-height: 100rpx;}

.apply_item{ line-height: 100rpx; display: flex;justify-content: space-between;border-bottom:1px solid #eee }
.apply_box .apply_item:last-child{ border:none}
.apply_item input{ width: 100%; border: none;color:#111;font-size:28rpx; text-align: right}
.apply_item input::placeholder{ color:#999999}
.apply_item textarea{ width:100%;min-height:200rpx;padding:20rpx 0;border: none;}
.apply_item .upload_pic{ margin:50rpx 0;background: #F3F3F3;width:90rpx;height:90rpx; text-align: center  }
.apply_item .upload_pic image{ width: 32rpx;height: 32rpx; }
.set-btn{width: 90%;margin:0 5%;height:96rpx;line-height:96rpx;border-radius:48rpx;color:#FFFFFF;font-weight:bold;}

.layui-imgbox{margin-right:16rpx;margin-bottom:10rpx;font-size:24rpx;position: relative;}
.layui-imgbox-img{display: block;width:200rpx;height:200rpx;padding:2px;border: #d3d3d3 1px solid;background-color: #f6f6f6;overflow:hidden}
.layui-imgbox-img>image{max-width:100%;}
.layui-imgbox-repeat{position: absolute;display: block;width:32rpx;height:32rpx;line-height:28rpx;right: 2px;bottom:2px;color:#999;font-size:30rpx;background:#fff}
.uploadbtn{position:relative;height:100rpx;width:100rpx}
/* 自定义字段显示 */
/* .dp-form-item{width: 100%;display:flex;align-items: center;border-bottom:1px solid #F0F3F6;padding: 10rpx 0;} */
/* .dp-form-item:last-child{border:0} */
.dp-form-item{ line-height: 100rpx; display: flex;justify-content: space-between;border-bottom:1px solid #eee }
.dp-form-item:last-child{ border:none}
.dp-form-item input{ width: 100%; border: none;color:#111;font-size:28rpx; text-align: right}
.dp-form-item input::placeholder{ color:#999999}
/* .dp-form-item .label{line-height: 50rpx;width:156rpx;margin-right: 10px;flex-shrink:0;text-align: right;color: #666666;font-size: 28rpx;} */
/* .dp-form-item .input{height: 88rpx;line-height: 88rpx;overflow: hidden;flex:1;border-radius:2px;} */
.dp-form-item .textarea{height:180rpx;line-height:40rpx;overflow: hidden;flex:1;border:none;border-radius:2px;padding:8rpx}
.dp-form-item .radio{height: 88rpx;line-height: 88rpx;display:flex;align-items:center}
.dp-form-item .radio2{display:flex;align-items:center;}
.dp-form-item .radio .myradio{margin-right:10rpx;display:inline-block;border:1px solid #aaa;background:#fff;height:32rpx;width:32rpx;border-radius:50%}
.dp-form-item .checkbox{height: 88rpx;line-height: 88rpx;display:flex;align-items:center}
.dp-form-item .checkbox2{display:flex;align-items:center;height: 40rpx;line-height: 40rpx;}
.dp-form-item .checkbox .mycheckbox{margin-right:10rpx;display:inline-block;border:1px solid #aaa;background:#fff;height:32rpx;width:32rpx;border-radius:2px}
.dp-form-item .layui-form-switch{}
.dp-form-item .picker{height: 88rpx;line-height:88rpx;flex:1;}

.dp-form-imgbox{margin-right:16rpx;margin-bottom:10rpx;font-size:24rpx;position: relative;}
.dp-form-imgbox-close{position: absolute;display: block;width:32rpx;height:32rpx;right:-20rpx;top:-25rpx;color:#999;font-size:32rpx;}
.dp-form-imgbox-close .image{width:100%;height:100%}
.dp-form-imgbox-img{display: block;width:200rpx;height:200rpx;padding:2px; margin:2px; border: #d3d3d3 1px solid;background-color: #f6f6f6;overflow:hidden}
.dp-form-imgbox-img>.image{max-width:100%;}
.dp-form-imgbox-repeat{position: absolute;display: block;width:32rpx;height:32rpx;line-height:28rpx;right: 2px;bottom:2px;color:#999;font-size:30rpx;background:#fff}
.dp-form-uploadbtn{position:relative;height:200rpx;width:200rpx}
</style>