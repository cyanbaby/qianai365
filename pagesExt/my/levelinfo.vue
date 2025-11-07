<template>
    <view class="container">
        <view
            class="page"
            :style="{
                backgroundImage: `linear-gradient(-135deg, ${activeTab.backgroundColor1} 0%, ${activeTab.backgroundColor2} 100%)`
            }">
            <view class="bg">
                <image mode="widthFix" :src="pre_url+'/static/img/vip-page-bg.png'" style="width: 100%" />
            </view>
            <view class="header">
                <u-navbar
                    :safeAreaInsetTop="false"
                    :placeholder="false"
                    @rightClick="rightClick"
                    autoBack
                    leftIconColor="#fff"
                    height="52"
                    :bgColor="`rgba(190, 190, 190, ${headerOpacity})`">
                    <template #center>
                        <u-tabs
                            :list="tabs"
							:current="activeIndex" 
                            keyName="tabLabel"
                            :activeStyle="{ color: '#fff' }"
                            :inactiveStyle="{ color: 'rgba(255, 255, 255, 0.85)' }"
                            lineColor="#fff"
                            @click="tabsClick"></u-tabs>
                    </template>
                    <template slot="right">
                        <view :key="activeIndex">
                            <view v-show="activeIndex == 5" class="star">
                                <view url="/pagesExt/my/starscout">
                                    <image
                                        mode="heightFix"
                                        :src="pre_url+'/static/img/vip-title-right-star.png'"
                                        style="height: 40px" />
                                </view>
                            </view>
                        </view>
                    </template>
                </u-navbar>
            </view>
            <view style="height: 44px"></view>
            <view class="vip-content">
                <view class="card">
                    <view class="card-cat">
                        <u-transition v-for="(item, i) in tabs" :show="i === activeIndex" mode="fade" :key="i">
                            <image class="img" mode="widthFix" :src="item.catImg" v-if="i === activeIndex" />
                        </u-transition>
                    </view>
                    <view class="p">
                        <text style="margin-right: 2px">有效期至{{endtime}}</text>
                        <u-icon name="info-circle" color="#fff" size="12"></u-icon>
                    </view>
                    <view class="flex-row">
                        <view class="h1">{{ activeTab.roleLabel }}</view>
                        <view class="card-daren">达人</view>
                    </view>
                    <view class="card-level-imgs flex-row">
                        <image
                            class="img"
                            mode="widthFix"
                            :class="{ active: i < activeIndex+1 }"
                            :src="pre_url+'/static/taobao/static/img/diamond.png'"
                            alt=""
                            v-for="(item, i) in 6"
                            :key="i" />
                    </view>
                    <view class="flex-row" style="font-size: 12px;">
                        <view v-cloak>{{ activeTab.count }} / {{ activeTab.total }}</view>
                        <view class="card-role flex-row">
                            <text v-cloak>享权益</text>
                            <u-icon name="arrow-right" color="#fff" size="12"></u-icon>
                        </view>
                        <view>
                            <view class="card-upgrade">
                                <u-button size="mini" text="去查看" hairline></u-button>
                            </view>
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
                <view style="margin: 10px; font-size: 14px">
                    <view class="flex-row" style="justify-content: space-between">
                        <view>开通签约达人解锁更多权益</view>
                        <view class="sign">
                            <u-button size="small" text="去签约" hairline></u-button>
                        </view>
                    </view>
                </view>
                <view class="introduce" :class="{ 'introduce-active': activeTab.showActivity }">
                    <!-- 介绍标题 -->
                    <view class="introduce-title">
                        <view class="h3">
                            <text v-if="activeTab.showActivity">活动中心</text>
                            <text v-else>{{ activeTab.roleLabel }}专享福利</text>
                        </view>
                        <image class="img" mode="heightFix" :src="activeTab.titleBg" alt="" />
                    </view>
                    <!-- 活动中心 -->
                    <view class="introduce-item">
                        <view v-if="activeTab.showActivity" class="introduce-active-content">
                            <view class="introduce-active-box">
                                <view
                                    class="introduce-active-box-tabs"
                                    :style="{ '--activeColor': activeTab.backgroundColor1 }">
                                    <u-row>
                                        <u-col span="4" textAlign="center" @click="activityIndex = 0">
                                            <view
                                                class="introduce-active-box-tab-item"
                                                :class="{ active: activityIndex === 0 }">
                                                拉新活动
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center" @click="activityIndex = 1">
                                            <view
                                                class="introduce-active-box-tab-item"
                                                :class="{ active: activityIndex === 1 }">
                                                签到活动
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center" @click="activityIndex = 2">
                                            <view
                                                class="introduce-active-box-tab-item"
                                                :class="{ active: activityIndex === 2 }">
                                                GMV活动
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                                <!-- 拉新活动 -->
                                <view class="introduce-active-box-content" v-if="activityIndex === 0">
                                    <u-row>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red">{{play.newdc }}</view>
                                                <view class="small">今日拉新</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.newyd}}</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red">{{play.newtmc  }}</view>
                                                <view class="small">当月拉新</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.newtm  }}</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red">{{play.newumc  }}</view>
                                                <view class="small">上月拉新</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.newum}}</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                                <!-- 签到活动 -->
                                <view class="introduce-active-box-content" v-if="activityIndex === 1">
                                    <u-row>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red">{{play.signydc}}</view>
                                                <view class="small">今日签到</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.signyd}}</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red">{{play.signytmc}}</view>
                                                <view class="small">当月签到</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.signytm}}</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red">{{play.signyumc}}</view>
                                                <view class="small">上月签到</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.signyum}}</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                                <!-- GMV活动 -->
                                <view class="introduce-active-box-content" v-if="activityIndex === 2">
                                    <u-row>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red-small">（本月）</view>
                                                <view class="red">{{play.gmvdc}}</view>
                                                <view class="small">商品GMV</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.gmvyd}}</text>
                                                        <text>/上月</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red-small">（本月）</view>
                                                <view class="red">{{play.gmvumc}}</view>
                                                <view class="small">活动GMV</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.gmvum}}</text>
                                                        <text>/上月</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="4" textAlign="center">
                                            <view class="introduce-active-box-content-item">
                                                <view class="red-small">（本月）</view>
                                                <view class="red">{{play.gmvtmc}}</view>
                                                <view class="small">激励GMV</view>
                                                <view>
                                                    <view class="tag">
                                                        <text>￥</text>
                                                        <text class="big">{{play.gmvtm}}</text>
                                                        <text>/上月</text>
                                                    </view>
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                            </view>
                            <!-- tab底图 -->
                            <view class="introduce-active-box-tabs-imgs">
                                <image
                                    mode="widthFix"
                                    class="introduce-active-box-tabs-img"
                                    :src="pre_url+'/static/taobao/static/img/vip-activity-tab-0.png'"
                                    v-show="activityIndex === 0"
                                    alt="" />
                                <image
                                    mode="widthFix"
                                    class="introduce-active-box-tabs-img"
                                    :src="pre_url+'/static/taobao/static/img/vip-activity-tab-1.png'"
                                    v-show="activityIndex === 1"
                                    alt="" />
                                <image
                                    mode="widthFix"
                                    class="introduce-active-box-tabs-img"
                                    :src="pre_url+'/static/taobao/static/img/vip-activity-tab-2.png'"
                                    v-show="activityIndex === 2"
                                    alt="" />
                            </view>
                            <!-- 线 -->
                            <view class="introduce-active-box-line"></view>
                            <!-- 底部按钮 -->
                            <!-- 拉新活动 -->
                            <view class="introduce-active-box-button" v-show="activityIndex === 0">
                                <view class="introduce-active-box-button-text">
                                    <u-row>
                                        <u-col span="6" textAlign="center">
                                            <view class="pr">
                                                <image
                                                    class="img"
                                                    mode="widthFix"
                                                    :src="pre_url+'/static/taobao/static/img/vip-activity-4.png'"
                                                    alt="" />
                                            </view>
                                        </u-col>
                                        <u-col span="6" textAlign="center">
                                            <view>
                                                <view class="pr">
                                                    <image
                                                        class="img"
                                                        mode="widthFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-5.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                                <view class="introduce-active-box-button-img">
                                    <u-row>
                                        <u-col span="6" textAlign="center">
                                            <view @tap="addWorker">
                                                <view class="pr">
                                                    <image
                                                        class="img"
                                                        mode="heightFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-img-4.png'"
                                                        alt="" />
                                                    <view class="label">（完成每日任务）</view>
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="6" textAlign="center">
                                            <view  @tap="playNew" >
                                                <view class="pr">
                                                    <view class="introduce-active-box-button-hongbao">￥{{play.newyw}}元</view>
                                                    <image
                                                        class="img"
                                                        mode="heightFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-img-3.png'"
                                                        alt="" />
                                                    <view class="label">（每周领取一次）</view>
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                            </view>
                            <!-- 签到活动 -->
                            <view class="introduce-active-box-button" v-show="activityIndex === 1">
                                <view class="introduce-active-box-button-text"  >
                                    <u-row>
                                        <u-col span="6" textAlign="center">
                                            <view class="pr"   >
                                                <image
                                                    class="img"
                                                    mode="widthFix"
                                                    :src="pre_url+'/static/taobao/static/img/vip-activity-2.png'"
                                                    alt="" />
                                            </view>
                                        </u-col>
                                        <u-col span="6" textAlign="center">
                                            <view>
                                                <view class="pr">
                                                    <image
                                                        class="img"
                                                        mode="widthFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-3.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                                <view class="introduce-active-box-button-img" >
                                    <u-row>
                                        <u-col span="6" textAlign="center">
                                            <view @tap="showPoster">
                                                <view class="pr">
                                                    <image
													    
                                                        class="img"
                                                        mode="heightFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-img-1.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="6" textAlign="center">
                                            <view @tap="setPoster" >
                                                <view class="pr">
                                                    <view class="introduce-active-box-button-hongbao">￥{{play.signyd}}元</view>
                                                    <image
                                                        class="img"
                                                        mode="heightFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-img-3.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                            </view>
                            <!-- GMV活动 -->
                            <view class="introduce-active-box-button" v-show="activityIndex === 2">
                                <view class="introduce-active-box-button-text">
                                    <u-row>
                                        <u-col span="6" textAlign="center">
                                            <view class="pr">
                                                <image
                                                    class="img"
                                                    mode="widthFix"
                                                    :src="pre_url+'/static/taobao/static/img/vip-activity-1.png'"
                                                    alt="" />
                                            </view>
                                        </u-col>
                                        <u-col span="6" textAlign="center">
                                            <view>
                                                <view class="pr">
                                                    <image
                                                        class="img"
                                                        mode="widthFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-3.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                                <view class="introduce-active-box-button-img">
                                    <u-row>
                                        <u-col span="6" textAlign="center">
                                            <view>
                                                <view class="pr">
                                                    <view class="introduce-active-box-button-shenhe">￥{{play.gmvsumd}}元</view>
                                                    <image
                                                        class="img"
                                                        mode="heightFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-img-2.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                        <u-col span="6" textAlign="center">
                                            <view>
                                                <view class="pr">
                                                    <view class="introduce-active-box-button-hongbao">￥{{play.gmvsum}}元</view>
                                                    <image
                                                        class="img"
                                                        mode="heightFix"
                                                        :src="pre_url+'/static/taobao/static/img/vip-activity-img-3.png'"
                                                        alt="" />
                                                </view>
                                            </view>
                                        </u-col>
                                    </u-row>
                                </view>
                            </view>
							 
                            <!-- 详情标题 -->
                            <view class="introduce-active-box-info-title">
                                <image class="img" mode="widthFix" :src="pre_url+'/static/taobao/static/img/vip-activity-line.png'" alt="" />
                            </view>
                            <!-- 详情小V -->
                            <view class="introduce-active-box-info-v">
                                <text>V</text>
                                <text>V</text>
                                <text>V</text>
                                <text>V</text>
                                <text>V</text>
                                <text>V</text>
                            </view>
                        </view>
                        <!-- 简介文字 -->
                        <view class="introduce-active-box-info-img" v-else>
                            <image mode="widthFix" :src="activeTab.textImg" alt="" />
                        </view>
                    </view>
                    <!-- 蒙板 -->
                    <view class="introduce-mask" v-show="showUnlock">您已解锁更高权益！</view>
					
                    <view class="introduce-mask" v-show="lockUser">您的会员已经过期</view> 
                </view>
            </view>
        </view>
		<view class="posterDialog" v-if="showposter">
		            <view class="posterDialog-main">
		                <view class="posterDialog-close" @tap="posterDialogClose">
		                    <image class="posterDialog-img" :src="pre_url + '/static/img/close.png'" />
		                </view>
		                <view class="posterDialog-content">
		                    <image
		                        class="posterDialog-content-img"
		                        :src="posterpic"
		                        mode="aspectFit"
		                        @tap="previewImage"
		                        :data-url="posterpic"></image>
		                </view>
		            </view>
		</view>
    </view>
