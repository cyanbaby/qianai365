<template>
  <view class="starscout" :style="{ backgroundColor }">
    <view class="starscout-header">
      <u-navbar
        :title="title"
        autoBack
        placeholder
        :leftIconColor="titleColor"
        :titleStyle="{ color: titleColor }"
        height="52"
        bgColor="transparent">
        <template #right>
          <view>
            <!-- <u-icon name="more-dot-fill" size="20" :color="titleColor" @click="rightClick"></u-icon> -->
          </view>
        </template>
      </u-navbar>
    </view>
		<view class="starscout-swiper">
			<swiper class="swiper" :current="current" @change="change" ref="swiper">
				<swiper-item class="swiper-item">
					<!-- 返回上一页专用 -->
				</swiper-item>
				<swiper-item class="swiper-item">
					<scroll-view class="swiper-item" scroll-y>
						<view class="starscout-banner">
							<image class="starscout-banner-img" mode="widthFix" :src="'/static/img/starscout-banner-1.png'" />
							<view class="starscout-banner-tag">
								<u-tag text="待解锁" bgColor="rgba(100, 100, 100, 0.1)" color="#a5a0a6" borderColor="transparent"></u-tag>
								<!-- <u-tag text="已解锁"></u-tag> -->
							</view>
						</view>
						<view class="starscout-text">
							<image class="starscout-text-img" mode="widthFix" :src="'/static/img/starscout-text-1.png'" />
						</view>
					</scroll-view>
				</swiper-item>
				<swiper-item class="swiper-item">
					<scroll-view class="swiper-item" scroll-y>
						<view class="starscout-banner">
							<image class="starscout-banner-img" mode="widthFix" :src="'/static/img/starscout-banner-2.png'" />
							<view class="starscout-banner-tag">
								<u-tag text="待解锁" bgColor="rgba(100, 100, 100, 0.1)" color="#a5a0a6" borderColor="transparent"></u-tag>
								<!-- <u-tag text="已解锁"></u-tag> -->
							</view>
						</view>
						<view class="starscout-text">
							<image class="starscout-text-img" mode="widthFix" :src="'/static/img/starscout-text-2.png'" />
						</view>
					</scroll-view>
				</swiper-item>
				<swiper-item class="swiper-item">
					<scroll-view class="swiper-item" scroll-y>
						<view class="starscout-banner">
							<image class="starscout-banner-img" mode="widthFix" :src="'/static/img/starscout-banner-3.png'" />
							<view class="starscout-banner-tag">
								<u-tag text="待解锁" bgColor="rgba(100, 100, 100, 0.1)" color="#a5a0a6" borderColor="transparent"></u-tag>
								<!-- <u-tag text="已解锁"></u-tag> -->
							</view>
						</view>
						<view class="starscout-text">
							<image class="starscout-text-img" mode="widthFix" :src="'/static/img/starscout-text-3.png'" />
						</view>
					</scroll-view>
				</swiper-item>
			</swiper>
		</view>
    <view class="starscout-footer">
      <u-button
        :text="`开通${title}等级权益`"
        size="large"
        :customStyle="footerStyle"
        :hairline="false"
        @click="showPay = true"></u-button>
    </view>
    <view>
      <u-popup :show="showPay" @close="showPay = false" closeable>
        <view class="starscout-popup">
          <u--text text="开通加盟权益" bold size="12"></u--text>

          <!-- （星探）经纪人 -->
          <template v-if="current === 1">
            <view class="starscout-popup-card">
              <view class="starscout-popup-card-title">
                <u--text text="（星探）经纪人" size="20" bold align="center"></u--text>
              </view>
              <view class="starscout-popup-card-content">
                <u--text text="享受十三大权益" size="12" align="center"></u--text>
                <view class="starscout-popup-card-content-big">
                  <u--text text="0元加盟" size="40" align="center" color="#000" bold></u--text>
                </view>
                <u--text text="单月最高奖励金额可达10万" size="12" align="center" color="rgba(0, 0, 0, 0.3)"></u--text>
              </view>
            </view>
            <view class="starscout-popup-footer">
              <u-button
                text="开通年费会员 解锁星探经纪人"
                size="large"
                :customStyle="{
                  backgroundColor: '#111111',
                  color: '#feedab',
                  borderColor: 'transparent'
                }"
                :hairline="false"></u-button>
            </view>
          </template>

          <!-- 启航合伙人 -->
          <template v-if="current === 2">
            <view class="starscout-popup-card">
              <view class="starscout-popup-card-title">
                <u--text text="启航合伙人" size="20" bold align="center"></u--text>
              </view>
              <view class="starscout-popup-card-content">
                <u--text text="享受十三大权益" size="12" align="center"></u--text>
                <view class="starscout-popup-card-content-big starscout-popup-card-content-big-price">
                  <u--text text="13800" size="40" align="center" color="#000" bold></u--text>
                </view>
                <u--text text="单月最高奖励金额可达15万" size="12" align="center" color="rgba(0, 0, 0, 0.3)"></u--text>
              </view>
            </view>
            <view class="starscout-popup-footer">
              <u-button
                text="13800开通 解锁启航合伙人"
                size="large"
                :customStyle="{
                  backgroundColor: '#111111',
                  color: '#feedab',
                  borderColor: 'transparent'
                }"
                :hairline="false"></u-button>
            </view>
          </template>

          <!-- 全域合伙人 -->
          <template v-if="current === 3">
            <view class="starscout-popup-card">
              <view class="starscout-popup-card-title">
                <u--text text="全域合伙人" size="20" bold align="center"></u--text>
              </view>
              <view class="starscout-popup-card-content">
                <u--text text="享受十四大权益" size="12" align="center"></u--text>
                <view class="starscout-popup-card-content-big starscout-popup-card-content-big-price">
                  <u--text text="29800" size="40" align="center" color="#000" bold></u--text>
                </view>
                <u--text text="单月最高奖励金额可达20万" size="12" align="center" color="rgba(0, 0, 0, 0.3)"></u--text>
              </view>
            </view>
            <view class="starscout-popup-footer">
              <u-button
                text="29800开通 解锁全域合伙人"
                size="large"
                :customStyle="{
                  backgroundColor: '#111111',
                  color: '#feedab',
                  borderColor: 'transparent'
                }"
                :hairline="false"></u-button>
            </view>
          </template>

          <view class="starscout-popup-footer-read">
            <view>
              <u-checkbox-group v-model="checkboxValue" @change="checkboxChange">
                <u-checkbox name="read" label="开通前阅读"></u-checkbox>
              </u-checkbox-group>
            </view>
            <view style="margin: 0 10px;">
              <u--text mode="link" text="《会员服务协议》" size="12"></u--text>
            </view>
            <view>
              <u--text mode="link" text="《隐私协议》" size="12"></u--text>
            </view>
          </view>
        </view>
      </u-popup>
    </view>
  </view>
