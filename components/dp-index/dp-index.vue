<template>
			<view class="dp-index index-content">
				<view class="index-content-header">
					<!-- <u-status-bar></u-status-bar> -->
					<view class="index-content-header-tabs" v-if="tlist.length">
						<u-tabs :inactiveStyle="{color:'#fff'}" :activeStyle="{color:'#fff',fontSize:'17px'}" lineColor="#fff" @click="click" :list="tlist"></u-tabs>
						<view class="index-content-header-tabs-right" @click="clickM">
							<image class="index-content-header-tabs-right-bg" mode="widthFix" :src="changeImageSrc(pre_url+'/static/taobao/static/img/index-content-header-tabs-right-1.png')"></image>
							<image class="index-content-header-tabs-right-text" mode="heightFix" :src="changeImageSrc(pre_url+'/static/taobao/static/img/index-content-header-tabs-right-2.png')"></image>
						</view>
					</view>
					<view class="index-content-header-search">
						<u-search v-model="keyword" 
						color="#333" borderColor="#c12a35" :clearabled="false"
						searchIconColor="#c12a35" bgColor="#fff" 
						shape="square" placeholder="眼药水千爱自营" searchIcon="scan" 
						:actionStyle="{
							position: 'absolute',
							right: '10px',
							paddingRight: '6px',
							lineHeight: '34px',
							color: '#d12230'}" 
						@search="handleGoodsSearch"
						@custom="handleGoodsSearch"></u-search>
						<!-- 组件文档https://uviewui.com/components/search.html -->
					</view>
					<view class="index-content-header-types">
						<view class="index-content-header-types-item"  :class="{'active': typeIndex == 0}" @click="cclick(0,data[6].hrefurl)">
							<view class="index-content-header-types-item-icon">
								<image class="index-content-header-types-item-icon-img" mode="aspectFit" :src="pre_url+'/static/taobao/static/img/index-content-header-types-item-icon-img-1.png'"></image>
							</view>
							<view class="index-content-header-types-item-text">{{data[6].name}}</view>
						</view>
						<view class="index-content-header-types-item" :class="{'active': typeIndex == 1}" @click="cclick(1,data[7].hrefurl)">
							<view class="index-content-header-types-item-icon">
								<image class="index-content-header-types-item-icon-img" mode="aspectFit" :src="pre_url+'/static/taobao/static/img/index-content-header-types-item-icon-img-2.png'"></image>
							</view>
							<view class="index-content-header-types-item-text">{{data[7].name}}</view>
						</view>
						<view class="index-content-header-types-item" :class="{'active': typeIndex == 2}" @click="cclick(2,data[8].hrefurl)">
							<view class="index-content-header-types-item-icon">
								<image class="index-content-header-types-item-icon-img" mode="aspectFit" :src="pre_url+'/static/taobao/static/img/index-content-header-types-item-icon-img-3.png'"></image>
							</view>
							<view class="index-content-header-types-item-text">{{data[8].name}}</view>
						</view>
						<view class="index-content-header-types-item" :class="{'active': typeIndex == 3}" @click="cclick(3,data[9].hrefurl)">
							<view class="index-content-header-types-item-icon">
								<image class="index-content-header-types-item-icon-img" mode="aspectFit" :src="pre_url+'/static/taobao/static/img/index-content-header-types-item-icon-img-4.png'"></image>
							</view>
							<view class="index-content-header-types-item-text">{{data[9].name}}</view>
						</view>
						<view class="index-content-header-types-item" :class="{'active': typeIndex == 4}" @click="cclick(4,data[10].hrefurl)">
							<view class="index-content-header-types-item-icon">
								<image class="index-content-header-types-item-icon-img" mode="aspectFit" :src="pre_url+'/static/taobao/static/img/index-content-header-types-item-icon-img-5.png'"></image>
							</view>
							<view class="index-content-header-types-item-text">{{data[10].name}}</view>
						</view>
						<view style="clear: both;"></view>
						<view class="index-content-header-types-bg" >
							<image class="index-content-header-types-bg-img" mode="widthFix" :src="`${pre_url}/static/taobao/static/img/index-content-header-types-${typeIndex+1}.png`"></image>
						</view>
					</view>
				</view>
				
				<view style="height: 10px;background-color: #fff;"></view>

				<!-- <view>
					<navigator url="/pagesExt/my/levelinfo"><view>/pagesExt/my/levelinfo</view></navigator>
					<navigator url="/pagesExt/my/starscout"><view>/pagesExt/my/starscout</view></navigator>
					<navigator url="/pagesExt/my/membercenter"><view>/pagesExt/my/membercenter</view></navigator>
				</view> -->
				
				<view class="index-content-banner">
					<image class="index-content-banner-img" mode="widthFix" @click="cclick(1,data[11].hrefurl)" :src="pre_url+'/static/taobao/static/img/index-content-banner.png'"></image>
					<view class="index-content-banner-tabs" v-if="blist.length">
						<u-sticky bgColor="#eeedf3">
							<u-tabs lineColor="#191917" :activeStyle="{color:'#191917',fontWeight:'bold'}" scrollable :list="blist" @click="clickB"></u-tabs>
						</u-sticky>
					</view>
				</view>
				
				<view class="index-content-three">
					<u-row gutter="10">
							<u-col span="4" v-if="datalist3[0]">
								<view class="index-content-three-item" @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist3[0]['id']">
									<view class="index-content-three-item-name">
										千爱优选
									</view>
									<view class="index-content-three-item-icon">
										<image class="index-content-three-item-icon-img" mode="heightFix" :src="datalist3[0]['pic']"></image>
									</view>
									<view class="index-content-three-item-price">
										<u-button
										    color="linear-gradient(135deg, #f3ba0d, #f30a0a)"
										    size="mini"
										    :customStyle="{ borderRadius: '5px', pointerEvents: 'none' }">
										    <text style="color: #fff;font-size: 12px;">{{'￥'+datalist3[0]['sell_price']}}</text>
										</u-button>
									</view>
								</view>
							</u-col>
							<u-col span="4" v-if="datalist3[1]">
								<view class="index-content-three-item" @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist3[1]['id']">
									<view class="index-content-three-item-name">
										百亿补贴
									</view>
									<view class="index-content-three-item-icon">
										<image class="index-content-three-item-icon-img" mode="heightFix" :src="datalist3[1]['pic']"></image>
									</view>
									<view class="index-content-three-item-price">
										<u-button
											color="linear-gradient(135deg, #f3ba0d, #f30a0a)"
											size="mini"
											:customStyle="{ borderRadius: '5px', pointerEvents: 'none' }">
											<text style="color: #fff;font-size: 12px;">{{'￥'+datalist3[1]['sell_price']}}</text>
										</u-button>
									</view>
								</view>
							</u-col>
							<u-col span="4" v-if="datalist3[2]">
								<view class="index-content-three-item" @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist3[2]['id']">
									<view class="index-content-three-item-name">
										千爱秒杀
									</view>
									<view class="index-content-three-item-icon">
										<image class="index-content-three-item-icon-img" mode="heightFix" :src="datalist3[2]['pic']"></image>
									</view>
									<view class="index-content-three-item-price">
										<u-button
											color="linear-gradient(135deg, #f3ba0d, #f30a0a)"
											size="mini"
											:customStyle="{ borderRadius: '5px', pointerEvents: 'none' }">
											<text style="color: #fff;font-size: 12px;">{{'￥'+datalist3[2]['sell_price']}}</text>
										</u-button>
									</view>
								</view>
							</u-col>
					</u-row>
				</view>
				
				
				<view class="index-content-card">
					<view class="index-content-card-title">
						<view class="index-content-card-title-item" >
							<image class="index-content-card-title-item-logo" mode="heightFix" :src="pre_url+'/static/taobao/static/img/index-content-card-title-item-logo.png'"></image>
							<view class="index-content-card-title-item-title">
								券后低至<text class="big">6.6</text>折起
							</view>
						</view>
						<view class="index-content-card-title-item" @click="goto" :data-url="data_url">
							<image class="index-content-card-title-item-go" mode="heightFix" :src="pre_url+'/static/taobao/static/img/index-content-card-title-item-go.png'"></image>
						</view>
					</view>
					<view class="index-content-card-boxs">
						<u-row gutter="5">
							<u-col span="6" v-if="datalist2[0]">
								<image class="index-content-card-boxs-img" mode="widthFix" 
								 @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist2[0]['id']"
								:src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-1.png'"></image>
							</u-col>
							<u-col span="6" v-if="datalist2[1]">
								<image @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist2[1]['id']" class="index-content-card-boxs-img" mode="widthFix" :src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-2.png'"></image>
							</u-col>
						</u-row>
						<view style="height: 5px;"></view>
						<u-row gutter="5">
							<u-col span="3" v-if="datalist1[0]">
								<image @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist1[0]['id']" class="index-content-card-boxs-img2" mode="aspectFill" :src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-3.jpg'"></image>
								<!-- 直播间 -->
								<view class="index-content-card-boxs-live">
									<view class="index-content-card-boxs-live-red">
										500万优惠券
									</view>
									<view class="index-content-card-boxs-live-name">
										悠悠
									</view>
								</view>
							</u-col>
							<u-col span="3" v-if="datalist1[1]">
								<image @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist1[1]['id']" class="index-content-card-boxs-img2" mode="aspectFill" :src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-4.png'"></image>
							</u-col>
							<u-col span="3" v-if="datalist1[2]">
								<image @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist1[2]['id']" class="index-content-card-boxs-img2" mode="aspectFill" :src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-5.png'"></image>
							</u-col>
							<u-col span="3" v-if="datalist1[3]">
								<image @click="goto" :data-url="'/pagesZ/shop/product?id='+datalist1[3]['id']" class="index-content-card-boxs-img2" mode="aspectFill" :src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-6.png'"></image>
							</u-col>
						</u-row>
					</view>
					
				</view>	
				<view class="index-content-card1">
				<dp-product-item  :data="datalist" ></dp-product-item>
				</view>	
			</view>