</template>

<script>
var app = getApp();
import {
		toPrePage,
		rand,
		orderSn,
		nDate,
		timestampToTime,
		dateList
	} from '@/static/utils/fun.js';
export default {
    data() {
        return {
			activityIndex:1,
			lockUser:false,
			showUnlock:false,
			posterpic: '',
			showposter: false,
			endtime:"2025.10.15",
            activeIndex: 0, // 切换到第几个
            scrollTop: 0,
			pre_url:app.globalData.pre_url,
			play:[],
			levels:[],
			userinfo:[],
			sort:0,
            tabs: [
                // 模拟数据
                {
                    tabLabel: '青铜',
                    roleLabel: '青铜会员',
                    roleName: '白银会员',
                    level: 3, // 当前钻石数
                    count: 0, // 当前经验
                    total: 1, // 经验总数
                    catImg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-cat-1.png',
                    titleBg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-bg-1.png',
                    textImg: app.globalData.pre_url+'/static/taobao/static/img/vip-text-1.jpg',
                    backgroundColor1: '#8f7054',
                    backgroundColor2: '#a3836a',
                    progress: 10, // 进度条
                    progressColor: '#b1957e',
                    showUnlock: false, // 您已解锁更高权益
                    showActivity: false, // 活动中心
                    activityIndex: 0 // 活动中心默认选中第2个
                },
                {
                    tabLabel: '白银',
                    roleLabel: '白银会员',
                    roleName: '黄金会员',
                    level: 4,
                    count: 1,
                    total: 5,
                    catImg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-cat-2.png',
                    titleBg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-bg-2.png',
                    textImg: app.globalData.pre_url+'/static/taobao/static/img/vip-text-2.jpg',
                    backgroundColor1: '#545b6e',
                    backgroundColor2: '#636e80',
                    progress: 20,
                    progressColor: '#848d96',
                    showUnlock: false, // 您已解锁更高权益
                    showActivity: false, // 活动中心
                    activityIndex: 1
                },
                {
                    tabLabel: '黄金',
                    roleLabel: '黄金会员',
                    roleName: '钻石会员',
                    level: 2,
                    count: 5,
                    total: 20,
                    catImg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-cat-3.png',
                    titleBg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-bg-3.png',
                    textImg: app.globalData.pre_url+'/static/taobao/static/img/vip-text-3.jpg',
                    backgroundColor1: '#d1954f',
                    backgroundColor2: '#9f6b3c',
                    progress: 40,
                    progressColor: '#ce8d49',
                    showUnlock: false, // 您已解锁更高权益
                    showActivity: false, // 活动中心
                    activityIndex: 2
                },
                {
                    tabLabel: '钻石',
                    roleLabel: '钻石会员',
                    roleName: '翡翠会员',
                    level: 1,
                    count: 20,
                    total: 60,
                    catImg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-cat-4.png',
                    titleBg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-bg-4.png',
                    textImg: app.globalData.pre_url+'/static/taobao/static/img/vip-text-4.jpg',
                    backgroundColor1: '#52487c',
                    backgroundColor2: '#3d3751',
                    progress: 60,
                    progressColor: '#b8b6cc',
                    showUnlock: false, // 您已解锁更高权益
                    showActivity: false, // 活动中心
                    activityIndex: 3
                },
                {
                    tabLabel: '翡翠',
                    roleLabel: '翡翠会员',
                    roleName: '王者会员',
                    level: 3,
                    count: 60,
                    total: 120,
                    catImg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-cat-5.png',
                    titleBg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-bg-5.png',
                    textImg: app.globalData.pre_url+'/static/taobao/static/img/vip-text-5.jpg',
                    backgroundColor1: '#8ebb7a',
                    backgroundColor2: '#376324',
                    progress: 80,
                    progressColor: '#5b8747',
                    showUnlock: false, // 您已解锁更高权益
                    showActivity: false, // 活动中心
                    activityIndex: 4
                },
                {
                    tabLabel: '王者',
                    roleLabel: '王者会员',
                    roleName: '(星探)经纪人',
                    level: 5,
                    count: 120,
                    total: 200,
                    catImg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-cat-6.png',
                    titleBg: app.globalData.pre_url+'/static/taobao/static/img/vip-title-bg-6.png',
                    textImg: app.globalData.pre_url+'/static/taobao/static/img/vip-text-6.jpg',
                    backgroundColor1: '#040a6c',
                    backgroundColor2: '#030746',
                    progress: 90,
                    progressColor: '#0c147a',
                    showUnlock: false, // 您已解锁更高权益
                    showActivity: false, // 活动中心
                    activityIndex: 5
                }
            ]
        };
    },
	// onShow: function (e) {
	// 	this.getdata()
	// },
    onLoad: function (e) {
		this.getdata()
	},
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
    mounted() {},
    methods: {
		posterDialogClose:function(){
			this.showposter = false;
		},
		setPoster:function(){
			app.post(
			    'ApiSign/getSignInfo', {},
			    function (data) {
			        if (data.status == 0) {
			            app.alert(data.msg);
			        } else {
			            app.alert(data.msg);
			        }
			    }
			);
		},
		addWorker: function () {
		    var that = this;
			
		    app.post(
		        'ApiWorkerLeasing/addWork', {cid:4},
		        function (data) {
					console.log("ok....",data)
		            // if (data.status == 0) {
		            //     app.alert(data.msg);
		            // } else {
		            //     that.posterpic = data.poster;
		            // }
		        }
		    );
		},
		showPoster: function () {
		    var that = this;
		    that.showposter = true;
		    //that.sharetypevisible = false;
		    app.showLoading('生成海报中');
			
		    app.post(
		        'ApiSign/getposter', {},
		        function (data) {
					console.log("ok....",data)
		            app.showLoading(false);
		            if (data.status == 0) {
		                app.alert(data.msg);
		            } else {
		                that.posterpic = data.poster;
		            }
		        }
		    );
		},
		playNew:function(){
		var that = this;
			      app.post('ApiSign/getNewInfo', {}, function (data) {
					  if (data.status == 0) {
					      app.alert(data.msg);
					  } else {
					      app.alert(data.msg);
					  }
				   });
		},
		signinNew:function(){
		var that = this;
			      app.post('ApiSign/signinGetPlay', {}, function (data) {
				   });
		},
        rightClick() {
            console.log('rightClick');
        },
        tabsClick(e) {
			console.log(e,"e.....")
            this.activeIndex = e.index;
			if(this.sort>this.activeIndex){
				this.showUnlock=true
			}else{
				this.showUnlock=false
			}
			
        },
		getdata: function () {
			var that = this;
			that.loading = true;
			app.get('ApiMy/levelinfolist', {}, function (data) {
				that.loading = false;
				that.levels=data.memberlevel
				that.userinfo=data.userinfo
				that.play=data.play
				console.log(that.userinfo.levelendtime,"data..that.userinfo.levelendtime..")
				that.endtime=that.userinfo.levelendtime?timestampToTime(that.userinfo.levelendtime,'day'):":过期"
				
				that.tabs.map(function(v, index,item) {
					
                 if(that.userinfo['levelid']==that.levels[index]['id']){
					 that.activeIndex=that.levels[index].sort
					 that.sort=that.levels[index].sort
					 v.showActivity=true
				}
                })
				console.log(that.activeIndex);
				that.loaded();
			});
		},
    }
};
</script>

