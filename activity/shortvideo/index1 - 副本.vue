<template>
<view >
    <view class="page">
        <view class="ax-tab" axTab>
            <ul class="ax-lamp-group ax-tab-header">
                <li v-for="(item, i) in clist" :key="i" :active="i === tabIndex" v-cloak @click="tabIndex = i">
                    {{item.name}}
                </li>
            </ul>
        </view>
        <view class="swiper-container">
            <view class="swiper-wrapper">
                <view class="swiper-slide" v-for="(item, i) in datalist" :key="i" :data-hash="'swiper_'+item.id">
                    <view class="swiper-slide-box">
                        <view class="video-click-area" @click.prevent.stop="pause(i)"></view>
                       <video
                                :id="'player_'+item.id"
                                autoplay
                                :controls="true"
                                class="video-js"
                                :preload="i === 0 ? 'auto' : 'none'"
                                loop="loop"
                                data-setup="{}">
                            <source :src="item.url" type="video/mp4"/>
                        </video>
                    </view>
                    <view class="footer">
                        <a class="ax-avatar ax-round" href="###">
                            <img :src="item.binfo.logo"/>
                        </a>
                        <span class="name">{{item.binfo.name}}</span>
                        <button type="button" class="ax-btn ax-sm ax-reverse">
                            <span class="ax-iconfont ax-icon-plus"></span>关注
                        </button>
                    </view>
                    <view class="tools">
                        <view class="tools-item">
                            <view class="tools-item-icon">
                                <span class="ax-iconfont">ax-icon-heart</span>
                            </view>
                            <view class="tools-item-label">
                                64
                            </view>
                        </view>
                        <view class="tools-item">
                            <view class="tools-item-icon">
                                <span class="ax-iconfont">ax-icon-message-o</span>
                            </view>
                            <view class="tools-item-label">
                                10
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</view>
</template>
<script src="https://wj.qianaicm.cn/static/taobao/js/ax.min.js" type="text/javascript" charset="utf-8"></script>
<script src="https://wj.qianaicm.cn/static/taobao/js/common.js" type="text/javascript" charset="utf-8"></script>

<!-- 页面单独 -->
<script src="https://wj.qianaicm.cn/static/taobao/js/swiper.min.js" type="text/javascript" charset="utf-8"></script>
<script src="https://wj.qianaicm.cn/static/taobao/js/video.min.js" type="text/javascript" charset="utf-8"></script>
<script src="https://wj.qianaicm.cn/static/taobao/js/video.js" type="text/javascript" charset="utf-8"></script>
<script>
import Swiper from 'swiper';
import 'swiper/swiper-bundle.min.css';
import videojs from 'video.js'
import 'video.js/dist/video-js.css'
var app = getApp();