</template>
<script>
var app = getApp();
export default {
  data() {
    return {
      current: 0,
      showPay: false,
      checkboxValue: [],
      isRead: false
    };
  },
  computed: {
    titleColor() {
      return this.current === 3 ? '#fff' : '#070508';
    },
    backgroundColor() {
      if (this.current === 0 || this.current === 1) {
        return '#fbf7f6';
      } else if (this.current === 2) {
        return '#f9f4fa';
      } else if (this.current === 3) {
        return '#161207';
      }
    },
    footerStyle() {
      if (this.current === 0 || this.current === 1) {
        return {
          backgroundColor: '#402a1f',
          color: '#fff',
          borderColor: 'transparent'
        };
      } else if (this.current === 2) {
        return {
          backgroundColor: '#290d40',
          color: '#fff',
          borderColor: 'transparent'
        };
      } else if (this.current === 3) {
        return {
          backgroundColor: '#cba366',
          color: '#000',
          borderColor: 'transparent'
        };
      }
    },
    title() {
      if (this.current === 0 || this.current === 1) {
        return '星探经纪人成长体系';
      } else if (this.current === 2) {
        return '启航合伙人';
      } else if (this.current === 3) {
        return '全域合伙人';
      }
    }
  },
  onLoad: function (e) {
		this.$nextTick(() => {
			this.current = 1;
		})
	},
  methods: {
    rightClick() {},
    change(e) {
      var { current } = e.target;
      this.current = current;
      if (this.current === 0) {
        uni.navigateBack();
      }
    },
    checkboxChange(e) {
      this.isRead = e[0] === 'read';
    }
  }
};
</script>
<style scoped lang="scss">
.starscout {
  width: 100vw;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease-in-out;
}

.starscout-header {
  flex: 0 0 auto;
}

.starscout-swiper {
  flex: 1 1 auto;
	position: relative;
}

.swiper {
	position: absolute;
	left: 0;
	top: 0;
	width: 100%;
  height: 100%;
}

.swiper-item {
	width: 100%;
  height: 100%;
}

.starscout-banner {
  text-align: center;
}

.starscout-banner-img,
.starscout-text-img {
  width: 100%;
}

.starscout-banner-tag {
  display: inline-block;
  margin: 20px auto 40px;
}

.starscout-text {
  padding: 0 30px 30px;
}

.starscout-footer {
  flex: 0 0 auto;
  padding: 10px 15px calc(20px + env(safe-area-inset-bottom));
}

.starscout-popup {
  padding: 30px 15px 50px;
}

.starscout-popup-card {
  margin: 10px 0 80px;
  text-align: center;
}

.starscout-popup-card-title {
  background-color: #f9dd94;
  padding: 10px 0;
}

.starscout-popup-card-content {
  background-color: #fce8b5;
  padding: 20px 0;
}

.starscout-popup-card-content-big {
  font-family: '黑体';
}
.starscout-popup-card-content-big-price /deep/ .u-text::before {
  content: '￥';
  font-size: 22px;
  transform: translateY(4px);
}
.starscout-popup-footer-read {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: scale(0.8);
  white-space: nowrap;
}
</style>
