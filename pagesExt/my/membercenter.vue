<template>
    <view class="membercenter">
        <u-navbar
            leftIconColor="#fff"
            autoBack
            height="52"
            bgColor="transparent"
            placeholder
            safeAreaInsetTop></u-navbar>
        <view class="bg-image" :style="{ top: bgTop }">
            <image mode="widthFix"  :src="pre_url+'/static/taobao/static/img/membercenter-bg.jpg'" style="width: 100%" />
            <view class="yearNumber">
                <text>4</text>
            </view>
        </view>
        <view class="header">
            <view class="header-content">
                <view class="avatar">
                    <u-avatar  :src="pre_url+'/static/taobao/static/img/index-content-card-boxs-img-3.png'" size="60" mode="aspectFill"></u-avatar>
                </view>
                <view class="info">
                    <view class="name">
                        <u--text text="江南铺子" color="#fddec4" size="16"></u--text>
                        <view style="width: 10px"></view>
                        <image mode="heightFix"  :src="pre_url+'/static/taobao/static/img/membercenter-name.png'" style="height: 20px" />
                    </view>
                    <view class="time">
                        <u--text text="2026.06.30到期" color="#c2a88f" size="12"></u--text>
                    </view>
                </view>
            </view>
        </view>
        <scroll-view class="vip-card" scroll-x>
            <view class="vip-card-item" style="margin: 0 10px 0 10px">
                <image mode="heightFix"  :src="pre_url+'/static/taobao/static/img/membercenter-card-1.png'" style="height: 100px" />
            </view>
            <view class="vip-card-item" style="margin: 0 10px 0 0">
                <image mode="heightFix"  :src="pre_url+'/static/taobao/static/img/membercenter-card-2.png'" style="height: 100px" />
            </view>
            <view style="clear: both"></view>
        </scroll-view>
        <view class="content">
            <view class="yellow-card">
                <view class="tabs">
                    <view class="tab-item" :class="{ active: tabIndex1 == 0 }" @click="tabIndex1 = 0">直属代理</view>
                    <view class="tab-item" :class="{ active: tabIndex1 == 1 }" @click="tabIndex1 = 1">团队代理</view>
                    <view class="tab-item" :class="{ active: tabIndex1 == 2 }" @click="tabIndex1 = 2">直属团长</view>
                    <view class="tab-item" :style="{ transform: 'rotate(' + reload1 + 'deg)' }" @click="reload1 += 360">
                        <u-icon name="reload" size="28" color="#272636"></u-icon>
                    </view>
                </view>
                <view class="three-items">
                    <view class="three-items-item">
                        <u--text text="100" color="#e83e34" size="22" align="center"></u--text>
                        <u--text text="今日新增" color="#ababab" size="12" align="center"></u--text>
                    </view>
                    <view class="three-items-item">
                        <u--text text="612" color="#e83e34" size="22" align="center"></u--text>
                        <u--text text="本月新增" color="#ababab" size="12" align="center"></u--text>
                    </view>
                    <view class="three-items-item">
                        <u--text text="999" color="#e83e34" size="22" align="center"></u--text>
                        <u--text text="全部代理" color="#ababab" size="12" align="center"></u--text>
                    </view>
                </view>
                <view class="tabs">
                    <view class="tab-item" :class="{ active: tabIndex2 == 0 }" @click="tabIndex2 = 0">自营订单</view>
                    <view class="tab-item" :class="{ active: tabIndex2 == 1 }" @click="tabIndex2 = 1">团队订单</view>
                    <view class="tab-item" :class="{ active: tabIndex2 == 2 }" @click="tabIndex2 = 2">团长订单</view>
                    <view class="tab-item" :style="{ transform: 'rotate(' + reload2 + 'deg)' }" @click="reload2 += 360">
                        <u-icon name="reload" size="28" color="#272636"></u-icon>
                    </view>
                </view>
                <view class="three-items">
                    <view class="three-items-item">
                        <u--text text="18" color="#e83e34" size="22" align="center"></u--text>
                        <u--text text="今日订单" color="#ababab" size="12" align="center"></u--text>
                    </view>
                    <view class="three-items-item">
                        <u--text text="612" color="#e83e34" size="22" align="center"></u--text>
                        <u--text text="本月订单" color="#ababab" size="12" align="center"></u--text>
                    </view>
                    <view class="three-items-item">
                        <u--text text="999" color="#e83e34" size="22" align="center"></u--text>
                        <u--text text="全部订单" color="#ababab" size="12" align="center"></u--text>
                    </view>
                </view>
                <view style="height: 10px"></view>
            </view>
            <view class="yellow-card">
                <view class="scan">
                    <image mode="heightFix"  :src="pre_url+'/static/taobao/static/img/membercenter-scan.png'" style="height: 26px" />
                    <view style="width: 5px"></view>
                    <u--text text="推荐码" color="#553d29" size="15" align="left" bold></u--text>
                </view>
                <view class="tel">
                    <u--text text="默认推荐码  183****5210" color="#2f231a" size="12" align="left"></u--text>
                    <image mode="heightFix"  :src="pre_url+'/static/taobao/static/img/membercenter-tel.png'" style="height: 20px" />
                </view>
                <view class="red-card">
                    <view class="bet">
                        <view class="row">
                            <view style="margin-right: 10px">
                                <u--text text="推荐码一" color="#2f231a" size="14" align="left"></u--text>
                            </view>
                            <view><u--text text="88888" color="#e83e34" size="15" align="left"></u--text></view>
                            <u-icon name="file-text" color="#e83e34" size="15" @click="copyCode('88888')"></u-icon>
                        </view>
                        <view>
                            <u-button
                                @click="showPopup1 = true"
                                color="linear-gradient(135deg, #f87c56, #ed244e)"
                                size="mini"
                                :customStyle="{ borderRadius: '5px' }">
                                <text>转让</text>
                                <u-icon name="arrow-right" color="#fff" size="12"></u-icon>
                            </u-button>
                            <u-popup
                                :show="showPopup1"
                                @close="showPopup1 = false"
                                mode="center"
                                closeable
                                round="15"
                                bgColor="#fcf8f7">
                                <view class="popup-content">
                                    <view class="popup-content-title">转让推荐码</view>
                                    <view>
                                        <view class="popup-content-title2">
                                            <view>
                                                <u--text
                                                    text="转让推荐码："
                                                    color="#2f231a"
                                                    size="14"
                                                    align="left"></u--text>
                                            </view>
                                            <view>
                                                <u--text text="12390" type="primary" size="14" align="left"></u--text>
                                            </view>
                                        </view>
                                        <view class="popup-content-title2">
                                            <view class="row">
                                                <image
                                                    mode="heightFix"
                                                    :src="pre_url+'/static/taobao/static/img/membercenter-form-1.png'"
                                                    style="height: 20px" />
                                                <view style="width: 10px"></view>
                                                <u--text
                                                    text="本人手机号"
                                                    color="#2f231a"
                                                    size="14"
                                                    align="left"></u--text>
                                            </view>
                                        </view>
                                    </view>
                                    <view class="popup-content-form">
                                        <u-input placeholder="请输入手机号" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="手机号" color="#333" size="14" align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u-input placeholder="请输入验证码" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="验证码" color="#333" size="14" align="left"></u--text>
                                            </template>
                                            <template slot="suffix">
                                                <u--text
                                                    text="发送验证码"
                                                    type="primary"
                                                    size="14"
                                                    align="left"></u--text>
                                            </template>
                                        </u-input>
                                    </view>
                                    <view>
                                        <view class="popup-content-title2">
                                            <view class="row">
                                                <image
                                                    mode="heightFix"
                                                    :src="pre_url+'/static/taobao/static/img/membercenter-form-2.png'"
                                                    style="height: 20px" />
                                                <view style="width: 10px"></view>
                                                <u--text
                                                    text="接收人手机号"
                                                    color="#2f231a"
                                                    size="14"
                                                    align="left"></u--text>
                                            </view>
                                        </view>
                                    </view>
                                    <view class="popup-content-form">
                                        <u-input placeholder="请输入手机号" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="手机号" color="#333" size="14" align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u-input placeholder="请输入验证码" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="验证码" color="#333" size="14" align="left"></u--text>
                                            </template>
                                            <template slot="suffix">
                                                <u--text
                                                    text="发送验证码"
                                                    type="primary"
                                                    size="14"
                                                    align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u--text
                                            text="提示：转让成功后”原推荐码失效“请谨慎操作！"
                                            color="#999"
                                            size="12"
                                            align="left"></u--text>
                                    </view>
                                    <view class="popup-content-footer">
                                        <u-button
                                            type="primary"
                                            :plain="true"
                                            shape="circle"
                                            text="取消"
                                            @click="showPopup1 = false"></u-button>
                                        <u-button type="primary" shape="circle" text="确认"></u-button>
                                    </view>
                                </view>
                            </u-popup>
                        </view>
                    </view>
                    <view class="bet">
                        <view class="row">
                            <view style="margin-right: 10px">
                                <u--text text="推荐码二" color="#2f231a" size="14" align="left"></u--text>
                            </view>
                            <view><u--text text="66666" color="#e83e34" size="15" align="left"></u--text></view>
                            <u-icon name="file-text" color="#e83e34" size="15" @click="copyCode('66666')"></u-icon>
                        </view>
                        <view>
                            <u-button
                                @click="showPopup2 = true"
                                color="linear-gradient(135deg, #f87c56, #ed244e)"
                                size="mini"
                                :customStyle="{ borderRadius: '5px' }">
                                <text>转让</text>
                                <u-icon name="arrow-right" color="#fff" size="12"></u-icon>
                            </u-button>
                            <u-popup
                                :show="showPopup2"
                                @close="showPopup2 = false"
                                mode="center"
                                closeable
                                round="15"
                                bgColor="#fcf8f7">
                                <view class="popup-content">
                                    <view class="popup-content-title">转让推荐码</view>
                                    <view>
                                        <view class="popup-content-title2">
                                            <view>
                                                <u--text
                                                    text="转让推荐码："
                                                    color="#2f231a"
                                                    size="14"
                                                    align="left"></u--text>
                                            </view>
                                            <view>
                                                <u--text text="12390" type="primary" size="14" align="left"></u--text>
                                            </view>
                                        </view>
                                        <view class="popup-content-title2">
                                            <view class="row">
                                                <image
                                                    mode="heightFix"
                                                    :src="pre_url+'/static/taobao/static/img/membercenter-form-1.png'"
                                                    style="height: 20px" />
                                                <view style="width: 10px"></view>
                                                <u--text
                                                    text="本人手机号"
                                                    color="#2f231a"
                                                    size="14"
                                                    align="left"></u--text>
                                            </view>
                                        </view>
                                    </view>
                                    <view class="popup-content-form">
                                        <u-input placeholder="请输入手机号" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="手机号" color="#333" size="14" align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u-input placeholder="请输入验证码" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="验证码" color="#333" size="14" align="left"></u--text>
                                            </template>
                                            <template slot="suffix">
                                                <u--text
                                                    text="发送验证码"
                                                    type="primary"
                                                    size="14"
                                                    align="left"></u--text>
                                            </template>
                                        </u-input>
                                    </view>
                                    <view>
                                        <view class="popup-content-title2">
                                            <view class="row">
                                                <image
                                                    mode="heightFix"
                                                     :src="pre_url+'/static/taobao/static/img/membercenter-form-2.png'"
                                                    style="height: 20px" />
                                                <view style="width: 10px"></view>
                                                <u--text
                                                    text="接收人手机号"
                                                    color="#2f231a"
                                                    size="14"
                                                    align="left"></u--text>
                                            </view>
                                        </view>
                                    </view>
                                    <view class="popup-content-form">
                                        <u-input placeholder="请输入手机号" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="手机号" color="#333" size="14" align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u-input placeholder="请输入验证码" fontSize="14">
                                            <template slot="prefix">
                                                <u--text text="验证码" color="#333" size="14" align="left"></u--text>
                                            </template>
                                            <template slot="suffix">
                                                <u--text
                                                    text="发送验证码"
                                                    type="primary"
                                                    size="14"
                                                    align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u--text
                                            text="提示：转让成功后”原推荐码失效“请谨慎操作！"
                                            color="#999"
                                            size="12"
                                            align="left"></u--text>
                                    </view>
                                    <view class="popup-content-footer">
                                        <u-button
                                            type="primary"
                                            :plain="true"
                                            shape="circle"
                                            text="取消"
                                            @click="showPopup2 = false"></u-button>
                                        <u-button type="primary" shape="circle" text="确认"></u-button>
                                    </view>
                                </view>
                            </u-popup>
                        </view>
                    </view>
                    <view class="bet">
                        <view class="row">
                            <view style="margin-right: 10px">
                                <u--text text="推荐码三" color="#2f231a" size="14" align="left"></u--text>
                            </view>
                        </view>
                        <view>
                            <u-button
                                @click="showPopup3 = true"
                                color="linear-gradient(135deg, #f87c56, #ed244e)"
                                size="mini"
                                :customStyle="{ borderRadius: '5px' }">
                                <text>抢购推荐码</text>
                                <u-icon name="arrow-right" color="#fff" size="12"></u-icon>
                            </u-button>
                            <u-popup
                                :show="showPopup3"
                                @close="showPopup3 = false"
                                mode="center"
                                closeable
                                round="15"
                                bgColor="#fcf8f7">
                                <view class="popup-content">
                                    <view class="popup-content-title">抢购推荐码</view>
                                    <view class="popup-content-form">
                                        <u-input placeholder="请输入新的推荐码" fontSize="14" v-model="form1.text1">
                                            <template slot="prefix">
                                                <u--text
                                                    text="定制推荐码"
                                                    color="#333"
                                                    size="14"
                                                    align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u-input placeholder="请再次输入推荐码" fontSize="14">
                                            <template slot="prefix">
                                                <u--text
                                                    text="确认推荐码"
                                                    color="#333"
                                                    size="14"
                                                    align="left"></u--text>
                                            </template>
                                        </u-input>
                                        <u--text
                                            text="提示：推荐码长度5位数字，设置后不允许修改"
                                            color="#999"
                                            size="12"
                                            align="left"></u--text>
                                    </view>
                                    <view class="popup-content-footer">
                                        <u-button
                                            type="primary"
                                            :plain="true"
                                            shape="circle"
                                            text="取消"
                                            @click="showPopup3 = false"></u-button>
                                        <u-button type="primary" shape="circle" text="确认"></u-button>
                                    </view>
                                </view>
                            </u-popup>
                        </view>
                    </view>
                </view>
            </view>
            <view class="share">
                <image mode="widthFix"  :src="pre_url+'/static/taobao/static/img/membercenter-share.png'" style="width: 100%" />
                <view class="share-button-left" @click="shareLeft('123456')"></view>
                <view class="share-button-right" @click="shareRight"></view>
            </view>
        </view>
    </view>