export default {
  data() {
	  return {
		  opt:{},
		  			loading:false,
		  isload: false,
		  			menuindex:-1,
		  			pre_url:app.globalData.pre_url,
		  			
		  			bid:'',
		  st: 'all',
		  			keyword:'',
		  pagenum: 1,
		  			clist: [],
		  			binfo:{},
		  			cnamelist:[],
		  			cidlist:[],
		  datalist: [],
		  cid: 0,
		  nomore: false,
		  			nodata:false,
		  			sysset:{},
    mySwiper: null,
    videoList:[],
    tabList: [],
	cnamelist:[],
    tabIndex: 0,
  };
  },
  onLoad: function (opt) {
	  // 判断平台
	    this.isH5 = uni.getSystemInfoSync().platform === 'h5'
  		this.opt = app.getopts(opt);
  		this.st = this.opt.st || 'all';
  		this.bid = this.opt.bid || '';
  		this.getdata();
  },
  mounted() {
    this.videoList = [
      {
        id: 0,
        url: "https://wj.qianaicm.cn/static/taobao/assets/0.mp4",
      },
      {
        id: 1,
        url: "https://wj.qianaicm.cn/static/taobao/assets/1.mp4",
      },
      {
        id: 2,
        url: "https://wj.qianaicm.cn/static/taobao/assets/2.mp4",
      },
      {
        id: 3,
        url: "https://wj.qianaicm.cn/static/taobao/assets/3.mp4",
      },
      {
        id: 4,
        url: "https://wj.qianaicm.cn/static/taobao/assets/4.mp4",
      },
      {
        id: 5,
        url: "https://wj.qianaicm.cn/static/taobao/assets/5.mp4",
      },
      {
        id: 6,
        url: "./assets/6.mp4",
      },
      {
        id: 7,
        url: "./assets/7.mp4",
      },
      {
        id: 8,
        url: "./assets/8.mp4",
      },
      {
        id: 9,
        url: "./assets/9.mp4",
      },
    ];
    this.$nextTick(this.initSwiper);
    this.tabList = [
      {
        id: 0,
        label: "短剧",
      },
      {
        id: 1,
        label: "关注",
      },
      {
        id: 2,
        label: "推荐",
      },
      {
        id: 3,
        label: "逛逛",
      },
    ];
    this.tabIndex = 0;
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
				var keyword = that.keyword;
				that.nodata = false;
				that.nomore = false;
				that.loading = true;
	app.post('ApiShortvideo/index', {bid:that.bid,cid: st,pagenum: pagenum,keyword:keyword}, function (res) {
					that.loading = false;
	  var data = res.datalist;
	  if (pagenum == 1) {
						that.clist = res.clist
						that.sysset = res.sysset
						if((res.clist).length > 0){
							var cnamelist = [];
							var cidlist = [];
							cnamelist.push('全部');
							cidlist.push('all');
							for(var i in that.clist){
								cnamelist.push(that.clist[i].name);
								cidlist.push(that.clist[i].id);
							}
							that.cnamelist = cnamelist;
							that.cidlist = cidlist;
						}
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
	  console.log(that.datalist)
	});
    }, 
    initSwiper() {
		console.log("ok")
      this.mySwiper = new Swiper(".swiper-container", {
        initialSlide: 0, //初始化索引
        direction: "vertical", //水平(horizontal)或垂直(vertical)。
        grabCursor: true, //指针会变成手掌形状
        hashnav: true, //锚链接
        preventClicks: false, //阻止默认事件
        preventClicksPropagation: false, //阻止默认事件
        autoHeight: true, //高度随内容变化
        loop: false, //开启循环模式
        onInit: this.onInit, //初始化
        onSlideChangeStart: this.onSlideChangeStart, //切换
        onClick: this.onClick, //点击
      });
	  console.log(this.mySwiper)
    },
    onInit(swiper) {
		console.log("ok....")
      Swiper.slideTo(0, 0, false); //切换到第一个
      // this.playByIndex(swiper.activeIndex);
    },
    onSlideChangeStart(swiper) {
      // console.log(swiper.activeIndex);
      this.playByIndex(swiper.activeIndex);
    },
    onClick(swiper) {
       this.pause(swiper.activeIndex);
    },
    playByIndex(activeIndex) {
      this.pauseAll();
      var item = this.videoList[activeIndex];
      var videoDom = document.querySelector(
        "#player_" + item.id + "_html5_api"
      );
      try {
        videoDom.play();
      } catch (e) {
        console.log(e);
        console.log(videoDom);
      }
    },
    pauseAll() {
      var videos = document.querySelectorAll("video");
       console.log(videos);
      try {
        videos.forEach((video) => video.pause());
      } catch (e) {
        console.log(e);
        console.log(videos);
      }
    },
    pause(i) {
      var videos = document.querySelectorAll("video");
      var videoDom = videos[i];
      try {
        if (videoDom.paused) {
          // 已暂停
          videoDom.play();
        } else {
          // 播放中
          videoDom.pause();
        }
      } catch (e) {
        console.log(e);
        console.log(videos);
      }
    },
  }
};
</script>
<style>
@import "https://wj.qianaicm.cn/static/taobao/css/default.css";
@import "https://wj.qianaicm.cn/static/taobao/css/common.css";
@import "https://wj.qianaicm.cn/static/taobao/css/ax.css";
@import "https://wj.qianaicm.cn/static/taobao/css/video.css";
</style>