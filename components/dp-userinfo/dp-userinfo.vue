<template>
    <view class="page">
        <view class="header">
            <view class="header-top">
                <view class="header-top-left">
                    <view class="header-top-left-avatar">
                        <a class="ax-avatar ax-lg ax-round"   @tap="gotoLogin">
                            <img  :src="data.userinfo.headimg" />
                        </a>
                    </view>
                    <view class="header-top-left-info">
                        <view class="header-top-left-info-name"  @tap="gotoLogin">
                            {{data.userinfo.nickname}}
                        </view>
                        <view class="header-top-left-info-tag">
                            <view class="header-top-left-info-tag-vip ax-radius">
                                <img  :src="`${pre_url}/static/taobao/assets/钻石图片.png`"/>
                                <span>{{data.userlevel.name}}</span>
                            </view>
                            <view class="header-top-left-info-tag-shop" @tap="goto" data-url="/pagesExt/my/follow">
                                <img  :src="`${pre_url}/static/taobao/assets/dianpu.png`"/>
                                <span>关注店铺</span>
                            </view>
                        </view>
                    </view>
                </view>
                <view class="header-top-right">
                    <a href="###">
                        <view class="header-top-right-button">
                            <view>
                                <img  :src="`${pre_url}/static/taobao/assets/kefu.png`"/>
                            </view>
                            <view>
                                专属客服
                            </view>
                        </view>
                    </a>
                    <a @tap="goto" data-url="/pagesB/address/address" >
                        <view class="header-top-right-button">
                            <view>
                                <img  :src="`${pre_url}/static/taobao/assets/dizhi.png`"/>
                            </view>
                            <view>
                                地址
                            </view>
                        </view>
                    </a>
                    <a v-if="params.seticonshow!=='0' && data.userinfo.id" @tap="goto" data-url="/pagesExt/my/set" >
                        <view class="header-top-right-button">
                            <view>
                                <img  :src="`${pre_url}/static/taobao/assets/shezhi.png`"/>
                            </view>
                            <view>
                                设置
                            </view>
                        </view>
                    </a>
                </view>
            </view>
            <view class="header-box ax-radius-xs">
                <view class="header-box-top">
                    <view class="header-box-top-balance">
                        <span>余额</span>
                        <span class="header-box-top-balance-number"><i
                                style="letter-spacing: -0.3rem;">￥</i>{{data.userinfo.money}}</span>
                    </view>
                    <a  data-url='/pagesExt/money/recharge' @tap='goto'>
                        <view class="header-box-top-button">
                            <span>立即提现</span>
                            <i class="ax-iconfont">ax-icon-right-t</i>
                        </view>
                    </a>
                    <view class="header-box-top-card ax-radius-xs">
                        <navigator url="/pages/my/levelinfo">
                            <view class="header-box-top-card-content header-box-top-card-content1">
                                <view class="header-box-top-card-content-left">
                                    <view class="header-box-top-card-content-left-title">
                                        个人中心
                                    </view>
                                    <view class="header-box-top-card-content-left-info ax-color-ignore">
                                        购物立享<span class="ax-color-question">折上折</span>
                                        <i class="ax-iconfont">ax-icon-right-t</i>
                                    </view>
                                </view>
                                <view class="header-box-top-card-conten-img"></view>
                            </view>
                        </navigator>
                        <navigator url="">
                            <view class="header-box-top-card-content">
                                <view class="header-box-top-card-content-left">
                                    <view class="header-box-top-card-content-left-title">
                                        会员VIP
                                    </view>
                                    <view class="header-box-top-card-content-left-info ax-color-ignore">
                                        每日<span class="ax-color-error">活动</span>
                                        <i class="ax-iconfont">ax-icon-right-t</i>
                                    </view>
                                </view>
                                <view class="header-box-top-card-conten-img">
                                    <img  :src="`${pre_url}/static/taobao/assets/gift.png`"/>
                                </view>
                            </view>
                        </navigator>
                    </view>
                </view>
                <view class="header-box-middle">
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            今日收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥{{commYMD.upd}}
                        </view>
                    </view>
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            昨日收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥{{commYMD.upy}}
                        </view>
                    </view>
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            上月收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥{{commYMD.upm}}
                        </view>
                    </view>
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            年度收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥{{commYMD.upymd}}
                        </view>
                    </view>
                </view>
                <view class="header-box-bottom ax-radius-xs" v-if="data.userinfo.couponcount">
                    <view class="header-box-bottom-left">
                        <img  :src="`${pre_url}/static/taobao/assets/红包.png`"/>
                        <b class="ax-color-warning">{{coupon.money}}元</b>
                        <span>优惠券待使用，{{coupon.time}}失效</span>
                    </view>
                    <view class="header-box-bottom-right">
                        <a data-url='/pagesExt/coupon/mycoupon' @tap='goto'>
                            <span class="ax-btn ax-sm">去使用</span>
                        </a>
                    </view>
                </view>
            </view>
        </view>

        <view class="content">
            <view class="content-card ax-radius-xs">
                <view class="content-card-cell">
                    <view class="content-card-cell-title">
                        我的订单
                    </view>
                    <view class="content-card-cell-right" @tap="goto" data-url="/pagesExt/order/orderlist">
                        <view class="content-card-cell-right-text ax-color-ignore">
                            全部
                        </view>
                        <i class="ax-iconfont">ax-icon-right-t</i>
                    </view>
                </view>
                <view class="content-card-items">
                    <view class="content-card-item5">
                        <a  @tap="goto" data-url="/pagesExt/order/orderlist?st=0">
                            <view class="content-card-item-icon">
                                <img  :src="`${pre_url}/static/taobao/assets/fukuan.png`"/>
                            </view>
                            <view class="content-card-item-name">
                                待付款
                            </view>
                        </a>
                    </view>
                    <view class="content-card-item5" @tap="goto" data-url="/pagesExt/order/orderlist?st=1">
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/fahuo.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            待发货
                        </view>
                    </view>
                    <view class="content-card-item5" @tap="goto" data-url="/pagesExt/order/orderlist?st=2" >
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/shouhuo.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            待收货
                        </view>
                    </view>
                    <view class="content-card-item5" @tap="goto" data-url="/pagesExt/order/orderlist?st=3">
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/pingjia.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            待评价
                        </view>
                    </view>
                    <view class="content-card-item5" @tap="goto" data-url="/pagesExt/order/refundlist">
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/tuikuan.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            退款/售后
                        </view>
                    </view>
                </view>
            </view>
            <view class="content-card ax-radius-xs">
                <view class="content-card-items">
                    <view class="content-card-item4" @tap="goto" data-url="/pagesExt/order/orderlist?st=2">
                        <view class="content-card-item4-title">
                            <view class="content-card-item4-title-cell">
                                <span class="content-card-item4-title-cell-icon">
                                    <img  :src="`${pre_url}/static/taobao/assets/kuaidi.png`"/>
                                </span>
                                <span class="content-card-item4-title-cell-name">
                                    快递
                                </span>
                            </view>
                            <view class="ax-color-ignore">共{{orderNum}}件包裹</view>
                        </view>
                        <view class="content-card-item4-enter">
                            <view class="content-card-item4-enter-img">
                                <img  :src="`${pre_url}/static/taobao/assets/kuaidi2.png`"/>
                                <view class="content-card-item4-enter-kuaidi">
                                    <b>{{orderNum}}</b>
                                    <span>件</span>
                                </view>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                去查看
                            </view>
                        </view>
                    </view>
                    <view class="content-card-item4">
                        <view class="content-card-item4-title">
                            <view class="content-card-item4-title-cell"  @tap="goto" data-url="/pagesExt/my/favorite">
                                <span class="content-card-item4-title-cell-icon">
                                    <img  :src="`${pre_url}/static/taobao/assets/shoucang.png`"/>
                                </span>
                                <span class="content-card-item4-title-cell-name">
                                    收藏
                                </span>
                            </view>
                            <view class="ax-color-ignore">{{favorite.count}}宝贝收藏</view>
                        </view>
                        <view class="content-card-item4-enter" v-if="favorite.data">
                            <view class="content-card-item4-enter-img">
                                <img  :src="favorite.data.product.pic"/>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                {{favorite.count}}人收藏
                            </view>
                        </view>
                    </view>
                    <view class="content-card-item4" @tap="goto" data-url="/pagesExt/my/follow">
                        <view class="content-card-item4-title">
                            <view class="content-card-item4-title-cell">
                                <span class="content-card-item4-title-cell-icon">
                                    <img  :src="`${pre_url}/static/taobao/assets/dianpu.png`"/>
                                </span>
                                <span class="content-card-item4-title-cell-name">
                                    关注店铺
                                </span>
                            </view>
                            <view class="ax-color-ignore">看店铺动态</view>
                        </view>
                        <view class="content-card-item4-enter" v-if="follow.data">
                            <view class="content-card-item4-enter-img">
                                <img  :src="follow.data.business.logo" style="border: 2px solid #eb7628;border-radius: 100%;"/>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                {{follow.data.business.name}}
                            </view>
                        </view>
                    </view>
                    <view class="content-card-item4"  @tap="goto" data-url="/pagesExt/my/history">
                        <view class="content-card-item4-title" >
                            <view class="content-card-item4-title-cell">
                                <span class="content-card-item4-title-cell-icon">
                                    <img :src="`${pre_url}/static/taobao/assets/zuji.png`"/>
                                </span>
                                <span class="content-card-item4-title-cell-name">
                                    足迹
                                </span>
                            </view>
                            <view class="ax-color-ignore">看过的内容</view>
                        </view>
                        <view class="content-card-item4-enter" v-if="history.data">
                            <view class="content-card-item4-enter-img">
                                <img  :src="history.data.product.pic"/>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                {{history.count}}人付款
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>
<script>
	let videoAd = null;
	var app = getApp();
	export default {
		data(){
			return {
				coupon:{},
				history:{},
				follow:{},
				orderNum:0,
				favorite:{},
				commYMD:{
				upd:0,
				upy:0,
				upm:0,
				upymd:0,	
				},
				textset:app.globalData.textset,
				platform:app.globalData.platform,
				pre_url:app.globalData.pre_url,
				task_banner:false,
				loading: false,
				choujiang_id:0,
				sy_count:'',
				videoAd:'',
				tabFlex:false,
				custom_field:false,
				NavigationCustomTop:'20',
				usercenterNavigationCustom:0,
				navigationMenu:{}
			}
		},
		props: {
			params:{},
			data:{}
		},
		mounted() {
			this.getCoupon();
			this.getHistoryCount();
			this.getFollowCount()
			this.getFavoriteCount()
			this.getOrderCount(2)
			this.getCommissionrecordYMD()
			// #ifdef MP-WEIXIN
			this.usercenterNavigationCustom = app.globalData.usercenterNavigationCustom;
			if(app.globalData.usercenterNavigationCustom != 0){
				this.navigationMenu = wx.getMenuButtonBoundingClientRect();
				this.NavigationCustomTop = this.navigationMenu.height + this.navigationMenu.top;
			}
			// #endif
			// #ifndef H5
			let arr = [];
			if(this.params.moneyshow == 1) arr.push(true);
			if(this.params.commissionshow == 1 && this.data.userlevel && this.data.userlevel.can_agent>0) arr.push(true);
			if(this.params.scoreshow == 1) arr.push(true);
			if(this.params.bscoreshow == 1) arr.push(true);
			if(this.params.couponshow == 1) arr.push(true);
			if(this.params.fuchimoneyshow == 1) arr.push(true);
			if(this.data.userinfo.gongxian >= 0) arr.push(true);
			if(this.params.bonuspoolshow == 1) arr.push(true);
			if(this.params.xiaofeishow == 1) arr.push(true);
			if(this.params.overdraftmoneyshow == 1) arr.push(true);
			if(this.params.formshow == 1) arr.push(true);
			if(this.params.fhcopiesshow == 1) arr.push(true);
			if(arr.length < 4){
				this.tabFlex = false
			}else{
				this.tabFlex = true
			}
			// #endif
			// #ifdef H5
			// if(this.params.style == 1){
			// 	const tabNum = this.$refs.custom_field1.$children.length;
			// 	if(tabNum<4){
			// 		this.tabFlex = false
			// 	}else{
			// 		this.tabFlex = true
			// 	}
			// }
			// #endif
		},
		methods:{
			
			getCoupon(){
				let _that=this
					app.post('ApiCoupon/mycouponone', {}, function (res) {
						_that.coupon=res.data
					});  
			},
			getHistoryCount(){
			let _that=this
			app.post('ApiMy/history',{},function(res){
				console.log(res);
				if(res.status==1){
					_that.history.data=res.data[0]
					_that.history.count=res.data.length
					console.log(_that.history);
				}
			})	
			},
			getFollowCount(){
			let _that=this
			app.post('ApiMy/follow',{},function(res){
				console.log(res);
				if(res.status==1){
					_that.follow.data=res.data[0]
					_that.follow.count=res.data.length
					console.log(_that.follow);
				}
			})	
			},
			getFavoriteCount(){
			let _that=this
			app.post('ApiMy/favorite',{},function(res){
				if(res.status==1){
					_that.favorite.data=res.data[0]
					_that.favorite.count=res.data.length
					console.log(_that.favorite);
				}
			})	
			},
			getOrderCount(e){
			let _that=this
			app.post('ApiOrder/orderCount',{st:e},function(res){
				console.log(res);
				if(res.status==1){
					_that.orderNum=res.data
				}
			})	
			},
			getCommissionrecordYMD(){
				let _that=this
				app.post('ApiAgent/commissionrecordYMD',{},function(res){
					console.log(res);
					if(res.status==1){
						_that.commYMD=res.data
					}
				})
			},
			optionJump(type){
				let url = '';
				switch (type){
					case 'daifukuan':
					url = '/pagesExt/order/orderlist?st=0'
					break;
					case 'daifahuo':
					url = '/pagesExt/order/orderlist?st=1'
					break;
					case 'daishouhuo':
					url = '/pagesExt/order/orderlist?st=2'
					break;
					case 'wancheng':
					url = '/pagesExt/order/orderlist?st=3'
					break;
					case 'tuikuan':
					url = '/pagesExt/order/orderlist?st=4'
					break;
				}
				app.goto(url)
			},
			openLevelup:function(e){
				var levelid = e.currentTarget.dataset.levelid
				if(parseInt(this.params.levelclick) !== 0){
					app.goto('/pagesExt/my/levelinfo?id='+levelid)
				}
			},
			opencard:function(e){
				var cardId = e.currentTarget.dataset.card_id
				var code = e.currentTarget.dataset.card_code
				if(app.globalData.platform == 'mp') {
					var jweixin = require('jweixin-module');
					jweixin.openCard({
						cardList: [{
							cardId: cardId,
							code: code
						}],
						success:function(res) { }
					})
				} else {
					wx.openCard({
						cardList: [{
							cardId: cardId,
							code: code
						}],
						success:function(res) { }
					})
				}
				
			},
			//领取微信会员卡
			addmembercard:function(e){
				var cardId = e.currentTarget.dataset.card_id
				app.post('ApiCoupon/getmembercardparam',{card_id:cardId},function(res){
					if(res.status==0){
						app.alert(res.msg);
						return;
					}
					wx.navigateToMiniProgram({
						appId: 'wxeb490c6f9b154ef9', // 固定为此appid，不可改动
						extraData: res.extraData, // 包括encrypt_card_id outer_str biz三个字段，须从step3中获得的链接中获取参数
						success: function() {},
						fail: function() {},
						complete: function() {}
					})
				})
			},
			weixinlogin:function(){
				var that = this;
				if(that.data.userinfo.nickname != '登录/注册' || that.data.userinfo.id != 0) return; // 判断当前登录状态
				if(app.globalData.platform == 'wx' || app.globalData.platform == 'mp'){
					app.showLoading();
					app.authlogin(function(res){
						if (res.status == 1) {
							app.showLoading(false);
							app.success(res.msg);
							var pages = getCurrentPages(); //获取加载的页面
							var currentPage = pages[pages.length - 1]; //获取当前页面的对象
							currentPage.$vm.getdata();
						} else {
							app.showLoading(false);
              that.gotoLogin();return;//后台有设置的强制事件，插件无法处理，直接跳转登录页面
							//app.error(res.msg);
						}
					});
				}else{
          that.gotoLogin();return;//后台有设置的强制事件，插件无法处理，直接跳转登录页面
        }
			},
			gotoLogin:function(){
				var that = this;
				if(that.data.userinfo.nickname != '登录/注册' || that.data.userinfo.id != 0) return; // 判断当前登录状态
				app.goto('/pages/index/login');
			},
			
			totaskbanner(){
				var that = this;
				//if(!that.videoAd){
				//	that.getdata();
				//}
				app.post('ApiTaskBanner/getStatus', {}, function(data) {
					if(data.status ==1){
						if (app.globalData.platform == 'wx' && that.data.sysset.rewardedvideoad && wx.createRewardedVideoAd) {
							app.showLoading();
							if(!app.globalData.rewardedVideoAd[that.data.sysset.rewardedvideoad]){
								app.globalData.rewardedVideoAd[that.data.sysset.rewardedvideoad] = wx.createRewardedVideoAd({ adUnitId: that.data.sysset.rewardedvideoad});
							}
							var rewardedVideoAd = app.globalData.rewardedVideoAd[that.data.sysset.rewardedvideoad];
							rewardedVideoAd.load().then(() => {app.showLoading(false);rewardedVideoAd.show();}).catch(err => { app.alert('加载失败');});
							rewardedVideoAd.onError((err) => {
								app.showLoading(false);
								//app.alert(err.errMsg);
								console.log('onError event emit', err)
								rewardedVideoAd.offLoad()
								rewardedVideoAd.offClose();
							});
							rewardedVideoAd.onClose(res => {
								app.globalData.rewardedVideoAd[that.data.sysset.rewardedvideoad] = null;
								if (res && res.isEnded) {
									//app.alert('播放结束 发放奖励');
									that.toAddRecord();
								} else {
									console.log('播放中途退出，不下发奖励');
								}
								rewardedVideoAd.offLoad()
								rewardedVideoAd.offClose();
							});
						}else{
							return;
						}
					}else if(data.status ==233){
						that.choujiang_id = data.choujiang_id;
						app.confirm('您可以进行抽奖活动，是否继续?', function () {
							that.loading = true;
							app.post('ApiTaskBanner/setChoujiangStatus', {}, function (data) {
								that.loading = false;
								app.goto('/activity/xydzp/index?id='+that.choujiang_id);
							});
						})
					}else{
						app.error(data.msg);
						return;
					}
				})
			},
			toAddRecord(){
				var that = this;
				that.loading = true;
				app.post('ApiTaskBanner/addRecord', {}, function(data) {
					that.loading = false;
					var pages = getCurrentPages(); //获取加载的页面
					var currentPage = pages[pages.length - 1]; //获取当前页面的对象
					currentPage.$vm.getdata();
					if(data.status ==233){	
						that.sy_count = data.sy_count;
						that.choujiang_id = data.choujiang_id;
						app.confirm('您可以进行抽奖活动，是否继续?', function () {
							that.loading = true;
							app.post('ApiTaskBanner/setChoujiangStatus', {}, function (data) {
								that.loading = false;
								app.goto('/activity/xydzp/index?id='+that.choujiang_id);
							});
						})
					}else if(data.status ==1){
						that.sy_count = data.sy_count;
						app.success(data.msg);
					}else{
						app.error(data.msg);
						return;
					}
					
				});
				
			},
		}
	}
</script>
<style scoped>
@import "https://wj.qianaicm.cn/static/taobao/css/my.css";
@import "https://wj.qianaicm.cn/static/taobao/css/default.css";
@import "https://wj.qianaicm.cn/static/taobao/css/common.css";
@import "https://wj.qianaicm.cn/static/taobao/css/ax.css";
.header-box-top-button span {
	font-size: 1rem;
}
.header-box-middle-item-number {
    font-size: 1.8rem;
}
</style>