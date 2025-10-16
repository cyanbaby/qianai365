<template>
    <view class="page">
        <view class="header">
            <view class="header-top">
                <view class="header-top-left">
                    <view class="header-top-left-avatar">
                        <a class="ax-avatar ax-lg ax-round" href="###">
                            <img  :src="`${pre_url}/static/taobao/assets/头像.png`"/>
                        </a>
                    </view>
                    <view class="header-top-left-info">
                        <view class="header-top-left-info-name">
                            U江南时尚
                        </view>
                        <view class="header-top-left-info-tag">
                            <view class="header-top-left-info-tag-vip ax-radius">
                                <img  :src="`${pre_url}/static/taobao/assets/钻石图片.png`"/>
                                <span>钻石会员</span>
                            </view>
                            <view class="header-top-left-info-tag-shop">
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
                    <a href="###">
                        <view class="header-top-right-button">
                            <view>
                                <img  :src="`${pre_url}/static/taobao/assets/dizhi.png`"/>
                            </view>
                            <view>
                                地址
                            </view>
                        </view>
                    </a>
                    <a href="###">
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
                                style="letter-spacing: -0.3rem;">￥</i>158.00</span>
                    </view>
                    <a href="###">
                        <view class="header-box-top-button">
                            <span>立即提现</span>
                            <i class="ax-iconfont">ax-icon-right-t</i>
                        </view>
                    </a>
                    <view class="header-box-top-card ax-radius-xs">
                        <a href="###">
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
                        </a>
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
                            ￥<span>98</span>.66
                        </view>
                    </view>
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            昨日收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥<span>56</span>.18
                        </view>
                    </view>
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            上月收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥<span>601</span>.12
                        </view>
                    </view>
                    <view class="header-box-middle-item">
                        <view class="header-box-middle-item-title">
                            年度收入
                        </view>
                        <view class="header-box-middle-item-number">
                            ￥<span>887</span>.74
                        </view>
                    </view>
                </view>
                <view class="header-box-bottom ax-radius-xs">
                    <view class="header-box-bottom-left">
                        <img  :src="`${pre_url}/static/taobao/assets/红包.png`"/>
                        <b class="ax-color-warning">1元</b>
                        <span>优惠券待使用，13:59:51后失效</span>
                    </view>
                    <view class="header-box-bottom-right">
                        <a href="###">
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
                    <view class="content-card-cell-right">
                        <view class="content-card-cell-right-text ax-color-ignore">
                            全部
                        </view>
                        <i class="ax-iconfont">ax-icon-right-t</i>
                    </view>
                </view>
                <view class="content-card-items">
                    <view class="content-card-item5">
                        <a href="###">
                            <view class="content-card-item-icon">
                                <img  :src="`${pre_url}/static/taobao/assets/fukuan.png`"/>
                            </view>
                            <view class="content-card-item-name">
                                待付款
                            </view>
                        </a>
                    </view>
                    <view class="content-card-item5">
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/fahuo.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            待发货
                        </view>
                    </view>
                    <view class="content-card-item5">
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/shouhuo.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            待收获
                        </view>
                    </view>
                    <view class="content-card-item5">
                        <view class="content-card-item-icon">
                            <img  :src="`${pre_url}/static/taobao/assets/pingjia.png`"/>
                        </view>
                        <view class="content-card-item-name">
                            待评价
                        </view>
                    </view>
                    <view class="content-card-item5">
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
                    <view class="content-card-item4">
                        <view class="content-card-item4-title">
                            <view class="content-card-item4-title-cell">
                                <span class="content-card-item4-title-cell-icon">
                                    <img  :src="`${pre_url}/static/taobao/assets/kuaidi.png`"/>
                                </span>
                                <span class="content-card-item4-title-cell-name">
                                    快递
                                </span>
                            </view>
                            <view class="ax-color-ignore">共2件包裹</view>
                        </view>
                        <view class="content-card-item4-enter">
                            <view class="content-card-item4-enter-img">
                                <img  :src="`${pre_url}/static/taobao/assets/kuaidi2.png`"/>
                                <view class="content-card-item4-enter-kuaidi">
                                    <b>2</b>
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
                            <view class="content-card-item4-title-cell">
                                <span class="content-card-item4-title-cell-icon">
                                    <img  :src="`${pre_url}/static/taobao/assets/shoucang.png`"/>
                                </span>
                                <span class="content-card-item4-title-cell-name">
                                    收藏
                                </span>
                            </view>
                            <view class="ax-color-ignore">99+宝贝收藏</view>
                        </view>
                        <view class="content-card-item4-enter">
                            <view class="content-card-item4-enter-img">
                                <img  :src="`${pre_url}/static/taobao/assets/面.png`"/>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                1万+人收藏
                            </view>
                        </view>
                    </view>
                    <view class="content-card-item4">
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
                        <view class="content-card-item4-enter">
                            <view class="content-card-item4-enter-img">
                                <img  :src="`${pre_url}/static/taobao/assets/诺凡希.png`" style="border: 2px solid #eb7628;border-radius: 100%;"/>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                诺凡希旗舰店
                            </view>
                        </view>
                    </view>
                    <view class="content-card-item4">
                        <view class="content-card-item4-title">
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
                        <view class="content-card-item4-enter">
                            <view class="content-card-item4-enter-img">
                                <img  :src="`${pre_url}/static/taobao/assets/遥控器.png`"/>
                            </view>
                            <view class="content-card-item4-enter-name ax-color-question">
                                100+人付款
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>

