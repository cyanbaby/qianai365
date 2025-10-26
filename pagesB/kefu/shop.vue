<template>
  <view class="page">
    <block v-if="isload">
      <!-- <view class="topsearch flex-y-center">
		<image class="img" @tap="toIndex" mode="aspectFill" :src="pre_url+'/upload/1/20250818/ea24343ce040461d1037c79bd67cffef.png'"></image>
		
		<view class="f1 flex-y-center">
			<image class="img" :src="pre_url+'/static/img/search_ico.png'"></image>
			<input :value="keyword" :placeholder="'输入'+t('店铺')+'昵称搜索'" placeholder-style="font-size:24rpx;color:#C2C2C2" @confirm="searchConfirm" @input="searchChange"></input>
		    
		</view>
	</view> -->
      <u-navbar :safeAreaInsetTop="false" :placeholder="false" height="52">
        <template #left>
          <view>
            <u-icon v-if="show_search" size="20" color="#fff" name="arrow-leftward" @click="hideSearch"></u-icon>
            <u--text v-else text="消息" color="#fff" size="18"></u--text>
          </view>
        </template>
        <template #center>
          <view>
            <view v-if="show_search" style="position: absolute; left: 46px; top: 11px; width: calc(100vw - 135px)">
              <u--input
                :value="keyword"
                clearable
                :placeholder="'输入' + t('店铺') + '昵称搜索'"
                prefixIcon="search"
                prefixIconStyle="font-size:30rpx;color:#909399"
                placeholderStyle="font-size:12px;color:#C2C2C2"
                :customStyle="{ backgroundColor: '#F3F3F3', width: '100%', boxSizing: 'border-box', height: '30px' }"
                @confirm="searchConfirm"
                @input="searchChange"></u--input>
            </view>
          </view>
        </template>
        <template slot="right">
          <view v-if="!show_search">
            <view class="header-right">
              <view class="header-right-item" @click="show_search = true">
                <image mode="aspectFit" class="header-right-img" :src="pre_url+'/static/taobao/static/img/kefu-shop-1.png'" />
              </view>
              <view class="header-right-item">
                <image mode="aspectFit" class="header-right-img" :src="pre_url+'/static/taobao/static/img/kefu-shop-2.png'" />
              </view>
              <view class="header-right-item">
                <fui-dropdown-menu
                  :isCheckbox="false"
                  splitLine
                  ref="dropdownMenu"
                  :size="28"
                  minWidth="200"
                  right="20"
                  left="auto"
                  radius="10"
                  :options="[
                    {
                      text: '创建对话',
                      value: 0
                    },
                    {
                      text: '添加朋友',
                      value: 1
                    }
                  ]"
                  @click="dropdownMenuTapItemClick">
                  <image
                    mode="aspectFit"
                    class="header-right-img"
                    :src="pre_url+'/static/taobao/static/img/kefu-shop-3.png'"
                    @tap="dropdownMenuTap" />
                </fui-dropdown-menu>
              </view>
            </view>
          </view>
          <view v-else>
            <u-button text="搜索" size="small" @click="searchConfirm"></u-button>
          </view>
        </template>
      </u-navbar>
      <view style="height: 62px; background-color: #f3f3f3"></view>
      <view class="content" v-if="datalist && datalist.length > 0">
        <view class="content-buttons">
          <view class="content-buttons-item active">全部</view>
          <view class="content-buttons-item">购物</view>
          <view class="content-buttons-item">秒送</view>
        </view>
        <block v-for="(item, index) in datalist" :key="index">
          <view class="item" @tap="goto" :data-url="'index?bid=' + item.bid" @longpress="showdel" :data-mid="item.mid">
            <view class="f1">
              <image :src="item.uheadimg"></image>
              <view class="t2">
                <text class="x1">{{ item.unickname }}</text>
                <text class="x2" v-if="item.msgtype == 'image'">[图片]</text>
                <text class="x2" v-else-if="item.msgtype == 'voice'">[语音]</text>
                <text class="x2" v-else-if="item.msgtype == 'video'">[小视频]</text>
                <text class="x2" v-else-if="item.msgtype == 'music'">[音乐]</text>
                <text class="x2" v-else-if="item.msgtype == 'news'">[图文]</text>
                <text class="x2" v-else-if="item.msgtype == 'link'">[链接]</text>
                <text class="x2" v-else-if="item.msgtype == 'miniprogram'">[小程序]</text>
                <text class="x2" v-else-if="item.msgtype == 'location'">[地理位置]</text>
                <text class="x2" v-else>{{ item.content }}</text>
                <text class="x3">{{ item.showtime }}</text>
              </view>
              <view class="r1">
                <u-tag text="官方" v-if="item.bid==0" plain size="mini" type="info"></u-tag>
              </view>
            </view>
            <view class="unread" v-if="item.noreadcount > 0">{{ item.noreadcount }}</view>
          </view>
        </block>
      </view>

      <nomore v-if="nomore"></nomore>
      <nodata v-if="nodata"></nodata>
      <popmsg ref="popmsg"></popmsg>
    </block>
    <loading v-if="loading"></loading>
    <dp-tabbar :opt="opt"></dp-tabbar>
  </view>
