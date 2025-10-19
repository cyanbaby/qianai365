<template>
  <view class="container">
    <view
      class="page"
      :style="{
        backgroundImage: `linear-gradient(-135deg, ${activeTab.backgroundColor1} 0%, ${activeTab.backgroundColor2} 100%)`
      }">
      <header class="ax-header" :style="{ backgroundColor: `rgba(190, 190, 190, ${headerOpacity})` }">
        <view class="ax-row">
          <navigator open-type="navigateBack">
            <view class="ax-back ax-iconfont ax-icon-arrow-left"></view>
          </navigator>
          <view class="ax-col">
            <view class="ax-tab" axTab>
              <ul class="ax-bounce-group ax-tab-header">
                <li v-cloak v-for="(item, i) in tabs" :key="i" :active="i === activeIndex" @click="activeIndex = i">
                  {{ item.tabLabel }}
                </li>
              </ul>
            </view>
          </view>
          <view class="ax-back ax-iconfont ax-icon-more"></view>
        </view>
      </header>
      <view class="ax-space-header"></view>
      <view class="vip-content">
        <view class="card">
          <view class="card-cat">
            <image
              class="ax-fadeInUp"
              v-for="(item, i) in tabs"
              :key="i"
              :src="item.catImg"
              alt=""
              v-show="i === activeIndex" />
          </view>
          <view class="p">
            有效期至2025.10.15
            <text class="ax-iconfont ax-icon-info-o-t"></text>
          </view>
          <view class="ax-flex-row" style="align-items: center">
            <view class="h1">{{ activeTab.roleLabel }}</view>
            <view class="card-daren ax-tag">达人</view>
          </view>
          <view class="card-level-imgs ax-flex-row">
            <image
              :class="{ active: i < activeTab.level }"
              src="/static/img/diamond.png"
              alt=""
              v-for="(item, i) in 5"
              :key="i" />
          </view>
          <view class="ax-flex-row">
            <view v-cloak>{{ activeTab.count }} / {{ activeTab.total }}</view>
            <view class="card-role">
              <text v-cloak>{{ activeTab.roleName }}</text>
              <text class="ax-iconfont ax-icon-right-t"></text>
            </view>
            <view>
              <text class="card-upgrade ax-btn ax-xxs">去升级</text>
            </view>
          </view>
          <view>
            <view class="progress">
              <progress
                :percent="activeTab.progress"
                :activeColor="activeTab.progressColor"
                :show-info="false"
                stroke-width="4"
                :border-radius="4"
                backgroundColor="rgba(0, 0, 0, 0.3)" />
            </view>
          </view>
        </view>
        <view class="ax-margin">
          <view class="ax-row" style="align-items: center">
            <view class="ax-col">开通签约达人解锁更多权益</view>
            <text href="###" class="ax-btn ax-sm ax-reverse ax-borderless sign">去签约</text>
          </view>
        </view>
        <view class="introduce" :class="{ 'introduce-active': activeTab.showActivity }">
          <!-- 介绍标题 -->
          <view class="introduce-title">
            <view class="h3">
              <text v-if="activeTab.showActivity">活动中心</text>
              <text v-else>{{ activeTab.roleLabel }}专享福利</text>
            </view>
            <image :src="activeTab.titleBg" alt="" />
          </view>
          <!-- 介绍文字图 -->
          <view class="introduce-item">
            <view v-if="activeTab.showActivity" class="introduce-active-content">
              <view class="introduce-active-box">
                <view class="introduce-active-box-tabs ax-row" :style="{ '--activeColor': activeTab.backgroundColor1 }">
                  <view
                    class="introduce-active-box-tab-item ax-col"
                    :class="{ active: activeTab.activityIndex === 0 }"
                    @click="activeTab.activityIndex = 0">
                    拉新活动
                  </view>
                  <view
                    class="introduce-active-box-tab-item ax-col"
                    :class="{ active: activeTab.activityIndex === 1 }"
                    @click="activeTab.activityIndex = 1">
                    签到活动
                  </view>
                  <view
                    class="introduce-active-box-tab-item ax-col"
                    :class="{ active: activeTab.activityIndex === 2 }"
                    @click="activeTab.activityIndex = 2">
                    GMV活动
                  </view>
                </view>
                <!-- 拉新活动 -->
                <view class="introduce-active-box-content ax-row" v-if="activeTab.activityIndex === 0">
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error">100</view>
                    <view class="ax-color-ignore">今日拉新</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">500.1</text>
                    </view>
                  </view>
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error">612</view>
                    <view class="ax-color-ignore">当月拉新</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">600.2</text>
                    </view>
                  </view>
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error">999</view>
                    <view class="ax-color-ignore">上月拉新</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">800.1</text>
                    </view>
                  </view>
                </view>
                <!-- 签到活动 -->
                <view class="introduce-active-box-content ax-row" v-if="activeTab.activityIndex === 1">
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error">100</view>
                    <view class="ax-color-ignore">今日签到</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">500.1</text>
                    </view>
                  </view>
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error">612</view>
                    <view class="ax-color-ignore">当月签到</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">600.2</text>
                    </view>
                  </view>
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error">999</view>
                    <view class="ax-color-ignore">上月签到</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">800.1</text>
                    </view>
                  </view>
                </view>
                <!-- GMV活动 -->
                <view class="introduce-active-box-content ax-row" v-if="activeTab.activityIndex === 2">
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error small">（本月）</view>
                    <view class="ax-color-error">100</view>
                    <view class="ax-color-ignore">商品GMV</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">500.1</text>
                      <text>/上月</text>
                    </view>
                  </view>
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error small">（本月）</view>
                    <view class="ax-color-error">612</view>
                    <view class="ax-color-ignore">活动GMV</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">600.2</text>
                      <text>/上月</text>
                    </view>
                  </view>
                  <view class="introduce-active-box-content-item ax-col">
                    <view class="ax-color-error small">（本月）</view>
                    <view class="ax-color-error">999</view>
                    <view class="ax-color-ignore">激励GMV</view>
                    <view class="ax-tag">
                      <text>￥</text>
                      <text class="big">800.1</text>
                      <text>/上月</text>
                    </view>
                  </view>
                </view>
              </view>
              <!-- tab底图 -->
              <view class="introduce-active-box-tabs-imgs">
                <image
                  class="introduce-active-box-tabs-img"
                  src="/static/img/vip-activity-tab-0.png"
                  v-show="activeTab.activityIndex === 0"
                  alt="" />
                <image
                  class="introduce-active-box-tabs-img"
                  src="/static/img/vip-activity-tab-1.png"
                  v-show="activeTab.activityIndex === 1"
                  alt="" />
                <image
                  class="introduce-active-box-tabs-img"
                  src="/static/img/vip-activity-tab-2.png"
                  v-show="activeTab.activityIndex === 2"
                  alt="" />
              </view>
              <!-- 线 -->
              <view class="introduce-active-box-line"></view>
              <!-- 底部按钮 -->
              <!-- 拉新活动 -->
              <view class="introduce-active-box-button add-fadeInDown" v-show="activeTab.activityIndex === 0">
                <view class="introduce-active-box-button-text ax-row">
                  <view class="ax-col">
                    <image src="/static/img/vip-activity-4.png" alt="" />
                  </view>
                  <view class="ax-col">
                    <navigator><image src="/static/img/vip-activity-5.png" alt="" /></navigator>
                  </view>
                </view>
                <view class="introduce-active-box-button-img ax-row">
                  <view class="ax-col">
                    <navigator>
                      <image src="/static/img/vip-activity-img-4.png" alt="" />
                      <view class="ax-color-brief">（完成每日任务）</view>
                    </navigator>
                  </view>
                  <view class="ax-col">
                    <navigator>
                      <view class="introduce-active-box-button-hongbao">￥729元</view>
                      <image src="/static/img/vip-activity-img-3.png" alt="" />
                      <view class="ax-color-brief">（每周领取一次）</view>
                    </navigator>
                  </view>
                </view>
              </view>
              <!-- 签到活动 -->
              <view class="introduce-active-box-button add-fadeInDown" v-show="activeTab.activityIndex === 1">
                <view class="introduce-active-box-button-text ax-row">
                  <view class="ax-col">
                    <image src="/static/img/vip-activity-2.png" alt="" />
                  </view>
                  <view class="ax-col">
                    <navigator><image src="/static/img/vip-activity-3.png" alt="" /></navigator>
                  </view>
                </view>
                <view class="introduce-active-box-button-img ax-row">
                  <view class="ax-col">
                    <navigator>
                      <image src="/static/img/vip-activity-img-1.png" alt="" />
                    </navigator>
                  </view>
                  <view class="ax-col">
                    <navigator>
                      <view class="introduce-active-box-button-hongbao">￥729元</view>
                      <image src="/static/img/vip-activity-img-3.png" alt="" />
                    </navigator>
                  </view>
                </view>
              </view>
              <!-- GMV活动 -->
              <view class="introduce-active-box-button add-fadeInDown" v-show="activeTab.activityIndex === 2">
                <view class="introduce-active-box-button-text ax-row">
                  <view class="ax-col">
                    <image src="/static/img/vip-activity-1.png" alt="" />
                  </view>
                  <view class="ax-col">
                    <navigator><image src="/static/img/vip-activity-3.png" alt="" /></navigator>
                  </view>
                </view>
                <view class="introduce-active-box-button-img ax-row">
                  <view class="ax-col">
                    <navigator>
                      <view class="introduce-active-box-button-shenhe">￥689元</view>
                      <image src="/static/img/vip-activity-img-2.png" alt="" />
                    </navigator>
                  </view>
                  <view class="ax-col">
                    <navigator>
                      <view class="introduce-active-box-button-hongbao">￥729元</view>
                      <image src="/static/img/vip-activity-img-3.png" alt="" />
                    </navigator>
                  </view>
                </view>
              </view>
              <!-- 详情标题 -->
              <view class="introduce-active-box-info-title">
                <image src="/static/img/vip-activity-line.png" alt="" />
              </view>
            </view>
            <!-- 简介文字 -->
            <image v-else :src="activeTab.textImg" alt="" />
          </view>
          <!-- 蒙板 -->
          <view class="introduce-mask" v-show="activeTab.showUnlock">您已解锁更高权益！</view>
          <view class="introduce-mask" v-show="activeTab.showOver">您已超越该级别！</view>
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
      activeIndex: 0, // 切换到第几个
      scrollTop: 0,
      tabs: [
        // 模拟数据
        {
          tabLabel: '青铜',
          roleLabel: '青铜会员',
          roleName: '青铜会员',
          level: 3, // 当前钻石数
          count: 0, // 当前经验
          total: 1, // 经验总数
          catImg: '/static/img/vip-title-cat-1.png',
          titleBg: '/static/img/vip-title-bg-1.png',
          textImg: '/static/img/vip-text-1.jpg',
          backgroundColor1: '#8f7054',
          backgroundColor2: '#a3836a',
          progress: 10, // 进度条
          progressColor: '#b1957e',
          showUnlock: false, // 您已解锁更高权益
          showOver: false, // 您已超越该级别
          showActivity: false, // 活动中心
          activityIndex: 1 // 活动中心默认选中第2个
        },
        {
          tabLabel: '白银',
          roleLabel: '白银会员',
          roleName: '白银会员',
          level: 4,
          count: 1,
          total: 5,
          catImg: '/static/img/vip-title-cat-2.png',
          titleBg: '/static/img/vip-title-bg-2.png',
          textImg: '/static/img/vip-text-2.jpg',
          backgroundColor1: '#545b6e',
          backgroundColor2: '#636e80',
          progress: 20,
          progressColor: '#848d96',
          showUnlock: false,
          showOver: false,
          showActivity: true,
          activityIndex: 1
        },
        {
          tabLabel: '黄金',
          roleLabel: '黄金会员',
          roleName: '黄金会员',
          level: 2,
          count: 5,
          total: 20,
          catImg: '/static/img/vip-title-cat-3.png',
          titleBg: '/static/img/vip-title-bg-3.png',
          textImg: '/static/img/vip-text-3.jpg',
          backgroundColor1: '#d1954f',
          backgroundColor2: '#9f6b3c',
          progress: 40,
          progressColor: '#ce8d49',
          showUnlock: true,
          showOver: false,
          showActivity: false,
          activityIndex: 1
        },
        {
          tabLabel: '钻石',
          roleLabel: '钻石会员',
          roleName: '钻石会员',
          level: 1,
          count: 20,
          total: 60,
          catImg: '/static/img/vip-title-cat-4.png',
          titleBg: '/static/img/vip-title-bg-4.png',
          textImg: '/static/img/vip-text-4.jpg',
          backgroundColor1: '#52487c',
          backgroundColor2: '#3d3751',
          progress: 60,
          progressColor: '#b8b6cc',
          showUnlock: false,
          showOver: true,
          showActivity: false,
          activityIndex: 1
        },
        {
          tabLabel: '翡翠',
          roleLabel: '翡翠会员',
          roleName: '翡翠会员',
          level: 3,
          count: 60,
          total: 120,
          catImg: '/static/img/vip-title-cat-5.png',
          titleBg: '/static/img/vip-title-bg-5.png',
          textImg: '/static/img/vip-text-5.jpg',
          backgroundColor1: '#8ebb7a',
          backgroundColor2: '#376324',
          progress: 80,
          progressColor: '#5b8747',
          showUnlock: false,
          showOver: false,
          showActivity: false,
          activityIndex: 1
        },
        {
          tabLabel: '王者',
          roleLabel: '王者会员',
          roleName: '(星探)经纪人',
          level: 5,
          count: 120,
          total: 200,
          catImg: '/static/img/vip-title-cat-6.png',
          titleBg: '/static/img/vip-title-bg-6.png',
          textImg: '/static/img/vip-text-6.jpg',
          backgroundColor1: '#040a6c',
          backgroundColor2: '#030746',
          progress: 90,
          progressColor: '#0c147a',
          showUnlock: false,
          showOver: false,
          showActivity: false,
          activityIndex: 1
        }
      ]
    };
  },
  onLoad: function (e) {},
  computed: {
    activeTab() {
      return this.tabs[this.activeIndex];
    },
    headerOpacity() {
      return (this.scrollTop - 20) / 200;
    }
  },
  onPageScroll: function (e) {
    try {
      this.scrollTop = e.scrollTop;
    } catch (error) {
      console.log(error);
    }
  },
  onPullDownRefresh: function (e) {
    uni.stopPullDownRefresh();
  },
  watch: {},
  mounted() {}
};
</script>