<style scoped lang="scss">
.page {
    width: 100%;
    min-height: 100dvb;
    color: #fff;
    position: relative;
    transition: all 0.2s;
    background-color: #333;
}

.page .bg {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    z-index: 1;
    pointer-events: none;
}

/* .page::after {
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
} */

.page::after {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    content: ' ';
    z-index: 1;
    pointer-events: none;
    background: url('https://wj.qianaicm.cn/static/taobao/static/img/vip-bg-4.png') no-repeat left 28vw;
    background-size: 100%;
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
    background: url('https://wj.qianaicm.cn/static/taobao/static/img/vip-bg-2.png') no-repeat right top;
    background-size: 50vmin;
}

/* .page-bg-1 {
  background-image: linear-gradient(135deg, #8f7054 0%, #a3836a 100%);
} */

.header {
    position: relative;
    z-index: 30;
}
@keyframes leftright {
    0% {
        transform: translate(6px, 0px);
    }
    50% {
        transform: translate(3px, 1px);
    }
    100% {
        transform: translate(0px, 0px);
    }
}
.header .star {
    animation: leftright 1s linear infinite alternate;
}

.header /deep/ .u-icon__icon {
    color: #fff !important;
}

.header /deep/ .u-tabs__wrapper__nav__item {
    padding: 0 1.6vw;
}

