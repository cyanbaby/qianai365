(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["carhailing/buy"],{

/***/ 2840:
/*!***************************************************************!*\
  !*** D:/web/李爽/qianai365/main.js?{"page":"carhailing%2Fbuy"} ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _buy = _interopRequireDefault(__webpack_require__(/*! ./carhailing/buy.vue */ 2841));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_buy.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 2841:
/*!**********************************************!*\
  !*** D:/web/李爽/qianai365/carhailing/buy.vue ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./buy.vue?vue&type=template&id=f55d3092& */ 2842);
/* harmony import */ var _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./buy.vue?vue&type=script&lang=js& */ 2844);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./buy.vue?vue&type=style&index=0&lang=css& */ 2846);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["render"],
  _buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "carhailing/buy.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 2842:
/*!*****************************************************************************!*\
  !*** D:/web/李爽/qianai365/carhailing/buy.vue?vue&type=template&id=f55d3092& ***!
  \*****************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=template&id=f55d3092& */ 2843);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_f55d3092___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 2843:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/carhailing/buy.vue?vue&type=template&id=f55d3092& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    couponlist: function () {
      return __webpack_require__.e(/*! import() | components/couponlist/couponlist */ "components/couponlist/couponlist").then(__webpack_require__.bind(null, /*! @/components/couponlist/couponlist.vue */ 4856))
    },
    loading: function () {
      return __webpack_require__.e(/*! import() | components/loading/loading */ "components/loading/loading").then(__webpack_require__.bind(null, /*! @/components/loading/loading.vue */ 4792))
    },
    dpTabbar: function () {
      return __webpack_require__.e(/*! import() | components/dp-tabbar/dp-tabbar */ "components/dp-tabbar/dp-tabbar").then(__webpack_require__.bind(null, /*! @/components/dp-tabbar/dp-tabbar.vue */ 4771))
    },
    popmsg: function () {
      return __webpack_require__.e(/*! import() | components/popmsg/popmsg */ "components/popmsg/popmsg").then(__webpack_require__.bind(null, /*! @/components/popmsg/popmsg.vue */ 4785))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var m0 =
    _vm.isload && _vm.userinfo.leveldk_money > 0 && _vm.ykset.discount
      ? _vm.t("会员")
      : null
  var m1 = _vm.isload && _vm.product.is_coupon == 1 ? _vm.t("优惠券") : null
  var m2 =
    _vm.isload && _vm.product.is_coupon == 1 && _vm.couponCount > 0
      ? _vm.t("color1")
      : null
  var m3 =
    _vm.isload && _vm.product.is_coupon == 1 && !(_vm.couponCount > 0)
      ? _vm.t("优惠券")
      : null
  var m4 = _vm.isload && _vm.userinfo.score2money > 0 ? _vm.t("积分") : null
  var m5 = _vm.isload && _vm.userinfo.score2money > 0 ? _vm.t("积分") : null
  var m6 = _vm.isload && !_vm.issubmit ? _vm.t("color1") : null
  var m7 = _vm.isload && !_vm.issubmit ? _vm.t("color1rgb") : null
  var m8 = _vm.isload && _vm.couponvisible ? _vm.t("优惠券") : null
  var m9 = _vm.isload && _vm.yuyuevisible ? _vm.t("color1") : null
  var m10 = _vm.isload && _vm.yuyuevisible ? _vm.t("color1rgb") : null
  var m11 = _vm.isload && _vm.yuyuevisible ? _vm.t("color1") : null
  var m12 = _vm.isload && _vm.yuyuevisible ? _vm.t("color1rgb") : null
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.yuyuevisible = false
    }
    _vm.e1 = function ($event) {
      _vm.yuyuevisible = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        m1: m1,
        m2: m2,
        m3: m3,
        m4: m4,
        m5: m5,
        m6: m6,
        m7: m7,
        m8: m8,
        m9: m9,
        m10: m10,
        m11: m11,
        m12: m12,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 2844:
/*!***********************************************************************!*\
  !*** D:/web/李爽/qianai365/carhailing/buy.vue?vue&type=script&lang=js& ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=script&lang=js& */ 2845);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 2845:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/carhailing/buy.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