<style scoped>
@import 'https://wj.qianaicm.cn/static/taobao/css/ax.css';
@import 'https://wj.qianaicm.cn/static/taobao/css/ax-response.css';
.page {
  width: 100%;
  min-height: 100dvb;
  color: #fff;
  position: relative;
  transition: all 0.2s;
  background-color: #333;
}

.page::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  content: ' ';
  z-index: 1;
  pointer-events: none;
  background: url(/static/img/vip-bg-1.png) no-repeat left 28vw;
  background-size: 60vmin;
}

.page::before {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  content: ' ';
  z-index: 1;
  pointer-events: none;
  background: url(/static/img/vip-bg-2.png) no-repeat right top;
  background-size: 50vmin;
}

/* .page-bg-1 {
  background-image: linear-gradient(135deg, #8f7054 0%, #a3836a 100%);
} */

.ax-header {
  box-shadow: none !important;
}

.ax-header .ax-iconfont {
  color: #fff !important;
}

.ax-tab {
  min-height: 0;
  height: auto;
}

.ax-tab li {
  height: 4.4rem;
  line-height: 4.4rem;
  color: #fff;
  opacity: 0.85;
}

.ax-tab li:last-of-type {
  margin: 0;
}

.ax-tab li[active] {
  color: #fff;
  opacity: 1;
}