</template>
<script>
var app = getApp();
	export default {
		options: {
			styleIsolation: 'shared' // 小程序允许样式穿透
		},
		name:"dp-index",
		data() {
			return {
				keyword:'',
				tlist:[],
				blist:[],
				pre_url:app.globalData.pre_url,
				opt:{},
				data_url:"",
				typeIndex: 0,
				pagenum: 1,
				datalist:[],
				datalist3: [],
				datalist2: [],
				datalist1: [],
				history_list: [],
				history_show: false,
				order: '',
							field:'',
				oldcid: "",
				catchecid: "",
				catchegid: "",
				cid: "",
				gid: '',
							cid2:'',
				oldcid2: "",
				catchecid2: "",
				clist: [],
				clist2: [],
				glist: [],
				paramlist:[],
				catcheparams:{},
				proparams:{},
			};
		},
		mounted() {
			this.tlist=[
				this.data[0],
				this.data[1],
				this.data[2],
				this.data[3],
				// this.data[4],
				// this.data[5]
				]
			this.blist=[
				this.data[12],
				this.data[13],
				this.data[14],
				this.data[15],
				this.data[16],
				this.data[17],
				// this.data[5]
				]
				this.keyword=this.data[5].name
				//this.opt.cid=this.data[12].hrefurl.split("=")[1]
				this.clickB(this.data[12])
			},
		props: {
					params:{},
					data: {
						default: [{},{},{},{},{},{},{}]
					}
				},
		methods:{
			handleCancel(){},
			handleGoodsSearch(value){
				console.log("search...",value)
						app.goto(this.data[5].hrefurl);	
			},
			click(e){
				console.log(e)
				app.goto(e.hrefurl);
			},
			clickB(e){
				this.data_url=e.hrefurl
				this.opt.cid=e.hrefurl.split("=")[1]
				this.datalist=[]
				this.getprolists()
				this.getprolist(3,3)
				this.getprolist(2,2)
				this.getprolist(1,4)
			},
			clickM(){
				
				app.goto(this.data[4].hrefurl);
			},
			cclick(i,e){
				this.typeIndex=i
				console.log("ok...",e)
				app.goto(e);
			},
			
					getprolist: function (gid,num) {
					  var that = this;
					  var order = that.order;
					  var gid = gid;
					  var cid = that.opt.cid;
					  app.post('ApiShop/getprolist',{pagenum: 1,pernum:num,order: order,gid: gid,cid: cid}, function (res) {
						if(gid==3){
						 that.datalist3 = res.data;	
						}		
					   if(gid==2){
					    that.datalist2 = res.data;	
					   }
					   if(gid==1){
					    that.datalist1 = res.data;	
					   }
					      console.log(that.datalist,"that.datalist")
					  });
					},
			getprolists: function () {
			  var that = this;
			  var order = that.order;
			  var gid = gid;
			  var cid = that.opt.cid;
			  var pagenum=that.pagenum
			  
			  app.post('ApiShop/getprolist',{pagenum: pagenum,order: order,gid: gid,cid: cid}, function (res) {
				 that.datalist = res.data;	
			   
			  });
			},
		}
	}
