<template>
<view class="container">
	<block v-if="isload">
		<dd-tab :itemdata="['全部','待付款','待出票','已出票','退款/售后']" :itemst="['all','0','1','2','5']" :st="st" :isfixed="true" @changetab="changetab"></dd-tab>
		<view style="width:100%;height:100rpx"></view>
		<view class="order-content">
			<block v-for="(item, index) in datalist" :key="index">
				<view class="order-box" @tap="goto" :data-url="'orderdetail?id=' + item.id">
					<view class="head">
            <view class="f1">订单号：{{item.ordernum}} </view>
						<text v-if="item.status==0" class="st0">待付款</text>
						<text v-if="item.status==1" class="st1">待出票</text>
						<text v-if="item.status==2" class="st2">已出票</text>
            <text v-if="item.status==3" class="st2">已完成</text>
						<text v-if="item.status==4" class="st4">已关闭</text>
					</view>
          <view class="content" style="border-bottom:none">
            <view class="detail">
              <view class="t1">{{item.fromCityname}} - {{item.toCityname}}</view>
              <view class="t1">{{item.fromDate}}</view>
              <view class="t1">{{item.airlineName}}{{item.flightNo}}</view>
              <block v-if="!item.ischange">
                <view class="t1">机票类型：普通机票</view>
              </block>
              <block v-else>
                <view class="t1">机票类型：改签机票</view>
              </block>
              <view class="t1 red" v-if="item.status==4">已关闭</view>
              <view class="t1" v-if="item.refund_status>0">
                退款状态：
                <text v-if="item.refund_status==1" style="color: #ff8758;">审核中</text>
                <text v-if="item.refund_status==2" style="color: green;">已审核</text>
                <text v-if="item.refund_status==3" style="color: red;">已退款</text>
                <text v-if="item.refund_status==4"  style="color: #bbb;">已驳回</text>
              </view>
              <view class="t1" v-if="item.change_status>0">
                改签状态：
                <text v-if="item.change_status==1"  style="color: #ff8758;">待审核</text>
                <text v-if="item.change_status==2"  style="color: green;">已审核</text>
                <text v-if="item.change_status==3"  style="color: #999;">已完成</text>
                <text v-if="item.change_status==-1"  style="color: #bbb;">已驳回</text>
              </view>
              
            </view>
          </view>

					<view class="bottom">
						<view> 
              实付:
              <text v-if="item.ischange && item.status == 0 && item.change_status==1 ">审核中</text>
              <text v-else>￥{{item.totalprice}}  </text>
						</view>
						<view v-if="item.refund_money>0" style="color:red;">已退款￥{{item.refund_money}}</view>
					</view>
	
					<view class="op">
						<block v-if="([1,2,3]).includes(item.status) && item.invoice">
							<view class="btn2" @tap.stop="goto" :data-url="'/pagesExt/order/invoice?type=hanglvfeike&orderid=' + item.id">发票</view>
						</block>
						<view @tap.stop="goto" :data-url="'orderdetail?id=' + item.id" class="btn2">详情</view>

						<block v-if="item.status==0">
							<view class="btn2" @tap.stop="toclose" :data-id="item.id" :data-ischange="item.ischange">
								<text v-if="item.ischange">取消改签</text>
								<text v-else>关闭订单</text>
							</view>
							<view v-if="item.canpay"  class="btn1" :style="{background:t('color1')}" @tap.stop="goto" :data-url="'/pagesExt/pay/pay?id=' + item.payorderid">去付款</view>
						</block>
            <view v-if="item.canchange" class="btn2" @tap.stop="goto" :data-url="'change?orderid=' + item.id">改签</view>
						<view v-if="item.canrefund" class="btn2" @tap.stop="goto" :data-url="'refund?orderid=' + item.id">退款</view>
            <view v-if="item.refundcount>0" class="btn2" @tap.stop="goto" :data-url="'refundlist?orderid='+ item.id">售后详情</view>
						<block v-if="item.status==2">
							<view class="btn2" @tap.stop="todel" :data-id="item.id">删除订单</view>
						</block>
					</view>
				</view>
			</block>
		</view>
		<nomore v-if="nomore"></nomore>
		<nodata v-if="nodata"></nodata>
	</block>
	<loading v-if="loading"></loading>
	<dp-tabbar :opt="opt"></dp-tabbar>
	<popmsg ref="popmsg"></popmsg>
</view>
</template>

<script>
// import { object } from 'prop-types';
var app = getApp();