</template>

<script>
var app = getApp();
export default {
  data() {
    return {
      unread: 0,
      opt: {},
      loading: false,
      isload: false,
      pre_url: app.globalData.pre_url,

      st: 1,
      datalist: [],
      pagenum: 1,
      uid: 0,
      token: 0,
      keyword: '',
      nodata: false,
      nomore: false,
      auth_data: {},

      show_search: false
    };
  },
  onUnload: function () {},
  onHide: function () {},
  onShow: function () {
    this.getdata();
  },
  onLoad: function (opt) {
    this.opt = app.getopts(opt);
  },
  onPullDownRefresh: function () {
    this.getdata();
    uni.stopPullDownRefresh();
  },
  onReachBottom: function () {
    if (!this.nodata && !this.nomore) {
      this.pagenum = this.pagenum + 1;
      this.getdata(true);
    }
  },
  methods: {
    dropdownMenuTap() {
      this.$refs.dropdownMenu.show();
    },
    dropdownMenuTapItemClick(e) {
      console.log(e);
    },
    toIndex: function () {
      app.goto('/pages/index/index');
    },
    getdata: function (loadmore) {
      if (!loadmore) {
        this.pagenum = 1;
        this.datalist = [];
      }
      var that = this;
      var pagenum = this.pagenum;
      var datalist = this.datalist;
      var keyword = that.keyword;
      this.nomore = false;
      this.nodata = false;
      this.loading = true;
      app.get('ApiKefu/shop', { keyword: keyword, pagenum: pagenum, datalist: datalist }, function (res) {
        that.loading = false;
        if (res.status == 0) {
          app.alert(res.msg);
          return;
        }
        var data = res.datalist;
        if (pagenum == 1) {
          that.uid = res.uid;
          that.token = res.token;
          that.datalist = data;
          that.auth_data = res.auth_data;
          if (data.length == 0) {
            that.nodata = true;
          }
          that.loaded();
        } else {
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

    sendSocketMessage: function (msg) {
      if (this.socketOpen) {
        uni.sendSocketMessage({
          data: JSON.stringify(msg)
        });
      } else {
        socketMsgQueue.push(msg);
      }
    },
    receiveMessage: function (data) {
      if (data.type == 'tokehu') {
        this.getdata();
        return true;
      } else {
        return false;
      }
    },
    showdel: function (e) {
      return;
      var that = this;
      var mid = e.currentTarget.dataset.mid;
      uni.showActionSheet({
        itemList: ['删除'],
        success(res) {
          if (res.tapIndex >= 0) {
            app.post(
              'ApiAdminKefu/del',
              {
                mid: mid
              },
              function (d) {
                that.getdata();
              }
            );
          }
        },
        fail(res) {}
      });
    },
    searchChange: function (e) {
      // this.keyword = e.detail.value;
      this.keyword = e;
    },
    searchConfirm: function (e) {
      var that = this;
      // var keyword = e.detail.value;
      // that.keyword = keyword;
      that.getdata();
    },
    hideSearch: function () {
      this.show_search = false;
      this.keyword = '';
      this.getdata();
    }
  }
};
</script>
<style scoped lang="scss">
.topsearch {
  width: 94%;
  margin: 16rpx 3%;
}
.topsearch .f1 {
  height: 60rpx;
  border-radius: 30rpx;
  border: 0;
  background-color: #fff;
  flex: 1;
}
.topsearch .f1 .img {
  width: 24rpx;
  height: 24rpx;
  margin-left: 10px;
}
.topsearch .img {
  width: 40rpx;
  height: 40rpx;
  margin-right: 10px;
}
.topsearch .f1 input {
  height: 100%;
  flex: 1;
  padding: 0 20rpx;
  font-size: 28rpx;
  color: #333;
}

.content {
  width: 100%;
  //   margin: 10px 0;
  background: #fff;
}
.content .label {
  display: flex;
  width: 100%;
  padding: 16rpx;
  color: #666;
}
.content .label .t1 {
  flex: 1;
}
.content .label .t2 {
  width: 300rpx;
  text-align: right;
}

.content .item {
  box-sizing: border-box;
  width: 100%;
  padding: 20rpx;
  //   border-top: 1px #e5e5e5 solid;
  min-height: 112rpx;
  display: flex;
  align-items: center;
  position: relative;
}
.content .item::after {
  content: '';
  position: absolute;
  left: 20rpx;
  right: 20rpx;
  bottom: 0;
  height: 1px;
  background-color: #e5e5e5;
  transform: scaleY(0.5);
}
.content .item:first-child {
  border-top: 0;
}
.content .item image {
  width: 110rpx;
  height: 110rpx;
  border-radius: 10rpx;
  flex-shrink: 0;
}
.content .item .f1 {
  display: flex;
  flex: 1;
  overflow: hidden;
}
.content .item .f1 .t2 {
  display: flex;
  flex-direction: column;
  padding-left: 20rpx;
}
.content .item .f1 .t2 .x1 {
  color: #191917;
  font-size: 32rpx;
  margin-bottom: 10rpx;
}
.content .item .f1 .t2 .x2 {
  color: #999;
}
.content .item .f1 .t2 .x3 {
  font-size: 24rpx;
  color: #999;
}
.content .item .unread {
  position: absolute;
  width: 30rpx;
  height: 30rpx;
  color: #fff;
  background: #ff5620;
  text-align: center;
  border-radius: 50%;
  font-size: 20rpx;
  top: 8rpx;
  left: 110rpx;
}

.content .item .f2 {
  display: flex;
  flex-direction: column;
  width: 200rpx;
  text-align: right;
  border-left: 1px solid #eee;
}
.content .item .f2 .t1 {
  font-size: 40rpx;
  color: #666;
  height: 40rpx;
  line-height: 40rpx;
}
.content .item .f2 .t2 {
  font-size: 28rpx;
  color: #999;
  height: 50rpx;
  line-height: 50rpx;
}
.content .item .r1 {
  margin-left: auto;
  /deep/ .u-tag {
    opacity: 0.4;
  }
}
.content .content-buttons {
  width: 100%;
  display: flex;
  justify-content: start;
}
.content .content-buttons-item {
  padding: 20rpx 40rpx;
  font-size: 32rpx;
  color: #444;
  position: relative;
  line-height: 1;
}
.content .content-buttons-item::after {
  content: '';
  position: absolute;
  top: 20rpx;
  left: 0;
  height: 32rpx;
  width: 1px;
  background-color: #999;
  transform: scaleX(0.5);
}
.content .content-buttons-item:first-child::after {
  display: none;
}
.content .content-buttons-item.active {
  color: #000;
}

.page {
  min-height: 100vh;
  background: #fff;

  /deep/ .u-navbar__content {
    background-image: linear-gradient(to bottom, #ad0100, #e71417, #fefdfd);
  }

  .header-right {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .header-right-item {
    margin-left: 20px;
    height: 100%;
    display: flex;
    align-items: center;
  }

  .header-right-img {
    width: 20px;
    height: 20px;
  }
}
</style>