</template>

<script>
var app = getApp();
export default {
    data() {
        return {
            safeAreaInsets: {},
            tabIndex1: 0,
            tabIndex2: 0,
            reload1: 0,
            reload2: 0,
            showPopup1: false,
            showPopup2: false,
            showPopup3: false,
            form1: {
                text1: ''
            },
			 pre_url:app.globalData.pre_url,
            form2: {},
            form3: {}
        };
    },
    computed: {
        bgTop() {
            if (this.safeAreaInsets.top) {
                // return `calc(-7vw - 15px + ${this.safeAreaInsets.top}px)`;
                return `0`;
            }
            return `calc(-7vw - 15px)`;
        }
    },
    onReady() {
        var systemInfo = uni.getSystemInfoSync();
        this.safeAreaInsets = systemInfo.safeAreaInsets;
        console.log(this.safeAreaInsets,"systemInfo...");
    },
    methods: {
        shareLeft(code = '') {
            uni.setClipboardData({
                data: code,
                showToast: false,
                success: function () {
                    uni.showToast({
                        title: '个人邀请链接已复制',
                        icon: 'none'
                    });
                },
                fail: function (e) {
                    console.log(e);
                    //微信小程序于2023年9月15日更新剪切板为必须通过小程序后台配置用户隐私保护指引并审核通过后方可使用该API。
                }
            });
        },
        shareRight() {
            uni.showToast({
                title: '查看个人推广海报',
                icon: 'none'
            });
        },
        copyCode(code = '') {
            // 复制API
            uni.setClipboardData({
                data: code,
                showToast: false,
                success: function () {
                    uni.showToast({
                        title: '推荐码已复制',
                        icon: 'none'
                    });
                },
                fail: function (e) {
                    console.log(e);
                    //微信小程序于2023年9月15日更新剪切板为必须通过小程序后台配置用户隐私保护指引并审核通过后方可使用该API。
                }
            });
        }
    }
};
</script>