export default {
  data() {
    return {
			opt:{},
			loading:false,
      isload: false,
			menuindex:-1,
			pre_url: app.globalData.pre_url,

      st: 'all',
      datalist: [],
      pagenum: 1,
      nomore: false,
			nodata:false,
			keyword:'',
      canrefund:false,

    };
  },

  onLoad: function (opt) {
		this.opt = app.getopts(opt);
		if(this.opt && this.opt.st){
			this.st = this.opt.st;
		}
		this.getdata();
  },
	onPullDownRefresh: function () {
		this.getdata();
	},
  onReachBottom: function () {
    if (!this.nodata && !this.nomore) {
      this.pagenum = this.pagenum + 1;
      this.getdata(true);
    }
  },
	onNavigationBarSearchInputConfirmed:function(e){
		this.searchConfirm({detail:{value:e.text}});
	},
  methods: {
    getdata: function (loadmore) {
			if(!loadmore){
				this.pagenum = 1;
				this.datalist = [];
			}
      var that = this;
      var pagenum = that.pagenum;
      var st = that.st;
			that.nodata = false;
			that.nomore = false;
			that.loading = true;
      app.post('ApiHanglvfeike/orderlist', {st: st,pagenum: pagenum,keyword:that.keyword}, function (res) {
				that.loading = false;
        var data = res.datalist;
        if (pagenum == 1) {
					that.canrefund = res.canrefund;
					that.datalist = data;
          if (data.length == 0) {
            that.nodata = true;
          }
					that.loaded();
        }else{
          if (data.length == 0) {
            that.nomore = true;
          } else {
            var datalist = that.datalist;
            var newdata = datalist.concat(data);
            that.datalist = newdata;
          }
        }
      });
    },
    changetab: function (st) {
      this.st = st;
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 0
      });
      this.getdata();
    },
    toclose: function (e) {
      var that = this;
      var orderid = e.currentTarget.dataset.id;
    	var ischange =  e.currentTarget.dataset.ischange;
    	if(ischange){
    		var msg = '确定要取消改签吗？';
    	}else{
    		var msg = '确定要关闭该订单吗？';
    	}
      app.confirm(msg, function () {
    		app.showLoading('提交中');
        app.post('ApiHanglvfeike/closeOrder', {orderid: orderid}, function (data) {
    			app.showLoading(false);
          app.success(data.msg);
          setTimeout(function () {
            that.getdata();
          }, 1000);
        });
      });
    },
    todel: function (e) {
      var that = this;
      var orderid = e.currentTarget.dataset.id;
      app.confirm('确定要删除该订单吗?', function () {
				app.showLoading('删除中');
        app.post('ApiHanglvfeike/delOrder', {orderid: orderid}, function (data) {
					app.showLoading(false);
          app.success(data.msg);
          setTimeout(function () {
            that.getdata();
          }, 1000);
        });
      });
    },
    orderCollect: function (e) {
      var that = this;
      var orderid = e.currentTarget.dataset.id;
			var index = e.currentTarget.dataset.index;
			var orderinfo = that.datalist[index];
      app.confirm('确定要收货吗?', function () {
				app.showLoading('提交中');
        app.post('ApiHanglvfeike/orderCollect', {orderid: orderid}, function (data) {
          app.showLoading(false);
          app.success(data.msg);
          setTimeout(function () {
            that.getdata();
          }, 1000);
        });
      });
    },
  }
};
</script>
<style>
.container{ width:100%;}

.order-content{display:flex;flex-direction:column}
.order-box{ width: 94%;margin:10rpx 3%;padding:6rpx 3%; background: #fff;border-radius:8px}
.order-box .head{ display:flex;width:100%; border-bottom: 1px #f4f4f4 solid; height: 70rpx; line-height: 70rpx; overflow: hidden; color: #999;justify-content:space-between}
.order-box .head .f1{display:flex;align-items:center;color:#333}
.order-box .head image{width:34rpx;height:34rpx;margin-right:4px}
.order-box .head .st0{ width: 140rpx; color: #ff8758; text-align: right; }
.order-box .head .st1{ width: 140rpx; color: #ffc702; text-align: right; }
.order-box .head .st2{ width: 140rpx; color: #ff4246; text-align: right; }
.order-box .head .st3{ width: 140rpx; color: #999; text-align: right; }
.order-box .head .st4{ width: 140rpx; color: #bbb; text-align: right; }
.order-box .head .st8{ width: 140rpx; color: #ff55ff; text-align: right; }

.order-box .content{display:flex;width: 100%; padding:16rpx 0px;border-bottom: 1px #f4f4f4 dashed;position:relative;align-items: center;}
.order-box .content:last-child{ border-bottom: 0; }
.order-box .content image{ width: 140rpx; height: 140rpx;}
.order-box .content .detail{display:flex;flex-direction:column;margin-left:14rpx;flex:1}
.order-box .content .detail .t1{font-size:26rpx; font-weight:blod ;line-height:36rpx;margin-bottom:10rpx;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;}
.order-box .content .detail .t2{height: 44rpx;line-height: 44rpx;color: #999;overflow: hidden;font-size: 24rpx;}
.order-box .content .detail .t3{display:flex;height:40rpx;line-height:40rpx;color: #ff4246;}
.order-box .content .detail .x1{ flex:1}
.order-box .content .detail .x2{ width:110rpx;font-size:32rpx;text-align:right;margin-right:8rpx}

.order-box .bottom{ width:100%; padding: 10rpx 0px; border-top: 1px #f4f4f4 solid; color: #555;}
.order-box .op{ display:flex;flex-wrap: wrap;justify-content:flex-end;align-items:center;width:100%; padding: 10rpx 0px; border-top: 1px #f4f4f4 solid; color: #555;}

.btn1{margin-left:20rpx; margin-top: 10rpx;max-width:160rpx;height:60rpx;line-height:60rpx;color:#fff;border-radius:3px;text-align:center;padding: 0 20rpx;}
.btn2{margin-left:20rpx; margin-top: 10rpx;max-width:160rpx;height:60rpx;line-height:60rpx;color:#333;background:#fff;border:1px solid #cdcdcd;border-radius:3px;text-align:center;padding: 0 20rpx;}
.member-content{padding-top:10rpx;font-size: 27rpx;color:#999;}
.member-content view{margin-bottom: 10rpx;}
</style>