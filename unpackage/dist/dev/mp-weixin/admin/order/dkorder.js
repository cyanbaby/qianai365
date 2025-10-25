require('../common/vendor.js');(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["admin/order/dkorder"],{

/***/ 2204:
/*!**********************************************************************!*\
  !*** D:/web/李爽/qianai365/main.js?{"page":"admin%2Forder%2Fdkorder"} ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _dkorder = _interopRequireDefault(__webpack_require__(/*! ./admin/order/dkorder.vue */ 2205));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_dkorder.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 2205:
/*!***************************************************!*\
  !*** D:/web/李爽/qianai365/admin/order/dkorder.vue ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dkorder.vue?vue&type=template&id=789cad88& */ 2206);
/* harmony import */ var _dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dkorder.vue?vue&type=script&lang=js& */ 2208);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./dkorder.vue?vue&type=style&index=0&lang=css& */ 2210);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["render"],
  _dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "admin/order/dkorder.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 2206:
/*!**********************************************************************************!*\
  !*** D:/web/李爽/qianai365/admin/order/dkorder.vue?vue&type=template&id=789cad88& ***!
  \**********************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./dkorder.vue?vue&type=template&id=789cad88& */ 2207);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_template_id_789cad88___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 2207:
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/admin/order/dkorder.vue?vue&type=template&id=789cad88& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    uniDataPicker: function () {
      return Promise.all(/*! import() | components/uni-data-picker/uni-data-picker */[__webpack_require__.e("common/vendor"), __webpack_require__.e("components/uni-data-picker/uni-data-picker")]).then(__webpack_require__.bind(null, /*! @/components/uni-data-picker/uni-data-picker.vue */ 4740))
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
  var m0 = _vm.t("color1")
  var m1 = _vm.t("color1rgb")
  var m2 = _vm.t("color1")
  var m3 = _vm.t("color1rgb")
  var l0 = _vm.__map(_vm.prodata, function (item, index2) {
    var $orig = _vm.__get_orig(item)
    var m4 = item.product.product_type == 1 ? _vm.t("color1rgb") : null
    return {
      $orig: $orig,
      m4: m4,
    }
  })
  var g0 = _vm.freightList.length
  var l1 = g0
    ? _vm.__map(_vm.freightList, function (item, index) {
        var $orig = _vm.__get_orig(item)
        var m5 = _vm.freightkey == index ? _vm.t("color1") : null
        var m6 = _vm.freightkey == index ? _vm.t("color1rgb") : null
        return {
          $orig: $orig,
          m5: m5,
          m6: m6,
        }
      })
    : null
  var g1 = g0
    ? _vm.buydata.storedata &&
      _vm.buydata.storedata.length &&
      _vm.buydata.pstype == 1
    : null
  var g2 = g0 && _vm.buydata.pstype == 5 ? _vm.buydata.storedata.length : null
  var l2 =
    g0 && _vm.buydata.pstype == 5
      ? _vm.__map(_vm.buydata.storedata, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var m7 =
            (_vm.storeshowall ? index < 5 : true) &&
            _vm.buydata.storekey == index
              ? _vm.t("color1")
              : null
          return {
            $orig: $orig,
            m7: m7,
          }
        })
      : null
  var g3 =
    g0 && _vm.buydata.pstype == 5
      ? _vm.buydata.storedata.length > 5 && _vm.storeshowall
      : null
  var m8 = _vm.t("color1")
  var m9 = _vm.t("color1rgb")
  var m10 = _vm.t("color1")
  var m11 = _vm.t("color1rgb")
  var m12 = _vm.dialogShow ? _vm.t("color1") : null
  var l3 = _vm.isshowglass
    ? _vm.__map(_vm.glassrecordlist, function (item, index) {
        var $orig = _vm.__get_orig(item)
        var m13 = _vm.t("color1")
        return {
          $orig: $orig,
          m13: m13,
        }
      })
    : null
  var m14 = _vm.isshowglass ? _vm.t("color1") : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        m1: m1,
        m2: m2,
        m3: m3,
        l0: l0,
        g0: g0,
        l1: l1,
        g1: g1,
        g2: g2,
        l2: l2,
        g3: g3,
        m8: m8,
        m9: m9,
        m10: m10,
        m11: m11,
        m12: m12,
        l3: l3,
        m14: m14,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 2208:
