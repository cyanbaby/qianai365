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
                            <view class="header-top-left-info-tag-vip ax-radius" @tap="goto" data-url="/pagesExt/my/levelinfo" >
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
                        <navigator url="/pagesExt/my/levelinfo">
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
                        <a href="###">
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
                        </a>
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
.page {
    min-height: 100vh;
    background-color: #f6e5cb;
    display: flex;
    flex-flow: column;
}

.header {
    background-color: #f6e5cb;
    padding: 0.6rem;
    flex: 0 0 auto;
}

.header-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.header-top-left {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.header-top-left-avatar {
    margin-right: 0.6rem;
    cursor: pointer;
}

.header-top-left-info {

}

.header-top-left-info-name {
    font-size: 1.8rem;
    font-weight: bold;
}

.header-top-left-info-tag {
    display: flex;
    align-items: center;
    font-size: 1rem;
    margin-top: 0.5rem;
    line-height: 1;
}

.header-top-left-info-tag img {
    height: 1rem;
    margin-right: 0.1rem;
}

.header-top-left-info-tag-vip {
    padding: 0.4rem 0.8rem;
    background-color: #2d2348;
    color: #ffffff;
    cursor: pointer;
}

.header-top-left-info-tag-shop {
    border-left: 1px solid #999;
    padding-left: 0.8rem;
    margin-left: 0.8rem;
    cursor: pointer;
}

.header-top-right {
    display: flex;
    justify-content: center;
    align-items: center;
}

.header-top-right-button {
    text-align: center;
    font-size: 1rem;
    line-height: 1;
    min-width: 4rem;
    cursor: pointer;
}

.header-top-right-button img {
    height: 2rem;
    margin-bottom: 0.5rem;
}

.header-box {
    padding: 1rem 0;
    background-image: linear-gradient(180deg, #70563d, #010000);
    color: #fff;
    position: relative;
    margin-top: 1.6rem;
}

.header-box-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 0 0 0 1rem;
}

.header-box-top-balance {
    font-size: 0.9rem;
    color: #feeddb;
    display: flex;
    align-items: baseline;
    margin-top: 0.3rem;
}

.header-box-top-balance-number {
    font-size: 1.6rem;
}

.header-box-top-button {
    padding: 0.4rem 0;
    text-align: center;
    background-image: linear-gradient(180deg, #feb56e, #f96550);
    height: 1.4rem;
    line-height: 1.4rem;
    border-radius: 1.4rem;
    box-shadow: 0 0 0.4rem rgba(250, 244, 244, 0.4);
    font-size: 0.8rem;
    width: calc(100vw - 33rem);
    cursor: pointer;
}

.header-box-top-button span {
   font-size: 58%;
text-decoration: underline;
    font-style: italic;
    color: #ffffff;
}

.header-box-top-button i {
    font-size: 80%;
    color: #ffffff;
}

.header-box-top-card {
    background-color: #feeddb;
    padding: 0.8rem 0.4rem;
    display: flex;
    transform: translate(0, -2rem);
    position: relative;
    border-top-left-radius: 0;
}

.header-box-top-card::after {
    content: ' ';
    position: absolute;
    top: 0;
    left: -1rem;
    height: 1rem;
    width: 1rem;
    background: url('/static/img/triangle.png') no-repeat;
    background-size: cover;
}

.header-box-top-card-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
}

.header-box-top-card-content1 {
    border-right: 1px solid #dfd5c4;
    margin-right: 0.4rem;
}

.header-box-top-card-content-left {
    line-height: 1.25;
}

.header-box-top-card-content-left-title {
    color: #333333;
    font-size: 1.6rem;
    font-weight: bold;
}

.header-box-top-card-content-left-info {
    font-size: 1rem;
    display: flex;
    align-items: center;
    margin-top: 0.3rem
}

.header-box-top-card-content-left-info i {
    font-size: 80%;
}

.header-box-top-card-conten-img {
    height: 3.4rem;
}

.header-box-top-card-conten-img img {
    height: 100%;
}

.header-box-middle {
    display: flex;
    align-items: center;
}

.header-box-middle-item {
    width: 25%;
    border-right: 1px solid #746453;
    text-align: center;
    color: #feeddb;
    font-size: 1.3rem;
}

.header-box-middle .header-box-middle-item:last-of-type {
    border: none;
}

.header-box-middle-item-title {
    margin-bottom: 0.4rem;
}

.header-box-middle-item-number {
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: baseline;
}

.header-box-middle-item-number span {
    font-size: 150%;
}

.header-box-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #694f36;
    padding: 0.4rem 0.6rem;
    margin: 1.8rem 1rem 0;
    color: #fffff6;
}

.header-box-bottom-left {
    display: flex;
    align-items: center;
}

.header-box-bottom-left img {
    height: 4rem;
}

.header-box-bottom-right span {
    background-color: #feeddb;
    color: #685038;
    border-radius: 0.6rem !important;
    cursor: pointer;
}

.content {
    padding: 0.6rem;
    flex: 1 1 auto;
    background-image: linear-gradient(180deg, #fff, #e4eaea);
    border-top-left-radius: calc(0.3rem * 2);
    border-top-right-radius: calc(0.3rem * 2);
}

.content-card {
    background-color: #fff;
    margin-bottom: 0.6rem;
}

.content-card-cell {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    cursor: pointer;
}

.content-card-cell-title {
    color: #4b3b2e;
    font-size: 1.6rem;
    font-weight: bold;
}

.content-card-cell-right {
    display: flex;
    align-items: center;
}

.content-card-cell-right-text {
    font-size: 1rem;
}

.content-card-cell-right i {
    font-size: 0.4rem;
    margin-left: 0.6rem;
}

.content-card-items {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem 0;
}

.content-card-item5 {
    width: 20%;
    text-align: center;
    color: #4b3b2e;
    font-size: 1rem;
    cursor: pointer;
}

.content-card-item-icon img {
    height: 2.5rem;
    margin-bottom: 1rem;
}

.content-card-item4 {
    width: 25%;
    text-align: center;
    color: #4b3b2e;
    font-size: 1rem;
    cursor: pointer;
}

.content-card-item4-title {

}

.content-card-item4-title-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.4rem;
}

.content-card-item4-title-cell-icon img {
    height: 1.6rem;
}

.content-card-item4-title-cell-name {
    color: #4b3b2e;
    font-size: 1.6rem;
    font-weight: bold;
    margin-left: 0.4rem;
}

.content-card-item4-enter {

}

.content-card-item4-enter-img {
    position: relative
}

.content-card-item4-enter-img img {
    height: 6rem;
    margin: 0.6rem 0;
}

.content-card-item4-enter-name {
    font-size: 1.2rem;
}

.content-card-item4-enter-kuaidi {
    font-size: 1.4rem;
    position: absolute;
    left: 50%;
    bottom: 50%;
    transform: translate(-50%, 10%);
    display: flex;
    align-items: baseline;
}

.content-card-item4-enter-kuaidi b {
    font-weight: bold;
    font-size: 2rem;
}
@import url("/static/css/ax.css");
</style>