<template>
<view class="container">
	<block v-if="isload">
		<view class="order-content">
			<block v-for="(item, index) in datalist" :key="index">
				<view class="order-box" @tap="goto" :data-url="'detail?id=' + item.id">
					<view class="head">
              <view class="f1">确收金额：￥{{item.amount}}</view>
              <text  class="st0">奖励金额：￥{{item.commission}} </text>
			  </view>

					<block v-for="(item2, idx) in item.member" :key="idx">
						<view class="content">
							<view>
								<image :src="item2.headimg" mode='aspectFill'></image>
							</view>
							<view class="detail">
								<text class="t1">会员昵称:{{item2.nickname}}</text>
								
							</view>
						</view>
					</block>
         
					<!-- <view class="bottom">
						<view>拉新时间:{{item.createtime}} </view>
					</view> -->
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
      app.post('ApiMy/memberHuodongBaoming', {pagenum: pagenum,proid:2}, function (res) {
      				that.loading = false;
        var data = res;
      		console.log(data)
        if (pagenum == 1) {
      					that.datalist = data.datalist;
          if (data.count == 0) {
            that.nodata = true;
          }
      					that.loaded();
        }else{
          if (data.count == 0) {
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
			if(st == 5){
				app.goto('refundlist');return;
			}
      this.st = st;
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 0
      });
      this.getdata();
    },
		
			fenquGopay(type){
				let that = this;
				let selectfenqinum = type;
				that.loading = true;
				app.post('ApiOrder/saveFenqidata',{orderid:that.fenqiorderid,select_fenqi_type:selectfenqinum}, function(res){
					that.loading = false;
					if(res.status == 1){
						app.success(res.msg);
						app.goto('/pagesExt/pay/pay?id=' + res.payorderid,'redirectTo');
					}else{
						app.error(res.msg)
					}
				})
			},
			fenqiDetails(item){
				let that = this;
				that.fenqiorderid = item.id;
				that.loading = true;
				app.post('ApiOrder/getFenqidata',{orderid:item.id}, function(res){
					that.loading = false;
					if(res.status == 1){
						that.fenqiDetailsLsit = Object.values(res.data);
						that.fenqiDetailsLsit.forEach(item => {
							// item.check = false;
							if(item.status == 0){
								that.fenqibut_status = true;
							}
						})
						that.$nextTick( () => {
							that.$refs.fenqidetails.open();
						})
					}else{
						app.error(res.msg)
					}
				})
			},//查看评测状态和跳转链接
			toevaluate: function (e) {
				app.showLoading();
				var that = this;
				var orderid = e.currentTarget.dataset.id;
				app.post('ApiOrder/pingceOrder', {id: orderid}, function (data) {
		      app.showLoading(false);
					if(data.status == 1)
						app.goto(data.url);
					else
						app.error(data.msg);
				});
			},
			//查看评测报告
			viewReport: function (e) {
				this.reportShow = !this.reportShow;
				app.showLoading();
				var that = this;
				var orderid = e.currentTarget.dataset.id;
				app.post('ApiOrder/pingceOrder', {id: orderid}, function (data) {
		      app.showLoading(false);
					if(data.status == 2)
						that.reportArr = data.report_arr;
					else
						app.error(data.msg);
				});
			},
			
			changeReportDialog:function(){
				this.reportShow = !this.reportShow
			},
    toclose: function (e) {
      var that = this;
      var orderid = e.currentTarget.dataset.id;
      app.confirm('确定要关闭该订单吗?', function () {
				app.showLoading('提交中');
        app.post('ApiOrder/closeOrder', {orderid: orderid}, function (data) {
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
        app.post('ApiOrder/delOrder', {orderid: orderid}, function (data) {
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
				if(app.globalData.platform == 'wx' && orderinfo.wxpaylog && orderinfo.wxpaylog.is_upload_shipping_info == 1){
					// #ifdef MP-WEIXIN
					app.post('ApiOrder/orderCollectBefore', {orderid: orderid}, function (data) {
						app.showLoading(false);
						if(data.status != 1){app.error(data.msg);return;}
						else{
							if (wx.openBusinessView) {
							  wx.openBusinessView({
							    businessType: 'weappOrderConfirm',
							    extraData: {
							      merchant_id: orderinfo.wxpaylog.mch_id,
							      merchant_trade_no: orderinfo.wxpaylog.ordernum,
							      transaction_id: orderinfo.wxpaylog.transaction_id
							    },
							    success(res) {
							      //dosomething
										console.log('openBusinessView success')
										console.log(res)
										app.post('ApiOrder/orderCollect', {orderid: orderid}, function (data2) {
											app.showLoading(false);
											app.success(data2.msg);
											setTimeout(function () {
												that.getdata();
											}, 1000);
										});
							    },
							    fail(err) {
							      //dosomething
										console.log('openBusinessView fail')
										console.log(err)
							    },
							    complete() {
							      //dosomething
							    }
							  });
							} else {
							  //引导用户升级微信版本
								app.error('请升级微信版本');
								console.log('openBusinessView error')
							}
						}
					});
					// #endif
				}else{
					app.post('ApiOrder/orderCollect', {orderid: orderid}, function (data) {
						app.showLoading(false);
						app.success(data.msg);
						setTimeout(function () {
							that.getdata();
						}, 1000);
					});
				}
      });
    },
    //转单上级审核
    transferOrder:function(e){
      var orderid = e.currentTarget.dataset.orderid;
      app.showLoading();
      app.post('ApiTransferOrderParentCheck/transferOrder', {id: orderid}, function (data) {
        app.showLoading(false);
        if(data.status == 0){
          app.error(data.msg);
        }else{
          app.alert(data.msg);
          setTimeout(function () {
            this.getdata();
          }, 1000);
        }
      });
    },
		logistics:function(e){
			var index = e.currentTarget.dataset.index;
			var orderinfo = this.datalist[index];
			var express_com = orderinfo.express_com
			var express_no = orderinfo.express_no
			var express_content = orderinfo.express_content
			var express_type = orderinfo.express_type
			var prolist = orderinfo.prolist
			console.log(express_content)
			if(!express_content){
				app.goto('/pagesExt/order/logistics?express_com=' + express_com + '&express_no=' + express_no+'&type='+express_type);
			}else{
				express_content = JSON.parse(express_content);
				for(var i in express_content){
					if(express_content[i].express_ogids){
						var express_ogids = (express_content[i].express_ogids).split(',');
						console.log(express_ogids);
						var express_oglist = [];
						for(var j in prolist){
							if(app.inArray(prolist[j].id+'',express_ogids)){
								express_oglist.push(prolist[j]);
							}
						}
						express_content[i].express_oglist = express_oglist;
					}
				}
				this.express_content = express_content;
				console.log(express_content);
				this.$refs.dialogSelectExpress.open();
			}
		},
		hideSelectExpressDialog:function(){
			this.$refs.dialogSelectExpress.close();
		},
		showhxqr:function(e){
			this.hexiao_qr = e.currentTarget.dataset.hexiao_qr
			this.hexiao_num_remain = e.currentTarget.dataset.hexiao_num_remain
			this.$refs.dialogHxqr.open();
		},
		closeHxqr:function(){
			this.$refs.dialogHxqr.close();
		},
		searchConfirm:function(e){
			this.keyword = e.detail.value;
      this.getdata(false);
		},
		showhxqr2:function(e){
      var that = this;
			var leftnum = e.currentTarget.dataset.num - e.currentTarget.dataset.hxnum;
			this.hxogid = e.currentTarget.dataset.id;
			if(leftnum <= 0){
				app.alert('没有剩余核销数量了');return;
			}
			var hxnumlist = [];
			for(var i=0;i<leftnum;i++){
				hxnumlist.push((i+1)+'');
			}
			var hexiao_tip = e.currentTarget.dataset.hexiao_tip;
			that.hexiao_tip = hexiao_tip;
      if (hxnumlist.length > 6) {
				that.hxnumlist = hxnumlist;
        that.selecthxnumDialogShow = true;
        that.hxnum = '';
      } else {
        uni.showActionSheet({
          itemList: hxnumlist,
          success: function (res) {
						if(res.tapIndex >= 0){
							that.hxnum = hxnumlist[res.tapIndex];
							that.gethxqr();
						}
          }
        });
      }
		},
		gethxqr(){
      var that = this;
			var hxnum = this.hxnum;
			var hxogid = this.hxogid;
			if(!hxogid){
				app.alert('请选择要核销的商品');return;
			}
			if(!hxnum){
				app.alert('请选择核销数量');return;
			}
			app.showLoading();
			app.post('ApiOrder/getproducthxqr', {hxogid: hxogid,hxnum:hxnum}, function (data) {
				app.showLoading(false);
				if(data.status == 0){
					app.alert(data.msg);
				}else{
					that.hexiao_qr = data.hexiao_qr
					that.$refs.dialogHxqr.open();
				}
			});
		},
    hxnumRadioChange: function (e) {
      var that = this;
      var index = e.currentTarget.dataset.index;
			this.hxnum = this.hxnumlist[index];
			setTimeout(function(){
				that.selecthxnumDialogShow = false;
				that.gethxqr();
			},200)
    },
		hideSelecthxnumDialog:function(){
			this.selecthxnumDialogShow = false;
		},
		anotherOrder(e){
			var prodata = [];
			for (var i = 0; i < e.prolist.length; i++) {
			  prodata.push(e.prolist[i].proid + ',' + e.prolist[i].ggid + ',' + e.prolist[i].num);
			}
			app.goto('/pagesZ/shop/buy?prodata=' + prodata.join('-'));
		}
  }
};
</script>
<style>
.container{ width:100%;}
.topsearch{width:94%;margin:10rpx 3%;}
.topsearch .f1{height:60rpx;border-radius:30rpx;border:0;background-color:#fff;flex:1}
.topsearch .f1 .img{width:24rpx;height:24rpx;margin-left:10px}
.topsearch .f1 input{height:100%;flex:1;padding:0 20rpx;font-size:28rpx;color:#333;}
.order-content{display:flex;flex-direction:column}
.order-box{ width: 94%;margin:10rpx 3%;padding:6rpx 3%; background: #fff;border-radius:8px}
.order-box .head{ display:flex;width:100%; border-bottom: 1px #f4f4f4 solid; height: 70rpx; line-height: 70rpx; overflow: hidden; color: #999;}
.order-box .head .f1{display:flex;align-items:center;color:#333}
.order-box .head image{width:34rpx;height:34rpx;margin-right:4px}
.order-box .head .st0{ width: 350rpx; color: #ff8758; text-align: right; }
.order-box .head .st1{ width: 140rpx; color: #ffc702; text-align: right; }
.order-box .head .st2{ width: 140rpx; color: #ff4246; text-align: right; }
.order-box .head .st3{ width: 140rpx; color: #999; text-align: right; }
.order-box .head .st4{ width: 140rpx; color: #bbb; text-align: right; }
.order-box .head .st8{ width: 140rpx; color: #ff55ff; text-align: right; }

.order-box .content{display:flex;width: 100%; padding:16rpx 0px;border-bottom: 1px #f4f4f4 dashed;position:relative;align-items: center;}
.order-box .content:last-child{ border-bottom: 0; }
.order-box .content image{ width: 140rpx; height: 140rpx;}
.order-box .content .detail{display:flex;flex-direction:column;margin-left:14rpx;flex:1}
.order-box .content .detail .t1{font-size:26rpx;line-height:36rpx;margin-bottom:10rpx;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;}
.order-box .content .detail .t2{height: 44rpx;line-height: 44rpx;color: #999;overflow: hidden;font-size: 24rpx;}
.order-box .content .detail .t3{display:flex;height:40rpx;line-height:40rpx;color: #ff4246;}
.order-box .content .detail .x1{ flex:1}
.order-box .content .detail .x2{ width:110rpx;font-size:32rpx;text-align:right;margin-right:8rpx}

.order-box .bottom{ width:100%; padding: 10rpx 0px; border-top: 1px #f4f4f4 solid; color: #555;}
.order-box .op{ display:flex;flex-wrap: wrap;justify-content:flex-end;align-items:center;width:100%; padding: 10rpx 0px; border-top: 1px #f4f4f4 solid; color: #555;}

.btn1{margin-left:20rpx; margin-top: 10rpx;max-width:160rpx;height:60rpx;line-height:60rpx;color:#fff;border-radius:3px;text-align:center;padding: 0 20rpx;}
.btn2{margin-left:20rpx; margin-top: 10rpx;max-width:160rpx;height:60rpx;line-height:60rpx;color:#333;background:#fff;border:1px solid #cdcdcd;border-radius:3px;text-align:center;padding: 0 20rpx;}

.hxqrbox{background:#fff;padding:50rpx;position:relative;border-radius:20rpx}
.hxqrbox .img{width:400rpx;height:400rpx}
.hxqrbox .txt{color:#666;margin-top:20rpx;font-size:26rpx;text-align:center}
.hxqrbox .close{width:50rpx;height:50rpx;position:absolute;bottom:-100rpx;left:50%;margin-left:-25rpx;border:1px solid rgba(255,255,255,0.5);border-radius:50%;padding:8rpx}
.tgr{font-size: 24rpx;}

.pstime-item{display:flex;border-bottom: 1px solid #f5f5f5;padding:20rpx 30rpx;}
.pstime-item .radio{flex-shrink:0;width: 32rpx;height: 32rpx;background: #FFFFFF;border: 2rpx solid #BFBFBF;border-radius: 50%;margin-right:30rpx}
.pstime-item .radio .radio-img{width:100%;height:100%}
.pdl10{padding-left: 10rpx;}

.fenqi-popup-view{width: 640rpx;height:880rpx;background: #fff;padding:20rpx 30rpx;border-radius:10rpx;}
.fenqi-details-list{width: 100%;height: 700rpx;}
.fenqi-details-list .options-fenqilist{width: 100%;border: 1px #f4f4f4 solid;padding: 15rpx 25rpx;margin: 10rpx 0rpx 10rpx;border-radius:10rpx;}
.fenqi-details-list .options-fenqilist .fenqilist-view{}
.options-fenqilist .fenqilist-view .lable-text{font-size: 24rpx;color: #555;}
.options-fenqilist .fenqilist-view .content-text{font-size: 24rpx;color:#333;font-weight: bold;}
.fenqi-but-view{width: 100%;display: flex;flex-direction: row;justify-content: space-around;align-items: center;}
.fenqi-but-view .tisp-text{font-size: 22rpx;color: #666;width: 100%;text-align: center;}
.binfo-name{font-weight: bold;}
.binfo-name text{margin-right: 10rpx;}
.member-content{padding-top:10rpx;font-size: 27rpx;color:#999;}
.member-content view{margin-bottom: 10rpx;}
.clist-item{display:flex;border-bottom: 1px solid #f5f5f5;padding:20rpx 30rpx;}
</style>