var app = getApp();
var _default = {
  data: function data() {
    return {
      opt: {},
      loading: false,
      isload: false,
      menuindex: -1,
      pre_url: app.globalData.pre_url,
      test: 'test',
      totalprice: '0.00',
      couponvisible: false,
      linkman: '',
      tel: '',
      userinfo: {},
      editorFormdata: [],
      issubmit: false,
      dateIndex: 0,
      proid: '',
      ykset: {},
      couponrid: '',
      couponkey: -1,
      coupontype: 1,
      coupon_money: 0,
      couponList: [],
      couponCount: 0,
      product: {},
      workerinfo: {},
      formdata: [],
      gwcnum: 1,
      leveldk_money: 0,
      formdata_money: 0,
      formdata_label: [],
      priceAry: [],
      years: [],
      endyears: [],
      startyears: [],
      hour: [],
      min: [],
      yuyuevisible: false,
      value: [0, 0, 0],
      //时间组件选中的值
      yytime: [],
      //接口返回的数据
      open_type: 0,
      //打开类型 1：打开开始时间 2：打开结束时间
      start_time: '',
      //选中的开始时间
      end_time: '',
      //选中的结束时间
      difftime: 0,
      //天数差
      difftext: '',
      //天数小时拼接
      start_value: [],
      //开始时间的选中
      end_value: [],
      //结束时间的选中
      usescore: 0,
      scoredk_money: 0,
      buynum: 1
    };
  },
  onLoad: function onLoad(opt) {
    this.opt = app.getopts(opt);
    if (this.opt && this.opt.dateIndex) this.dateIndex = this.opt.dateIndex;
    if (this.opt && this.opt.proid) this.proid = this.opt.proid;
    this.getdata();
  },
  onPullDownRefresh: function onPullDownRefresh() {
    this.getdata();
  },
  methods: {
    getTime: function getTime() {
      var time = this.years[this.value[0]] + ' ' + this.hour[this.value[1]] + ':' + this.min[this.value[2]];
      //开始时间选择时
      if (this.open_type == 1) {
        this.start_time = time;
        var difftime = this.getDateDiff(this.start_time, this.end_time, 'day');
        if (difftime < 0) {
          app.error('开始时间必须小于结束时间');
          return;
        }
        //保存 开始时间的选择的位置
        this.start_value = this.value;
        if (this.years[this.value[0] + 2]) {
          this.value = [this.value[0] + 2, this.value[1], this.value[2]];
        } else {
          this.value = [this.value[0], this.value[1], this.value[2]];
        }
        console.log(this.start_value, 'starut');
      }
      //结束时间选择时
      if (this.open_type == 2) {
        this.end_time = time;
        console.log(this.end_time);
        var difftime = this.getDateDiff(this.start_time, this.end_time, 'day');
        if (difftime < 0) {
          app.error('结束时间必须大于开始时间');
          return;
        }
        this.end_value = this.value;
        console.log(this.end_value, 'this.end_value');
      }
      this.difftime = difftime;
      console.log(difftime);
      this.computetime();
      this.yuyuevisible = false;
    },
    computetime: function computetime() {
      //如果天数差大于0时，拼接天数 和计算 是天数 大于4天为一天
      var difftime = this.difftime;
      if (difftime) {
        var diffarr = difftime.toString().split(".");
        var tian = diffarr[0] > 0 ? diffarr[0] + '天' : '';
        var xiaoshi = diffarr[1] > 0 ? (diffarr[1] / 100 * 24).toFixed(0) : '';
        var xiaoshi_txt = xiaoshi > 0 ? xiaoshi + '时' : '';
        this.difftext = tian + xiaoshi_txt;
        var zc_hour_day = this.ykset.zc_hour_day ? this.ykset.zc_hour_day : 4;
        if (xiaoshi >= zc_hour_day && xiaoshi > 0) {
          this.gwcnum = parseInt(diffarr[0]) + 1;
        } else if (xiaoshi < zc_hour_day && xiaoshi > 0) {
          this.gwcnum = parseInt(diffarr[0]) + 0.5;
        } else {
          this.gwcnum = diffarr[0];
        }
        console.log(this.gwcnum, 'this.gwcnum');
        this.calculatePrice();
      }
    },
    bindChange: function bindChange(e) {
      var val = e.detail.value;
      console.log(val);
      var dateindex = val[0];
      dateindex = dateindex >= 1 ? 1 : dateindex;
      if (dateindex == 0 && val[1] == 0) {
        this.min = this.yytime[0]['min1'];
        this.hour = this.yytime[0]['hour'];
      } else {
        this.min = this.yytime[dateindex]['min'];
        this.hour = this.yytime[dateindex]['hour'];
      }
      this.value = val;
    },
    toStartYuyue: function toStartYuyue() {
      this.years = this.startyears;
      this.open_type = 1;
      this.value = this.start_value.length > 0 ? this.start_value : this.value;
      if (this.value[0] == 0) {
        //是年的第一条数据时 使用0
        this.min = this.yytime[0]['min1'];
        this.hour = this.yytime[0]['hour'];
      } else {
        this.min = this.yytime[1]['min'];
        this.hour = this.yytime[1]['hour'];
      }
      this.yuyuevisible = true;
    },
    toEndYuyue: function toEndYuyue() {
      this.years = this.endyears;
      console.log(this.years, 'years');
      if (this.start_time == '') {
        app.error('请先选择开始时间');
        return;
      }
      this.open_type = 2;
      this.value = this.end_value.length > 0 ? this.end_value : this.value;
      if (this.value[0] == 0) {
        //是年的第一条数据时 使用0
        this.min = this.yytime[0]['min1'];
        this.hour = this.yytime[0]['hour'];
      } else {
        this.min = this.yytime[1]['min'];
        this.hour = this.yytime[1]['hour'];
      }
      this.yuyuevisible = true;
    },
    getdata: function getdata() {
      var that = this;
      app.get('ApiCarHailing/buy', {
        proid: that.proid,
        dateIndex: that.dateIndex
      }, function (res) {
        if (res.status == 0) {
          app.error(res.msg);
          if (res.msg == '可供车辆不足') {
            if (res.tourl) {
              console.log(res.tourl);
              setTimeout(function () {
                app.goto(res.tourl);
              }, 2000);
              return;
            }
          }
          setTimeout(function () {
            app.goback();
          }, 2000);
          return;
        }
        if (!that.linkman) {
          that.linkman = res.linkman;
        }
        if (!that.tel) {
          that.tel = res.tel;
        }
        that.userinfo = res.userinfo;
        that.ykset = res.ykset;
        that.product = res.product;
        that.workerinfo = res.workerinfo;
        that.couponList = res.couponList;
        that.couponCount = res.couponCount;
        that.formdata = res.formdata;
        that.yytime = res.yytime;
        that.years = that.startyears = res.years;
        that.endyears = res.endyears;
        that.scoredk_money = that.userinfo.scoredk_money;
        if (that.yytime.length > 0 && that.product.cid == 1) {
          that.hour = that.yytime[0]['hour'];
          that.min = that.yytime[0]['min1'];
          //计算默认的租车天数
          that.open_type = 1;
          that.getTime();
          that.open_type = 2;
          that.getTime();
        }
        var leveldk_money = 0;
        var sell_price = res.product.sell_price;
        var userinfo = res.userinfo;
        if (that.ykset.discount && userinfo.discount > 0 && userinfo.discount < 10) {
          leveldk_money = sell_price * (1 - userinfo.discount * 0.1);
          leveldk_money = leveldk_money.toFixed(2);
        }
        that.leveldk_money = leveldk_money;
        that.calculatePrice();
        that.loaded();
      });
    },
    chooseCoupon: function chooseCoupon(e) {
      var couponrid = e.rid;
      var couponkey = e.key;
      if (couponrid == this.couponrid) {
        this.couponkey = -1;
        this.couponrid = '';
        this.coupontype = 1;
        this.coupon_money = 0;
        this.couponvisible = false;
      } else {
        var couponList = this.couponList;
        var coupon_money = couponList[couponkey]['money'];
        var coupontype = couponList[couponkey]['type'];
        if (coupontype == 10) {
          coupon_money = this.product.sell_price * (100 - couponList[couponkey]['discount']) * 0.01;
        }
        this.couponkey = couponkey;
        this.couponrid = couponrid;
        this.coupontype = coupontype;
        this.coupon_money = coupon_money;
        this.couponvisible = false;
      }
      this.calculatePrice();
    },
    showCouponList: function showCouponList(e) {
      this.couponvisible = true;
    },
    handleClickMask: function handleClickMask() {
      this.couponvisible = false;
    },
    //计算价格
    calculatePrice: function calculatePrice() {
      var that = this;
      var product_price = parseFloat(that.product.sell_price * this.gwcnum);
      product_price = parseFloat(product_price * this.buynum);
      var coupon_money = parseFloat(that.coupon_money); //-优惠券抵扣 
      var leveldk_money = parseFloat(that.leveldk_money); //-会员折扣
      var formdata_money = parseFloat(that.formdata_money); //表单价格
      if (that.coupontype == 3) coupon_money = product_price;
      if (that.usescore) {
        var scoredk_money = parseFloat(that.scoredk_money); //-积分抵扣
      } else {
        var scoredk_money = 0;
      }
      var totalprice = product_price - coupon_money - leveldk_money;
      if (formdata_money > 0) {
        totalprice = parseFloat(totalprice + formdata_money);
      }
      if (totalprice < 0) totalprice = 0;
      var scoredkmaxpercent = parseFloat(that.userinfo.scoredkmaxpercent); //最大抵扣比例

      if (scoredk_money > 0 && scoredkmaxpercent > 0 && scoredkmaxpercent < 100 && scoredk_money > totalprice * scoredkmaxpercent * 0.01) {
        scoredk_money = totalprice * scoredkmaxpercent * 0.01;
        totalprice = totalprice - scoredk_money;
      }
      totalprice = totalprice.toFixed(2);
      that.totalprice = totalprice;
    },
    //减
    gwcminus: function gwcminus(e) {
      this.gwcnum = this.gwcnum <= 1 ? this.gwcnum : this.gwcnum - 1;
      this.calculatePrice();
    },
    //加
    gwcplus: function gwcplus(e) {
      this.gwcnum = this.gwcnum + 1;
      this.calculatePrice();
    },
    //输入
    gwcinput: function gwcinput(e) {
      var gwcnum = parseInt(e.detail.value);
      if (gwcnum < 1) return 1;
      this.gwcnum = gwcnum;
      if (this.gwcnum >= 1) {
        this.calculatePrice();
      }
    },
    //减
    buynumminus: function buynumminus(e) {
      console.log(e);
      this.buynum = this.buynum <= 1 ? this.buynum : this.buynum - 1;
      this.calculatePrice();
    },
    //加
    buynumplus: function buynumplus(e) {
      var buynum = this.buynum + 1;
      if (buynum > this.product.car_num) {
        buynum = this.product.car_num;
      }
      this.buynum = buynum;
      this.calculatePrice();
    },
    //输入
    buynuminput: function buynuminput(e) {
      var buynum = parseInt(e.detail.value);
      if (buynum < 1) return 1;
      this.buynum = buynum;
      if (this.buynum >= 1) {
        this.calculatePrice();
      }
    },
    //积分抵扣
    scoredk: function scoredk(e) {
      var usescore = e.detail.value[0];
      if (!usescore) usescore = 0;
      this.usescore = usescore;
      this.calculatePrice();
    },
    //提交并支付
    topay: function topay(e) {
      var that = this;
      var linkman = this.linkman;
      var tel = this.tel;
      var proid = this.proid;
      var couponrid = this.couponrid;
      var dateIndex = this.dateIndex;
      if (!linkman || !tel) {
        app.error('请填写联系人及联系电话');
        return;
      }
      var formdata_fields = that.formdata;
      var formdata = e.detail.value;
      var formdata_money = that.formdata_money;
      var formdata_title = that.formdata_title;
      var start_time = that.start_time;
      var end_time = that.end_time;
      if (that.product.cid == 1 && (start_time == '' || end_time == '' || that.gwcnum < 1)) {
        app.error('租车时间不得少于4个小时');
        return;
      }
      var newformdata = {};
      for (var j = 0; j < formdata_fields.length; j++) {
        var thisfield = 'form_' + j;
        if (formdata_fields[j].val3 == 1 && (formdata[thisfield] === '' || formdata[thisfield] === undefined || formdata[thisfield].length == 0)) {
          app.alert(formdata_fields[j].val1 + ' 必填');
          return;
        }
        if (formdata_fields[j].key == 'selector') {
          console.log(formdata[thisfield], '---');
          formdata[thisfield] = formdata_fields[j].valdata[formdata[thisfield]];
        }
        newformdata['form' + j] = formdata[thisfield];
      }
      var usescore = this.usescore;
      app.showLoading('提交中');
      app.post('ApiCarHailing/createOrder', {
        linkman: linkman,
        tel: tel,
        formdata: newformdata,
        proid: proid,
        dateIndex: dateIndex,
        couponrid: couponrid,
        num: that.gwcnum,
        start_time: start_time,
        end_time: end_time,
        usescore: usescore,
        buynum: that.buynum
      }, function (res) {
        app.showLoading(false);
        if (res.status == 1 && res.payorderid) {
          that.issubmit = true;
          app.goto('/pagesExt/pay/pay?id=' + res.payorderid);
        } else if (res.status == 1 && !res.payorderid) {
          app.alert('预约成功', function () {
            app.goto('orderlist');
          });
        } else if (res.status == 0) {
          app.error(res.msg);
          console.log(res.msg);
          if (res.msg == '可供车辆不足') {
            setTimeout(function () {
              if (that.ykset.tourl) {
                app.goto(that.ykset.tourl);
              }
            });
          }
          return;
        }
      });
    },
    editorChooseImage: function editorChooseImage(e) {
      var that = this;
      var idx = e.currentTarget.dataset.idx;
      var editorFormdata = that.editorFormdata;
      if (!editorFormdata) editorFormdata = [];
      app.chooseImage(function (data) {
        editorFormdata[idx] = data[0];
        that.editorFormdata = editorFormdata;
        that.test = Math.random();
      });
    },
    removeimg: function removeimg(e) {
      var that = this;
      var idx = e.currentTarget.dataset.idx;
      var pics = that.editorFormdata;
      pics.splice(idx, 1);
      that.editorFormdata = pics;
    },
    editorBindPickerChange: function editorBindPickerChange(e) {
      var that = this;
      var idx = e.currentTarget.dataset.idx;
      var val = e.detail.value;
      var editorFormdata = that.editorFormdata;
      if (!editorFormdata) editorFormdata = [];
      editorFormdata[idx] = val;
      that.editorFormdata = editorFormdata;
      that.test = Math.random();
    },
    selectorPickerChange: function selectorPickerChange(e) {
      var that = this;
      var idx = e.currentTarget.dataset.idx;
      var val = e.detail.value;
      var editorFormdata = that.editorFormdata;
      if (!editorFormdata) editorFormdata = [];
      editorFormdata[idx] = val;
      that.editorFormdata = editorFormdata;
      that.test = Math.random();
      that.formdata_money = 0;
      var valdata = that.formdata[idx].valdata;
      that.priceAry[idx] = valdata[val];
      var ary = [];
      for (var i = 0; i < that.priceAry.length; i++) {
        if (that.priceAry[i]) {
          ary.push(parseFloat(that.priceAry[i].value));
        }
      }
      var totalPrice = that.getSum(ary);
      that.formdata_money = totalPrice ? parseFloat(totalPrice) : 0;
      that.calculatePrice();
    },
    getSum: function getSum(arr) {
      var s = 0;
      for (var i = arr.length - 1; i >= 0; i--) {
        if (!isNaN(parseFloat(arr[i]))) {
          s += arr[i];
        }
      }
      return s;
    },
    inputLinkman: function inputLinkman(e) {
      this.linkman = e.detail.value;
    },
    inputTel: function inputTel(e) {
      this.tel = e.detail.value;
    },
    getDateDiff: function getDateDiff(startTime, endTime, diffType) {
      if (endTime == '') {
        endTime = startTime;
      }
      //将xxxx-xx-xx的时间格式，转换为 xxxx/xx/xx的格式 
      startTime = startTime.replace(/\-/g, "/");
      endTime = endTime.replace(/\-/g, "/");
      //将计算间隔类性字符转换为小写
      diffType = diffType.toLowerCase();
      var sTime = new Date(startTime); //开始时间
      var eTime = new Date(endTime); //结束时间
      console.log(eTime.getTime());
      //作为除数的数字
      var timeType = 1;
      switch (diffType) {
        case "second":
          timeType = 1000;
          break;
        case "minute":
          timeType = 1000 * 60;
          break;
        case "hour":
          timeType = 1000 * 3600;
          break;
        case "day":
          timeType = 1000 * 3600 * 24;
          break;
        default:
          break;
      }
      return parseFloat((eTime.getTime() - sTime.getTime()) / parseInt(timeType)).toFixed(2);
    }
  }
};
exports.default = _default;

/***/ }),

/***/ 2846:
/*!*******************************************************************************!*\
  !*** D:/web/李爽/qianai365/carhailing/buy.vue?vue&type=style&index=0&lang=css& ***!
  \*******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=style&index=0&lang=css& */ 2847);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 2847:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/carhailing/buy.vue?vue&type=style&index=0&lang=css& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[2840,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/carhailing/buy.js.map