<style lang="scss" scoped>
.membercenter {
    width: 100%;
    min-height: 100vh;
    position: relative;
    overflow: hidden;
    background-color: #fff;
    /deep/ .row {
        display: flex;
        align-items: center;
        justify-content: flex-start;
    }
    /deep/ .bet {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
}
.bg-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 0;

    .yearNumber {
        position: absolute;
        top: 33%;
        right: 16%;
        transform: translateY(-50%);

        text {
            font-family: '黑体';
            font-size: 5rem;
			/*  #ifdef MP-WEIXIN  */
            font-size: 14vw;
			/*  #endif  */
            color: #f4e1b6;
            text-shadow: 0 5px 3px rgba(0, 0, 0, 0.5);
        }
    }
}
.header {
    margin: 15px;
    font-family: '黑体';
    position: relative;
    z-index: 10;
}
.header-content {
    display: flex;
    align-items: center;

    .avatar {
        margin-right: 10px;
    }

    .name {
        display: flex;
        align-items: center;
        margin-bottom: 6px;
    }
}
.vip-card {
    white-space: nowrap;
    padding: 10px 0;
}
.vip-card-item {
    display: inline-block;
}
.content {
    width: 100%;
    padding: 0 15px 30px;
    position: relative;
    z-index: 10;
}
.yellow-card {
    background-color: #fef3eb;
    border-radius: 15px;
    margin-bottom: 10px;
    padding: 0 10px 10px;
    box-shadow: 3px 3px 5px rgba(0, 0, 0, 0.1);
}
.content .yellow-card:first-of-type {
    border-top-left-radius: 30px;
    border-top-right-radius: 30px;
}
.tabs {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 10px;
}
.tab-item {
    position: relative;
    flex: 1;
    text-align: center;
    padding: 10px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #553d29;
    transition: all 0.3s ease-in-out;
	font-size: 14px;
}
.tab-item::after {
    content: ' ';
    position: absolute;
    bottom: 0;
    left: 15%;
    height: 3px;
    width: 0%;
    background-image: linear-gradient(to right, #fde7df, #e9443a);
    transition: all 0.3s ease-in-out;
}
.tab-item.active::after {
    width: 70%;
}
.three-items {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #fff;
    border-radius: 15px;
    margin-bottom: 5px;
}
.three-items-item {
    flex: 1;
    padding: 15px 0;
    position: relative;
}
.three-items-item::after {
    content: ' ';
    position: absolute;
    top: 25%;
    right: 0;
    height: 50%;
    width: 1px;
    background-image: linear-gradient(to top, #fff, #f96049);
}
.three-items-item:last-child::after {
    display: none;
}
.scan {
    padding: 20px 5px 10px;
    display: flex;
    align-items: center;
}
.tel {
    padding: 0 20px 5px 5px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.red-card {
    background-color: #f8dac5;
    border-radius: 15px;
    margin-bottom: 10px;
    padding: 0 20px 0 10px;
    box-shadow: 3px 3px 5px rgba(0, 0, 0, 0.1);
    .bet {
        padding: 10px 0;
        border-bottom: 1px solid #f6f6f6;
    }
    .bet:last-child {
        border-bottom: none;
    }
}
.share {
    border-radius: 15px;
    box-shadow: 3px 3px 5px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    position: relative;
}
.share-button-left {
    position: absolute;
    bottom: 7%;
    left: 7%;
    width: 40%;
    height: 20%;
    z-index: 10;
}
.share-button-right {
    position: absolute;
    bottom: 7%;
    right: 6%;
    width: 40%;
    height: 20%;
    z-index: 10;
}
.popup-content {
    width: 90vw;
}
.popup-content-title {
    text-align: center;
    font-size: 20px;
    font-family: '黑体';
    color: #333;
    line-height: 1;
    padding: 10px 0;
    margin: 20px 0;
    background: url('`${pre_url}/static/taobao/static/img/membercenter-01.png`') no-repeat center center;
    background-size: contain;
}
.popup-content .popup-content-title2 {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    border-bottom: 1px solid #d4d4d4;
    margin: 0 15px;
    padding: 10px 0;
}
.popup-content .popup-content-title2:last-child {
    border-bottom: none;
}
.popup-content-form {
    padding: 0 15px;
    /deep/ .u-input {
        border: 1px solid #d4d4d4;
        margin-bottom: 10px;
        border-radius: 10px;
        .u-input__content__prefix-icon {
            min-width: 80px;
        }
    }
}
.popup-content-footer {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 10px 0 30px;
    margin-top: 20px;
    $primary: #5a7fea;
    /deep/ .u-button {
        width: 40%;
        &.u-button--primary {
            background-color: $primary;
            border-color: $primary;
            color: #fff;
            &.u-button--plain {
                background-color: transparent;
                color: $primary;
            }
        }
    }
}
</style>