</script>
<style lang="scss">
	// @import "./location.css";

	.pageContainer {
		position: absolute;
		width: 100%;
		/* #ifndef MP-ALIPAY */
		height: auto;
		/* #endif */
		/* #ifdef MP-ALIPAY */
		height: 100%;
		/* #endif */

	}
	
	.index-content-card1{
    margin: 0 10px 10px;
	    border-radius: 6px;
   // padding: 5px;
    }

	.topR {
		flex: 1;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
		overflow: hidden;
		color: #666;
	}

	.topR .btn-text {
		margin: 0 10rpx;
		color: #333;
	}

	.follow_topbar {
		height: 88rpx;
		width: 100%;
		max-width: 640px;
		background: rgba(0, 0, 0, 0.8);
		position: fixed;
		top: 0;
		z-index: 13;
	}

	.follow_topbar .headimg {
		height: 64rpx;
		width: 64rpx;
		margin: 6px;
		float: left;
	}

	.follow_topbar .headimg image {
		height: 64rpx;
		width: 64rpx;
	}

	.follow_topbar .info {
		height: 56rpx;
		padding: 16rpx 0;
	}

	.follow_topbar .info .i {
		height: 28rpx;
		line-height: 28rpx;
		color: #ccc;
		font-size: 24rpx;
	}

	.follow_topbar .info {
		height: 80rpx;
		float: left;
	}

	.follow_topbar .sub {
		height: 48rpx;
		width: auto;
		background: #FC4343;
		padding: 0 20rpx;
		margin: 20rpx 16rpx 20rpx 0;
		float: right;
		font-size: 24rpx;
		color: #fff;
		line-height: 52rpx;
		border-radius: 6rpx;
	}

	.qrcodebox {
		background: #fff;
		padding: 50rpx;
		position: relative;
		border-radius: 20rpx
	}

	.qrcodebox .img {
		width: 400rpx;
		height: 400rpx
	}

	.qrcodebox .txt {
		color: #666;
		margin-top: 20rpx;
		font-size: 26rpx;
		text-align: center
	}

	.qrcodebox .close {
		width: 50rpx;
		height: 50rpx;
		position: absolute;
		bottom: -100rpx;
		left: 50%;
		margin-left: -25rpx;
		border: 1px solid rgba(255, 255, 255, 0.6);
		border-radius: 50%;
		padding: 8rpx
	}

	.bobaobox {
		position: fixed;
		top: calc(var(--window-top) + 180rpx);
		left: 20rpx;
		z-index: 10;
		background: rgba(0, 0, 0, 0.6);
		border-radius: 30rpx;
		color: #fff;
		padding: 0 10rpx
	}

	.bobaobox_bottom {
		position: fixed;
		bottom: calc(env(safe-area-inset-bottom) + 150rpx);
		left: 0;
		right: 0;
		width: 470rpx;
		margin: 0 auto;
		z-index: 10;
		background: rgba(0, 0, 0, 0.6);
		border-radius: 30rpx;
		color: #fff;
		padding: 0 10rpx
	}

	@supports (bottom: env(safe-area-inset-bottom)) {
		.bobaobox_bottom {
			position: fixed;
			bottom: calc(env(safe-area-inset-bottom) + 150rpx);
			left: 0;
			right: 0;
			width: 470rpx;
			margin: 0 auto;
			z-index: 10;
			background: rgba(0, 0, 0, 0.6);
			border-radius: 30rpx;
			color: #fff;
			padding: 0 10rpx
		}
	}

	.navigation {
		width: 100%;
		background: #fff;
		position: fixed;
		z-index: 99;
		padding-bottom: 10px
	}

	.navcontent {
		display: flex;
		align-items: center;
		padding-left: 10px
	}

	.navcontent .topinfo {
		display: flex;
		align-items: center;
	}

	.navcontent .topinfoicon {
		width: 17px;
		height: 17px;
		border-radius: 4px
	}

	.navcontent .topinfotxt {
		margin-left: 6px;
		font-size: 14px;
		font-weight: 600;
		max-width: 70px;
		text-overflow: ellipsis;
		white-space: nowrap;
		overflow: hidden;
	}

	.navcontent .topsearch {
		height: 32px;
		background: #f2f2f2;
		border-radius: 16px;
		color: #232323;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 14px;
		flex: 1;
		margin-left: 12rpx;
	}

	.navcontent .topsearch image {
		width: 14px;
		height: 15px;
		margin-right: 6px
	}

	.limitText {
		flex: 1;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
		overflow: hidden;
		color: #666;
	}

	.agent-card {
		height: auto;
		position: relative;
		color: #333;
		background-color: #fff;
		margin: 0 20rpx 10rpx;
		font-size: 24rpx;
		border-radius: 0 10rpx 10rpx 10rpx;
		overflow: hidden;
		box-shadow: 0 0 8rpx 0px rgba(0,0,0,0.3);
	}

	.agent-card .row1 {
		padding: 20rpx 10rpx 20rpx 20rpx;
	}

	.agent-card .logo {
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
	}

	.agent-card .text {
		flex: 1;
		margin-left: 20rpx;
		color: #666;
		line-height: 180%;
	}

	.agent-card .right {
		align-items: center;
		padding-right: 10rpx;
	}

	.agent-card .title {
		color: #333;
		font-weight: bold;
		font-size: 32rpx;
	}

	.agent-card .btn {
		position: absolute;
		right: -100rpx;
		padding: 0 14rpx;
		top: 0;
		border: 1px solid #B6C26E;
		border-radius: 10rpx;
		color: #B6C26E;
	}

	.agent-card .img {
		margin-right: 6rpx;
		width: 30rpx;
		height: 30rpx
	}

	.agent-card .img2 {
		width: 32rpx;
		height: 32rpx
	}

	.grey-text {
		color: #999;
		font-weight: normal;
	}

	.agent-card-b view {
		line-height: 72rpx;
		font-size: 28rpx;
		color: #444;
		width: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
	}

	.agent-card-b view:first-child::after {
		content: '';
		width: 1px;
		height: 28rpx;
		border-right: 1px solid #444;
		position: absolute;
		right: 0;
	}

	/* 多商户切换 */
	.header {
		position: relative;
		padding: 30rpx;
	}

	.header_title {
		color: #333;
		font-weight: 700;
		font-size: 35rpx;
	}

	.header_detail {
		height: 25rpx;
		width: 25rpx;
		margin-left: 15rpx;
		margin-top: 5rpx;
	}

	.header_address {
		font-size: 24rpx;
		color: #999;
		margin-top: 20rpx;
	}

	.mendianupbg {
		position: absolute;
		height: 300rpx;
		width: 100%;
		top: 0
	}

	.mendianup {
		display: flex;
		padding: 20rpx;
		align-items: center;
		position: absolute;
		height: 170rpx;
		color: #fff;
		width: 100%;
	}

	.mendianup .left {
		width: 100%;
		height: 100%;
		justify-content: space-around;
	}

	.mendianup .left .f1 {
		width: 100%;
	}

	.mendianup .left .mendian-name-text {
		font-size: 36rpx;
		line-height: 50rpx;
		width: auto;
		max-width: 78%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.mendianup .left .mendian-switch-view {
		font-size: 24rpx;
		margin-left: 30rpx;
		background: #fafafa;
		border-radius: 30rpx;
		padding: 6rpx 18rpx;
		font-weight: bold;
	}

	.mendianup .left .f2 {
		display: flex;
		align-items: center;
	}

	.mendianup .left .f2 .mendian-address-view {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.mendianup .left .f2 image {
		width: 24rpx;
		height: 24rpx;
	}

	/deep/ .header-location-weixin .header-address .uni-data-tree-dialog {
		padding-bottom: 180rpx !important;
	}
	
	.index-content {
		
		&-header {
			background: #fffdfd;
			
			&::after {
				content: ' ';
				position: absolute;
				left: 0;
				top: 0;
				right: 0;
				background-image: linear-gradient(to bottom, #b50100, #e40d10, #fffdfd);
				height: 110px;
				z-index: 0;
			}
			
			&-tabs {
				padding-top: 10px;
				position: relative;
				z-index: 10;
				
				&-right {
					position: absolute;
					right: 0;
					bottom: 0;
					
					&-bg {
						width: 40vw;
						transform: translate(0, 10px);
					}
					
					&-text {
						height: 44px;
						position: absolute;
						right: 10px;
						bottom: 0;
					}
				}
			}
		
			&-search {
				position: relative;
				z-index: 10;
				margin: 6px 0;
				padding: 10px;
				
				/deep/ .u-search__content{
					border-radius: 8px !important;
				}
				
				/deep/ .u-search__action {
					// position: absolute;
					// right: 10px;
					// padding-right: 6px;
					// line-height: 34px;
					// color: #d12230;
				}
			}
			
			&-types {
				position: relative;
				
				&-item {
					width: 20%;
					float: left;
					text-align: center;
					position: relative;
					z-index: 10;
					
					&-icon {
						&-img {
							width: 40px;
							height: 40px;
						}
					}
					
					&-text {
						font-size: 12px;
						display: inline-block;
						padding: 0 6px;
						line-height: 20px;
						border-radius: 10px;
						font-family: '黑体';
					}
					
					&.active {
						margin-top: -4px;
						.index-content-header-types-item-icon {
							&-img {
								width: 44px;
								height: 44px;
							}
						}
						
						.index-content-header-types-item-text {
							background-color: red;
							color: #fff;
						}
					}
				}
				
				&-bg {
					position: absolute;
					left: 0;
					right: 0;
					bottom: -6px;
					
					&-img {
						width: 100%;
					}
				}
			}
		}
		
		&-banner {
			background-color: #eeedf3;
			padding-bottom: 5px;
			
			&-img {
				width: calc(100% - 20px);
				margin: 10px 10px 0;
			}
			
			&-tabs {
				/deep/ .u-tabs {
					.u-tabs__wrapper__nav__item:nth-child(2) {
						.u-tabs__wrapper__nav__item__text {
							color: #e42c27 !important;
						}
					}
					.u-tabs__wrapper__nav__item:nth-child(4) {
						.u-tabs__wrapper__nav__item__text {
							color: #ee7e43 !important;
						}
					}
					.u-tabs__wrapper__nav__item:nth-child(6) {
						.u-tabs__wrapper__nav__item__text {
							color: #e42c27 !important;
						}
					}
					.u-tabs__wrapper__nav__line {
						bottom: 5px !important;
					}
				}
			}
		}
		
		&-three {
			padding: 10px;
			
			&-item {
				background-color: #fff1f1;
				text-align: center;
				padding: 10px 0;
				
				&-name {
					font-size: 16px;
					font-weight: bold;
					font-family: '黑体';
				}
				
				&-icon {
					margin: 10px 0;
					
					&-img {
						height: 54px;
					}
				}
				
				&-price {
					display: inline-block;
					
					// /deep/ .u-tag-wrapper {
					// 	display: inline-block;
					// 	.u-tag {
					// 		border-width: 0 !important;
					// 		background-color: transparent !important;
					// 		background-image: linear-gradient(135deg, #f3ba0d, #f30a0a);
					// 		box-shadow: none !important;
					// 	}
					// } 
				}
			}
		}
		
		&-card {
			margin: 0 10px 10px;
			padding: 5px;
			background-image: linear-gradient(45deg, #8c49f1, #b026e4);
			border-radius: 6px;
			
			&-title {
				display: flex;
				align-items: center;
				justify-content: space-between;
				margin-bottom: 10px;
				
				&-item {
					display: flex;
					align-items: center;
					
					&-logo {
						height: 16px;
					}
					
					&-title {
						font-size: 18px;
						color: #f9f6f7;
						font-family: '黑体';
						margin-left: 15px;
						position: relative;
						
						&::after {
							content: ' ';
							position: absolute;
							left: -10px;
							top: 5px;
							height: 16px;
							width: 1px;
							background-color: #f9f6f7;
						}
						
						& .big {
							font-size: 22px;
							color: #fffba4;
						}
					}
					
					&-go {
						height: 24px;
					}
				}
			}
			
			&-boxs {
				
				&-img {
					width: 100%;
					border-radius: 4px;
				}
				
				&-img2 {
					width: 100%;
					border-radius: 4px;
					height: 26vw;
				}
				
				&-live {
					position: absolute;
					left: 5px;
					bottom: 5px;
					color: #fff;
					
					&-red {
						display: inline-block;
						background-color: #fd0238;
						border-radius: 6px;
						font-size: 10px;
						line-height: 16px;
						padding: 0 2px;
						white-space: nowrap;
						font-family: '黑体';
					}
					
					&-name {
						margin-top: 2px;
						font-size: 12px;
					}
				}
			}
		}
	}
		
	/deep/ .u-col {
		position: relative; 
	}
</style>