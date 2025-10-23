<template>
    <view class="membercenter">
        <u-navbar leftIconColor="#fff" autoBack height="52" bgColor="transparent" placeholder></u-navbar>
        <view class="header">
            <view class="header-content">
                <view class="avatar">
                    <u-avatar src="/static/img/index-content-card-boxs-img-3.png" size="60"></u-avatar>
                </view>
                <view class="info">
                    <view class="name">
                        <u--text text="江南铺子" color="#fddec4" size="16"></u--text>
                        <view style="width: 10px;"></view>
                        <image mode="heightFix" src="/static/img/membercenter-name.png" style="height: 20px" />
                    </view>
                    <view class="time">
                        <u--text text="2026.06.30到期" color="#c2a88f" size="12"></u--text>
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
        return {};
    }
};
</script>

<style lang="scss" scoped>
.membercenter {
    width: 100%;
    min-height: 100vh;
    background: url('/static/img/membercenter-bg.jpg') no-repeat top center;
    background-color: #f5f5f5;
    background-size: 100% auto;
}
.header {
    margin: 15px;
    font-family: '黑体';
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
</style>