/*!****************************************************************************!*\
  !*** D:/web/李爽/qianai365/admin/order/dkorder.vue?vue&type=script&lang=js& ***!
  \****************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./dkorder.vue?vue&type=script&lang=js& */ 2209);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 2209:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/admin/order/dkorder.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni, wx) {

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
      mid: '',
      pre_url: app.globalData.pre_url,
      merberInfo: {
        realname: '',
        tel: '',
        headimg: '',
        id: ''
      },
      linkman: '',
      tel: '',
      prodata: [],
      freightList: [],
      freightkey: 0,
      address: '',
      freight: '商家配送',
      pstype: 1,
      goodsprice: '',
      totalprice: '',
      totalpricefocus: true,
      payTypeArr: [],
      payTypeIndex: 0,
      paytype: '',
      dialogShow: false,
      onSharelink: '',
      navigationMenu: {},
      platform: app.globalData.platform,
      statusBarHeight: 20,
      userAddress: {
        tel: '',
        name: '',
        address: '',
        regiondata: ''
      },
      regiondata: '',
      items: [],
      orderNotes: '',
      buydata: {},
      storeshowall: true,
      freight_id: '',
      storeid: '',
      isshowglass: false,
      glassrecordlist: [],
      grid: 0,
      hasglassproduct: 0,
      curindex: 0
    };
  },
  onLoad: function onLoad(opt) {
    var that = this;
    this.mid = opt.mid ? opt.mid : '';
    this.userAddress = opt.addressData ? JSON.parse(opt.addressData) : this.userAddress;
    if (opt.addressData) {
      this.changeAddress(this.userAddress);
    }
    if (this.mid) {
      this.getMemberInfo(this.mid);
    }
    this.getpaytype(); //代客下单支付方式
    var sysinfo = uni.getSystemInfoSync();
    this.statusBarHeight = sysinfo.statusBarHeight;
    this.wxNavigationBarMenu();
    app.get('ApiIndex/getCustom', {}, function (customs) {
      var url = app.globalData.pre_url + '/static/area.json';
      if (customs.data.includes('plug_zhiming')) {
        url = app.globalData.pre_url + '/static/area_gaoxin.json';
      }
      uni.request({
        url: url,
        data: {},
        method: 'GET',
        header: {
          'content-type': 'application/json'
        },
        success: function success(res2) {
          that.items = res2.data;
        }
      });
    });
  },
  onShow: function onShow() {
    var that = this;
    uni.$once('dkPageOn', function (res) {
      that.userAddress = res;
      that.changeAddress(res);
    });
    if (this.hasglassproduct == 1) {
      this.getglassrecord();
    }
    if (this.mid) this.getdatacart(this.mid);
  },
  computed: {
    priceCount: function priceCount() {
      this.goodsprice = this.prodata.reduce(function (total, current) {
        return total + current.num * current.guige.sell_price;
      }, 0);
      this.totalprice = (Number(this.goodsprice) + Number(0)).toFixed(2);
      var num = this.prodata.reduce(function (total, current) {
        return total + current.num * current.guige.sell_price;
      }, 0);
      return num.toFixed(2);
    }
  },
  onShareAppMessage: function onShareAppMessage() {
    return this._sharewx({
      title: this.prodata[0].name,
      pic: this.prodata[0].product.pic,
      link: this.onSharelink
    });
  },
  methods: {
    doStoreShowAll: function doStoreShowAll() {
      this.storeshowall = false;
    },
    choosestore: function choosestore(e) {
      this.buydata.storekey = e;
      this.storeid = this.buydata.storedata[this.buydata.storekey].id;
    },
    changeFreight: function changeFreight(item, index) {
      var that = this;
      var bid = that.mid;
      that.freightkey = index;
      that.buydata = that.freightList[index];
      that.freight_id = that.freightList[index].id;
      that.pstype = that.freightList[index].pstype;
      if (that.buydata.pstype == 5) {
        that.storeid = that.buydata.storedata[0].id;
      }
    },
    focusInput: function focusInput() {
      var that = this;
      that.$nextTick(function () {
        that.totalpricefocus = false;
      });
    },
    telInput: function telInput(event) {
      this.userAddress['tel'] = event.detail.value;
    },
    linkmanInput: function linkmanInput(event) {
      this.userAddress['name'] = event.detail.value;
    },
    addressInput: function addressInput(event) {
      this.userAddress['address'] = event.detail.value;
    },
    regionchange: function regionchange(e) {
      var value = e.detail.value;
      this.regiondata = value[0].text + '/' + value[1].text + '/' + value[2].text;
      this.userAddress['regiondata'] = this.regiondata;
    },
    goBack: function goBack() {
      app.goto('/admin/index/index', 'reLaunch');
    },
    wxNavigationBarMenu: function wxNavigationBarMenu() {
      if (this.platform == 'wx') {
        //胶囊菜单信息
        this.navigationMenu = wx.getMenuButtonBoundingClientRect();
      }
    },
    getMemberInfo: function getMemberInfo(mid) {
      var that = this;
      that.loading = true;
      app.post('ApiAdminMember/index', {
        id: mid,
        pagenum: '1'
      }, function (res) {
        that.loading = false;
        var memberdata = {};
        if (res.datalist) {
          memberdata = res.datalist[0];
        }
        ;
        that.merberInfo = memberdata;
        if (!that.linkman) {
          that.linkman = that.merberInfo.realname ? that.merberInfo.realname : '';
        }
        if (!that.tel) {
          that.tel = that.merberInfo.tel ? that.merberInfo.tel : '';
        }
        that.mid = that.merberInfo.id;
        that.userAddress.tel = that.merberInfo.tel ? that.merberInfo.tel : that.tel;
        that.userAddress.name = that.merberInfo.realname ? that.merberInfo.realname : that.linkman;
        that.getdatacart(that.mid);
      });
    },
    clearShopCartFn: function clearShopCartFn(id) {
      var that = this;
      uni.showModal({
        title: '提示',
        content: '确认删除选购的商品吗？',
        success: function success(res) {
          if (res.confirm) {
            app.post("ApiAdminOrderlr/cartdelete", {
              mid: that.mid,
              cartid: id
            }, function (res) {
              that.getdatacart(that.mid);
            });
          } else if (res.cancel) {}
        }
      });
    },
    shareBut: function shareBut() {
      this.dialogShow = false;
    },
    showdialog: function showdialog() {
      this.dialogShow = !this.dialogShow;
    },
    bindPickerChange: function bindPickerChange(e) {
      this.payTypeIndex = e.detail.value;
      this.paytype = this.payTypeArr[this.payTypeIndex];
    },
    getpaytype: function getpaytype() {
      var that = this;
      app.post('ApiAdminOrderlr/getpaytype', {}, function (res) {
        if (res.status == 1) {
          that.payTypeArr = Object.values(res.datalist);
          that.paytype = that.payTypeArr[0];
        }
      });
    },
    totalpricenblur: function totalpricenblur() {
      this.totalpricefocus = true;
    },
    inputPrice: function inputPrice(event, index) {
      this.prodata[index].guige.sell_price = event.detail.value;
    },
    getdatacart: function getdatacart(id) {
      var that = this;
      that.loading = true;
      app.post('ApiAdminOrderlr/cart', {
        mid: id
      }, function (res) {
        that.loading = false;
        that.prodata = res.cartlist;
        that.freightList = res.freightList;
        that.buydata = that.freightList[0];
        that.freight_id = that.freightList[0].id;
        that.hasglassproduct = res.hasglassproduct;
      });
    },
    selectAddres: function selectAddres() {
      if (!this.merberInfo.id) return app.error('请先选择会员');
      app.goto('dkaddress?mid=' + this.merberInfo.id);
    },
    changeAddress: function changeAddress(res) {
      var that = this;
      if (res.type == 1) {
        //选择地址
        if (res.area) {
          that.address = res.area + res.address;
        } else {
          that.address = res.address;
        }
      } else {
        //添加地址
        that.address = res.address;
      }
      that.$nextTick(function () {
        that.$refs.unidatapicker.inputSelected = [];
      });
      that.regiondata = res.regiondata;
      that.linkman = res.name;
      that.tel = res.tel;
    },
    addshop: function addshop() {
      if (!this.merberInfo.id) return app.error('请先选择会员');
      app.goto('dkfastbuy?mid=' + this.merberInfo.id + '&addressData=' + JSON.stringify(this.userAddress));
    },
    //提交代付款订单 
    topay: function topay(e) {
      var that = this;
      var mid = that.merberInfo.id;
      var linkman = that.linkman;
      var tel = that.tel;
      var address = that.address;
      var freight = that.freight;
      var freightprice = 0;
      var paycheck = that.paycheck;
      var totalprice = that.totalprice;
      var goodsprice = that.goodsprice;
      var prodata = that.prodata;
      var paytype = that.paytype;
      var remark = that.orderNotes;
      var storeid = that.storeid;
      var freight_id = that.freight_id;
      if (!mid) return app.error('请先选择会员');
      if (!linkman) return app.error('请输入联系人');
      if (!tel) return app.error('请输入联系电话');
      if (that.pstype != 1) {
        if (!that.regiondata) return app.error('请先选择地区');
        if (!address) return app.error('请输入地址');
      }
      if (!that.prodata.length) return app.error('请添加商品');
      var province = that.regiondata.split('/')[0] || '';
      var city = that.regiondata.split('/')[1] || '';
      var district = that.regiondata.split('/')[2] || '';
      var prodataIdArr = [];
      for (var i = 0; i < prodata.length; i++) {
        var prodataIdStr = prodata[i].product.id + ',' + prodata[i].guige.id + ',' + prodata[i].num + ',' + prodata[i].guige.sell_price;
        if (prodata[i].product.glass_record_id && prodata[i].product.glass_record_id > 0) {
          prodataIdStr += ',' + prodata[i].product.glass_record_id;
        }
        prodataIdArr.push(prodataIdStr);
      }
      app.showLoading('提交中');
      app.post('ApiAdminOrderlr/createOrder', {
        mid: mid,
        linkman: linkman,
        tel: tel,
        address: address,
        province: province,
        city: city,
        district: district,
        // freight:freight,
        freightprice: freightprice,
        paycheck: '1',
        totalprice: totalprice,
        goodsprice: that.goodsprice,
        prodata: prodataIdArr.join('-'),
        paytype: paytype,
        remark: remark,
        storeid: storeid,
        freight_id: freight_id
      }, function (res) {
        app.showLoading(false);
        if (res.status == 0) {
          //that.showsuccess(res.data.msg);
          app.error(res.msg);
          return;
        } else {
          app.success('下单成功！');
          that.onSharelink = res.url;
          that.dialogShow = true;
          that.getMemberInfo(that.mid);
        }
      });
    },
    showglass: function showglass(e) {
      var that = this;
      var grid = e.currentTarget.dataset.grid;
      var index = e.currentTarget.dataset.index;
      if (that.glassrecordlist.length < 1) {
        //没有数据 就重新请求
        that.getglassrecord();
      } else {
        that.isshowglass = true;
      }
      that.curindex = index;
      that.grid = grid;
    },
    getglassrecord: function getglassrecord(e) {
      var that = this;
      if (that.hasglassproduct == 1) {
        that.loading = true;
        app.post('ApiGlass/myrecord', {
          pagenum: 1,
          listrow: 100
        }, function (res) {
          that.loading = false;
          var datalist = res.data;
          that.glassrecordlist = datalist;
          that.isshowglass = true;
        });
      }
    },
    hideglass: function hideglass(e) {
      var that = this;
      that.isshowglass = false;
    },
    chooseglass: function chooseglass(e) {
      var that = this;
      var gindex = e.detail.value;
      var prodata = that.prodata;
      var index = that.curindex;
      var glassrecordlist = that.glassrecordlist;
      var prodataArr = [];
      var sid = glassrecordlist[gindex].id;
      that.prodata[index].product.glass_record_id = sid;
      that.prodata[index].product.glassrecord = glassrecordlist[gindex];
      that.isshowglass = false;
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"]))

/***/ }),

/***/ 2210:
/*!************************************************************************************!*\
  !*** D:/web/李爽/qianai365/admin/order/dkorder.vue?vue&type=style&index=0&lang=css& ***!
  \************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./dkorder.vue?vue&type=style&index=0&lang=css& */ 2211);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_dkorder_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 2211:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/admin/order/dkorder.vue?vue&type=style&index=0&lang=css& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[2204,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/admin/order/dkorder.js.map