.vip-content {
    padding: 15px;
    position: relative;
    z-index: 20;
}

.card {
    background-color: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 0 20px rgba(100, 100, 100, 0.1);
    border-radius: 16px;
    padding: 15px;
    color: #fff;
    margin-top: 30px;
    position: relative;
}

.card-cat {
    position: absolute;
    right: 5%;
    bottom: calc(24% + 15px);
}

.card-cat .img {
    width: 130px;
}

.card .p {
    padding: 0 0 5px;
    font-size: 12px;
    display: flex;
    align-items: center;
}

.flex-row {
    display: flex;
    align-items: center;
}

.vip-content .h1 {
    font-size: 24px;
    margin: 0;
    line-height: 1.25;
}

.card-daren {
    margin-left: 10px;
    font-size: 2rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 5vw;
	/*  #endif  */
    line-height: 30px;
    padding: 0 6px;
    border-radius: 8px;
    color: #ede0da;
    background-image: linear-gradient(135deg, #7a6b69, #4d4646);
    border: none;
    font-family: '宋体';
    font-weight: bold;
}

.card-level-imgs {
    margin: 5px 0 10px;
}

.card-level-imgs .img {
    width: 10px;
    height: auto;
    margin-right: 3px;
    opacity: 0.3;
}

.card-level-imgs .img.active {
    opacity: 1;
}

.card-role {
    margin: 0 8px 0 30px;
}

.card-upgrade /deep/ .u-button {
    background-color: rgba(255, 255, 255, 0.5);
    border: none;
}

.progress {
    margin-top: 5px;
}

.sign /deep/ .u-button {
    background-color: rgba(255, 255, 255, 0.16) !important;
    border: none;
    color: #fff;
}

.introduce {
    background: #faf9ff;
    border-radius: 16px;
    position: relative;
    overflow: hidden;
}

.introduce-active {
    background-color: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 0 20px rgba(100, 100, 100, 0.1);
}

.introduce-title {
    text-align: center;
}

.introduce-title .h3 {
    position: relative;
    z-index: 2;
    font-size: 18px;
    line-height: 1.5;
    padding: 8px 0 10px;
    letter-spacing: 1px;
    text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.3);
    font-weight: normal;
}