var app = getApp();
export default {
	data() {
	return {
			opt:{},
			loading:false,
      isload: false,
			pageinfo: [],
			pagecontent: [],
			copyright:'',
			copyright_link:'',
			showxieyi:false,
			xycontent:'',
			thqrcode:'',
			showthqrcode:'',
			isapplymendian:0,
			mendiantel:'',
			pre_url:app.globalData.pre_url,
			hbmoney:0,
			hbtext:'',
			hb_logid:0
		}
	},
	onShow:function() {
    if(app.globalData.platform=='wx' && app.globalData.hide_home_button==1){
      uni.hideHomeButton();
    }
	},
	onLoad: function (opt) {
		this.opt = app.getopts(opt);
		this.getdata(); 
	},
	onPullDownRefresh:function(e){
		this.getdata();
	},
	methods: {
		getdata:function(){
			var that = this;
			var id = 0;
			if (that.opt && that.opt.id) {
				id = that.opt.id;
			}
			that.loading = true;
			app.get('ApiMy/usercenter',{id: id},function (data){
				that.loading = false;
			  var pagecontent = data.pagecontent;
				that.pageinfo = data.pageinfo;
				that.pagecontent = data.pagecontent;
				that.copyright = data.copyright || '';
				that.copyright_link = data.copyright_link || '';
				that.thqrcode = data.thqrcode || '';
				that.showthqrcode = data.showthqrcode || '';
				that.mendiantel = data.mendiantel || '';
				if(!app.isNull(data.pageinfo.title)){
					uni.setNavigationBarTitle({
						title: data.pageinfo.title
					});
				}
				if(data.isapplymendian){
					that.isapplymendian = data.isapplymendian;
				}
				var greenscore_hb = data.greenscore_hb;
				console.log(greenscore_hb);
				that.hbmoney = greenscore_hb.hbmoney;
				that.hbtext = greenscore_hb.hbtext;
				that.hb_logid = greenscore_hb.log_id
				if(greenscore_hb.show_hb){
					that.$refs.popup.open('center');
				}
				that.loaded();
			});
			//获取升级协议
			if (app.globalData.mid > 0) {
				app.get('ApiMy/getUpAgree',{'needinit':0},function (data){
					if(data.data.uplv_agree){
						that.showxieyi = true;
						that.xycontent = data.data.agree_content;
					}
				});
			}
		},
		hidexieyi: function () {
			var that = this
		  //同意升级
		  app.get('ApiMy/agreeUplv',{'needinit':0},function (data){
		  	console.log(data);
		  	if(data.status==1){
				that.showxieyi = false;
		  		that.getdata();
		  	}
		  });
		},
		// 领取红包
		hbsuccess() {
			var that = this;
			console.log('点击领取');
			that.loading = true;
			app.post('ApiGreenScore/quitHb', {log_id:that.hb_logid}, function (res) {
				that.loading = false;
				app.alert(res.msg);
				that.$refs.popup.close();
				return;
				
			});
		},
		hbclose(){
			var that = this;
			console.log('点击关闭');
			that.loading = true;
			app.post('ApiGreenScore/closeHb', {log_id:that.hb_logid}, function (res) {
				that.loading = false;
				that.$refs.popup.close();
			});
		},
		callphone:function(e) {
			var phone = e.currentTarget.dataset.phone;
			uni.makePhoneCall({
				phoneNumber: phone,
				fail: function () {
				}
			});
		},
	}
}
</script>
<style>
@import "https://wj.qianaicm.cn/static/taobao/css/my.css";
@import "https://wj.qianaicm.cn/static/taobao/css/default.css";
@import "https://wj.qianaicm.cn/static/taobao/css/common.css";
@import "https://wj.qianaicm.cn/static/taobao/css/ax.css";
</style>