.ax-tab li[active]::after {
  background-color: #fff;
  height: 0.3rem;
  border-radius: 0.3rem;
  bottom: 18%;
  width: 70%;
}

.vip-content {
  padding: 1.5rem;
  position: relative;
  z-index: 20;
}

.card {
  background-color: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 2rem rgba(100, 100, 100, 0.1);
  border-radius: 1.6rem;
  padding: 1.5rem;
  color: #fff;
  margin-top: 2rem;
  position: relative;
}

.card-cat {
  position: absolute;
  right: 5%;
  bottom: 30%;
}

.card-cat img {
  width: 35vw;
}

.card .p {
  padding: 0 0 0.5rem;
  font-size: 1.2rem;
}

.card .p .ax-iconfont {
  font-size: 1.2rem;
  color: #fff;
  margin-left: 0.2rem;
}

.vip-content .h1 {
  font-size: 2.4rem;
  margin: 0;
  line-height: 1.25;
}

.card-daren {
  margin-left: 1rem;
  font-size: 2rem;
  border-radius: 0.8rem;
  color: #ede0da;
  background-image: linear-gradient(135deg, #7a6b69, #4d4646);
  border: none;
  font-family: '宋体';
  font-weight: bold;
}

.card-level-imgs {
  margin: 0.5rem 0 1rem;
}

.card-level-imgs img {
  width: 1rem;
  height: auto;
  margin-right: 0.3rem;
  opacity: 0.3;
}

.card-level-imgs img.active {
  opacity: 1;
}

.card-role {
  margin: 0 0.8rem 0 3rem;
}

.card-upgrade {
  background-color: rgba(255, 255, 255, 0.5);
}

.progress {
  margin-top: 0.5rem;
}

.sign {
  background-color: rgba(255, 255, 255, 0.16) !important;
}

.introduce {
  background: #fff;
  border-radius: 1.6rem;
  position: relative;
  overflow: hidden;
}

.introduce-active {
  background-color: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 2rem rgba(100, 100, 100, 0.1);
}

.introduce-title {
  text-align: center;
}

.introduce-title .h3 {
  position: relative;
  z-index: 2;
  font-size: 1.8rem;
  line-height: 1.5;
  padding: 0.8rem 0 1rem;
  letter-spacing: 0.1rem;
  text-shadow: 0.2rem 0.2rem 0.2rem rgba(0, 0, 0, 0.3);
  font-weight: normal;
}

.introduce-title img {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  height: 5rem;
}

.introduce-item {
  color: #525458;
  text-align: center;
  padding: 2rem 0;
}

.introduce-item img {
  width: 100%;
  height: auto;
}

.introduce-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  color: #fff;
  font-size: 2.2rem;
  line-height: 1.5;
  padding: 20rem 0;
  text-align: center;
  z-index: 30;
}