.introduce-title .img {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
    height: 50px;
}

.introduce-item {
    color: #525458;
    text-align: center;
}

.introduce-item img {
    width: 100%;
    height: auto;
}

.introduce-item /deep/ .u-row {
    justify-content: center !important;
}

.introduce-mask {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    color: #fff;
    font-size: 22px;
    line-height: 1.5;
    padding: 20px 0;
    text-align: center;
    z-index: 30;
}

.introduce-active-content {
    padding: 10px 15px;
}

.introduce-active-box {
    position: absolute;
    left: 15px;
    width: calc(100% - 30px);
    height: auto;
    z-index: 10;
}

.introduce-active-box-tabs-img {
    width: 100%;
}

.introduce-active-box-tab-item {
    font-size: 14px;
    line-height: calc(calc(100vw - 60px) * 0.1355);
    position: relative;
    color: #fff;
    text-align: center;
}

.introduce-active-box-tab-item::after {
    content: ' ';
    position: absolute;
    bottom: 0;
    left: 25%;
    width: 50%;
    height: 5px;
    background-image: linear-gradient(90deg, #fdefee, #ea4f46);
    border-radius: 2px;
    height: 0;
    transition: all 0.2s ease-in-out;
}

.introduce-active-box-tab-item.active {
    color: var(--activeColor);
}

.introduce-active-box-tab-item.active::after {
    height: 5px;
}

.introduce-active-box-content {
    height: calc(calc(100vw - 60px) * 0.3785);
    display: flex;
    align-items: center;
}

.introduce-active-box-content /deep/ .u-row {
    width: 100%;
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
    width: 2px;
    background-image: linear-gradient(to top, #fff 0%, #fd8813 100%);
    border-radius: 2px;
}

.introduce-active-box-content .introduce-active-box-content-item:last-of-type::after {
    display: none;
}

.introduce-active-box-content-item .red {
    font-size: 2.4rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 6vw;
	/*  #endif  */
    line-height: 1.2;
    color: #ff0000;
}
.introduce-active-box-content-item .red-small {
    font-size: 1.2rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 3vw;
	/*  #endif  */
    line-height: 1;
    color: #ff0000;
}

.introduce-active-box-content-item .small {
    font-size: 1.2rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 3vw;
	/*  #endif  */
    margin: 4px 0 8px;
    color: #999;
}

.introduce-active-box-content-item .tag {
    display: inline-block;
    color: #fff;
    background-image: linear-gradient(135deg, #fd8813, #fc131e);
    font-size: 1.2rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 3vw;
	/*  #endif  */
    padding: 1px 5px;
    line-height: 1.25;
    align-items: baseline;
    width: auto;
    border-radius: 4px;
}

.introduce-active-box-content-item .tag .big {
    font-size: 1.5rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 3.8vw;
	/*  #endif  */
}

.introduce-active-box-line {
    width: 100%;
    border-bottom: 1px dashed #fff;
    margin: 15px 0;
}

.introduce-active-box-button-text .img {
    height: auto;
    width: 60%;
    margin: 0 auto;
}

.introduce-active-box-button-img {
    margin: 15px 0 10px;
    position: relative;
}

.introduce-active-box-button-img .img {
    height: 140px;
    width: auto;
    transform: translateX(2.5%);
}

.introduce-active-box-button-img .u-col {
    position: relative;
}

.pr {
    position: relative;
}

.introduce-active-box-button .label {
    color: rgba(255, 255, 255, 0.6);
    font-size: 12px;
}

.introduce-active-box-button-hongbao {
    position: absolute;
    top: 75px;
    left: 0;
    width: 100%;
    font-size: 14px;
    color: #fde6b1;
    z-index: 10;
}

.introduce-active-box-button-shenhe {
    position: absolute;
    top: 57px;
    left: 0;
    width: 100%;
    font-size: 14px;
    color: #fde6b1;
    z-index: 10;
}

.introduce-active-box-info-title {
    margin: 0 0 10px;
}

.introduce-active-box-info-title .img {
    width: 100%;
    height: auto;
}

.introduce-active-box-info-img {
    padding: 15px 0;
}

.introduce-active-box-info-v {
    font-size: 1.2rem;
	/*  #ifdef MP-WEIXIN  */
	font-size: 3vw;
	/*  #endif  */
    letter-spacing: 10px;
    text-align: center;
    color: #fff;
}

@keyframes jumpV {
    0% {
        top: 0px;
    }
    100% {
        top: -6px;
    }
}
.introduce-active-box-info-v text {
    position: relative;
    animation: jumpV 1s linear infinite alternate;
}
@for $i from 1 through 5 {
    .introduce-active-box-info-v text:nth-child(#{$i}) {
        animation-delay: #{0.2 * $i}s;
    }
}
.posterDialog {
    position: absolute;
    z-index: 99;
    width: 750rpx;
    height: 1200rpx;
    top: 100rpx;
    left: 0;
}

.posterDialog-main {
    width: 670rpx;
    height: 1100rpx;
    margin: 60rpx 40rpx 30rpx 40rpx;
    background: #fff;
    position: relative;
    border-radius: 20rpx;
    display: flex;
}

.posterDialog-close {
    position: absolute;
    padding: 20rpx;
    top: 0;
    right: 0;
    z-index: 10;
}

.posterDialog-img {
    width: 40rpx;
    height: 40rpx;
}

.posterDialog-content {
    width: 100%;
    height: 100%;
    padding: 70rpx 20rpx 30rpx 20rpx;
    color: #333;
    font-size: 30rpx;
    text-align: center;
    display: flex;
}

.posterDialog-content-img {
    width: 100%;
    height: 100%;
}

.prodialog-close {
    width: 36rpx;
    height: 36rpx;
    padding: 10rpx;
    position: absolute;
    top: 6rpx;
    right: 14rpx;
    z-index: 9;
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