.introduce-active-content {
  padding: 1.5rem;
}

.introduce-active-box {
  position: absolute;
  left: 1.5rem;
  width: calc(100% - 3rem);
  height: auto;
}

.introduce-active-box-tabs-img {
  width: 100%;
  height: auto;
}

.introduce-active-box-tabs {
  margin-bottom: 2rem;
}

.introduce-active-box-tab-item {
  font-size: 1.4rem;
  line-height: 4.5rem;
  position: relative;
  color: #fff;
}

.introduce-active-box-tab-item::after {
  content: ' ';
  position: absolute;
  bottom: 0;
  left: 25%;
  width: 50%;
  height: 0.5rem;
  background-image: linear-gradient(90deg, #fdefee, #ea4f46);
  border-radius: 0.1rem;
  height: 0;
  transition: all 0.2s ease-in-out;
}

.introduce-active-box-tab-item.active {
  color: var(--activeColor);
}

.introduce-active-box-tab-item.active::after {
  height: 0.5rem;
}

.introduce-active-box-content-item {
  position: relative;
}

.introduce-active-box-content-item:after {
  content: ' ';
  position: absolute;
  top: 20%;
  right: 0;
  bottom: 20%;
  width: 0.2rem;
  background-image: linear-gradient(to top, #fff 0%, #fd8813 100%);
  border-radius: 0.1rem;
}

.introduce-active-box-content .introduce-active-box-content-item:last-of-type::after {
  display: none;
}

.introduce-active-box-content-item .ax-color-error {
  font-size: 2rem;
}

.introduce-active-box-content-item .ax-color-error.small {
  font-size: 1rem;
  line-height: 1;
}

.introduce-active-box-content-item .ax-color-ignore {
  font-size: 1rem;
  margin: 0.4rem 0 0.8rem;
}

.introduce-active-box-content-item .ax-tag {
  color: #fff;
  background-image: linear-gradient(135deg, #fd8813, #fc131e);
  font-size: 1rem;
  padding: 0.1rem 0.5rem;
  line-height: 1.25;
  height: auto;
  align-items: baseline;
}

.introduce-active-box-content-item .ax-tag .big {
  font-size: 1.5rem;
}

.introduce-active-box-line {
  width: 100%;
  border-bottom: 1px dashed #fff;
  margin: 3rem 0;
}

.introduce-active-box-button-text img {
  height: auto;
  width: 60%;
}

.introduce-active-box-button-img {
  margin: 2rem 0 3rem;
}

.introduce-active-box-button-img img {
  height: 15rem;
  width: auto;
  transform: translateX(2.5%);
}

.introduce-active-box-button-img .ax-col {
  position: relative;
}

.introduce-active-box-button .ax-color-brief {
  color: rgba(255, 255, 255, 0.6);
}

.introduce-active-box-button-hongbao {
  position: absolute;
  top: 8rem;
  left: 0;
  width: 100%;
  font-size: 1.4rem;
  color: #fde6b1;
  z-index: 10;
}

.introduce-active-box-button-shenhe {
  position: absolute;
  top: 6.2rem;
  left: 0;
  width: 100%;
  font-size: 1.4rem;
  color: #fde6b1;
  z-index: 10;
}

.introduce-active-box-info-title {
  margin: 2rem 0;
}

.introduce-active-box-info-title img {
  width: 100%;
  height: auto;
}
</style>
<!-- <template>
<view class="container">
	<block v-if="isload">
		<view class="topbg" :style="'background:url(' + pre_url + '/static/img/lv-topbg.png) no-repeat;background-size:100%'">
			<view class="topinfo" :style="'background:url(' + pre_url + '/static/img/lv-top.png);background-size:100% 320rpx;'">
				<view class="topuserinfo">
					<image :src="userinfo.headimg" background-size="cover" class="headimg"></image>
					<view class="info">
						<view class="nickname">{{userinfo.nickname}}</view>
						<view class="flex">
							<view class="user-level" v-if="userlevel">
								<image class="level-img" v-if="userlevel.icon" :src="userlevel.icon"></image>
								<view class="level-name">{{userlevel.name}}</view>
							</view>
						</view>
						<view class="downlevel" style="margin-top: 10rpx;color: #fff;font-size: 24rpx;" v-if="showleveldown">
							<view v-if="userinfo.isauto_down==1">已降级，需购买{{userinfo.buyproname}}才可恢复等级</view>
							<view v-else>还差{{userinfo.leveldowncommission}}佣金，降为{{userinfo.leveldownname}}</view>
						</view>
						<view class="endtime" v-if="userinfo.levelendtime > 0">到期时间：{{dateFormat(userinfo.levelendtime,'Y年m月d日')}}</view>
						<view class="endtime" v-if="userlevel && userlevel.areafenhong == 1 && userinfo.province">代理区域：{{userinfo.province}}</view>
						<view class="endtime" v-if="userlevel && userlevel.areafenhong == 2 && userinfo.province && userinfo.city">代理区域：{{userinfo.province}},{{userinfo.city}}</view>
						<view class="endtime" v-if="userlevel && userlevel.areafenhong == 3 && userinfo.province && userinfo.city && userinfo.area">代理区域：{{userinfo.province}},{{userinfo.city}},{{userinfo.area}}</view>
						<view class="endtime" v-if="userlevel && userlevel.areafenhong == 10 && userinfo.largearea">代理区域：{{userinfo.largearea}}</view>
					</view>
					<view class="set" @tap="goto" data-url="set"><text class="fa fa-cog"></text></view>
				</view>
				
				<view class="progressinfo" v-if="hasnext && showprogress">
					<view class="t1">
						<view class="n1">{{nextlevel.now_team_yeji}}</view>距{{nextlevel.name}}还需{{up_yeji}}
					</view>
					<view class="t2">
						<view class="tname">{{t('团队业绩')}}</view>
						<progress class="pinfo" :percent="progress" border-radius="3" activeColor="#fff" backgroundColor="#FFD1C9" active="true"></progress>
					</view>
				</view>
			</view>
			<view class="upbtn" :style="'background:url(' + pre_url + '/static/img/lv-upbtn.png) no-repeat;background-size:100%'" @tap="goto" :data-url="opt.id ? 'levelup?id='+opt.id : 'levelup'">我要升级</view>
		</view>
		<view style="width:100%;height:20rpx;background-color:#f6f6f6"></view>
		<view class="explain">
			<view class="f1"> — 等级特权 — </view>
			<view class="f2" v-if="userlevel">
				<parse :content="userlevel.explain" />
			</view>
		</view>
	</block>
	<loading v-if="loading"></loading>
	<dp-tabbar :opt="opt"></dp-tabbar>
	<popmsg ref="popmsg"></popmsg>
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
			menuindex:-1,
			
			pre_url:app.globalData.pre_url,
      userinfo: [],
      userlevel: {},
      sysset: [],
			showleveldown:false,
			progress: 0,
			hasnext:0,
			showprogress:0,
			nextlevel: [],
			up_yeji:0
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
			app.post('ApiMy/levelinfo', {id:that.opt.id}, function (res) {
				that.loading = false;
				if (res.userinfo) {
					that.userinfo = res.userinfo;
					that.userlevel = res.userlevel ?? {};
					that.showleveldown = res.showleveldown
					that.show = true;
				}
				if(res.nextlevel){
					that.nextlevel = res.nextlevel;
					that.progress = res.nextlevel.progress;
					that.up_yeji = Math.ceil(res.nextlevel.up_team_yeji-res.nextlevel.now_team_yeji);
					if(that.up_yeji < 0){
						that.up_yeji = 0
					}
				}
				that.hasnext = res.hasnext;
				that.showprogress = res.showprogress;
				that.loaded();
			});
		},
  }
};
</script>
<style>
page{background:#fff}
.topbg{width:100%;display:flex;flex-direction:column;align-items:center;padding-bottom:30rpx}
.topinfo{margin-top:70rpx;width:670rpx;height:320rpx;padding:60rpx 50rpx;display:flex;justify-content:center;position:relative;flex-direction: column;}
.topinfo .topuserinfo{display: flex;}
.topinfo .headimg{width:120rpx;height:120rpx;border-radius:50%;}
.topinfo .info{display:flex;flex:auto;flex-direction:column;padding-left:20rpx;min-height:120rpx;justify-content: center;}
.topinfo .info .nickname{font-size:36rpx;font-weight:bold;color:#fff;margin-bottom:10rpx}
.topinfo .info .endtime{color:#fff;font-size:24rpx;margin-top:10rpx}
.topinfo .set{position:absolute;top:30rpx;right:40rpx;width:70rpx;height:70rpx;line-height:70rpx;font-size:50rpx;text-align:center;color:#fff}

.topbg .upbtn{margin-top:10rpx;width:660rpx;height:110rpx;line-height:90rpx;text-align:center;color:#fff;font-size:32rpx;}

.user-level{color:#b48b36;background-color:#ffefd4;margin-top:4rpx;width:auto;height:36rpx;border-radius:18rpx;padding:0 20rpx;display:flex;align-items:center}
.user-level .level-img {width:32rpx;height:32rpx;margin-right:6rpx;margin-left:-14rpx;border-radius:50%}
.user-level .level-name {font-size:24rpx;}

.explain{ width:100%;margin:20rpx 0;}
.explain .f1{width:100%;text-align:center;font-size:30rpx;color:#333;font-weight:bold;height:50rpx;line-height:50rpx}
.explain .f2{padding:20rpx;background-color:#fff}

.container .progressinfo{width:100%;display:flex;width:100%;flex-direction: column;}
.container .progressinfo .t1{text-align:left;color:#fff;font-size: 24rpx;}
.container .progressinfo .t1 .n1{display:inline-block;font-size: 38rpx;margin-right:10rpx;}
.container .progressinfo .t2{display:flex;align-items:center;}
.container .progressinfo .tname{font-size:24rpx;color:#fff;max-width: 30%; white-space: nowrap;overflow: hidden;text-overflow: ellipsis;margin-right: 10rpx;}
.container .progressinfo .pinfo{width: 70%;height: 12rpx;}

</style> -->