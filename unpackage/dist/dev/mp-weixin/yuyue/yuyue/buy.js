(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["yuyue/yuyue/buy"],{

/***/ 4524:
/*!******************************************************************!*\
  !*** D:/web/李爽/qianai365/main.js?{"page":"yuyue%2Fyuyue%2Fbuy"} ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _buy = _interopRequireDefault(__webpack_require__(/*! ./yuyue/yuyue/buy.vue */ 4525));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_buy.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 4525:
/*!***********************************************!*\
  !*** D:/web/李爽/qianai365/yuyue/yuyue/buy.vue ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./buy.vue?vue&type=template&id=1ec477b8& */ 4526);
/* harmony import */ var _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./buy.vue?vue&type=script&lang=js& */ 4528);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./buy.vue?vue&type=style&index=0&lang=css& */ 4530);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "yuyue/yuyue/buy.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 4526:
/*!******************************************************************************!*\
  !*** D:/web/李爽/qianai365/yuyue/yuyue/buy.vue?vue&type=template&id=1ec477b8& ***!
  \******************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=template&id=1ec477b8& */ 4527);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_template_id_1ec477b8___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 4527:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/yuyue/yuyue/buy.vue?vue&type=template&id=1ec477b8& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    yybuydialog: function () {
      return __webpack_require__.e(/*! import() | components/yybuydialog/yybuydialog */ "components/yybuydialog/yybuydialog").then(__webpack_require__.bind(null, /*! @/components/yybuydialog/yybuydialog.vue */ 5413))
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
  var l3 = _vm.isload
    ? _vm.__map(_vm.allbuydata, function (buydata, index) {
        var $orig = _vm.__get_orig(buydata)
        var l0 = _vm.__map(_vm.fwtypelist, function (item, idx2) {
          var $orig = _vm.__get_orig(item)
          var m0 = item.key == _vm.sindex ? _vm.t("color1") : null
          var m1 = item.key == _vm.sindex ? _vm.t("color1rgb") : null
          return {
            $orig: $orig,
            m0: m0,
            m1: m1,
          }
        })
        var m2 =
          (buydata.fwpeople == 1 || buydata.fwpeople == 3) &&
          (!_vm.workerid || _vm.workerid == 0)
            ? _vm.isEmpty(buydata.fw)
            : null
        var m3 =
          (buydata.fwpeople == 1 || buydata.fwpeople == 3) &&
          !(!_vm.workerid || _vm.workerid == 0)
            ? _vm.isEmpty(buydata.fw)
            : null
        var m4 = buydata.leveldk_money > 0 ? _vm.t("会员") : null
        var m5 = _vm.yyset.iscoupon == 1 ? _vm.t("优惠券") : null
        var m6 =
          _vm.yyset.iscoupon == 1 && buydata.couponCount > 0
            ? _vm.t("color1")
            : null
        var m7 =
          _vm.yyset.iscoupon == 1 && !(buydata.couponCount > 0)
            ? _vm.t("优惠券")
            : null
        var l2 = _vm.__map(buydata.formdata, function (item, idx) {
          var $orig = _vm.__get_orig(item)
          var l1 =
            item.key == "checkbox"
              ? _vm.__map(item.val2, function (item1, idx1) {
                  var $orig = _vm.__get_orig(item1)
                  var m8 =
                    buydata.editorFormdata &&
                    _vm.inArray(item1, buydata.editorFormdata[idx])
                  return {
                    $orig: $orig,
                    m8: m8,
                  }
                })
              : null
          var g0 =
            item.key == "upload_pics" &&
            buydata.editorFormdata &&
            buydata.editorFormdata[idx]
              ? buydata.editorFormdata[idx].join(",")
              : null
          var m9 =
            item.key == "upload_video"
              ? item.val2 && _vm.isNull(buydata.editorFormdata[idx])
              : null
          return {
            $orig: $orig,
            l1: l1,
            g0: g0,
            m9: m9,
          }
        })
        var m10 = !_vm.isEmpty(buydata.formdata) && _vm.draft
        return {
          $orig: $orig,
          l0: l0,
          m2: m2,
          m3: m3,
          m4: m4,
          m5: m5,
          m6: m6,
          m7: m7,
          l2: l2,
          m10: m10,
        }
      })
    : null
  var m11 =
    _vm.isload &&
    _vm.userinfo.canscoredk &&
    _vm.userinfo.score2money > 0 &&
    (_vm.userinfo.scoremaxtype == 0 ||
      (_vm.userinfo.scoremaxtype == 1 && _vm.userinfo.scoredkmaxmoney > 0))
      ? _vm.t("积分")
      : null
  var m12 =
    _vm.isload &&
    _vm.userinfo.canscoredk &&
    _vm.userinfo.score2money > 0 &&
    (_vm.userinfo.scoremaxtype == 0 ||
      (_vm.userinfo.scoremaxtype == 1 && _vm.userinfo.scoredkmaxmoney > 0))
      ? _vm.t("积分")
      : null
  var m13 = _vm.isload && !_vm.issubmit ? _vm.t("color1") : null
  var m14 = _vm.isload && !_vm.issubmit ? _vm.t("color1rgb") : null
  var m15 = _vm.isload && _vm.couponvisible ? _vm.t("优惠券") : null
  var l4 = _vm.timeDialogShow
    ? _vm.__map(_vm.datelist, function (item, index) {
        var $orig = _vm.__get_orig(item)
        var m16 = _vm.t("color1")
        return {
          $orig: $orig,
          m16: m16,
        }
      })
    : null
  var m17 = _vm.timeDialogShow ? _vm.t("color1") : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        l3: l3,
        m11: m11,
        m12: m12,
        m13: m13,
        m14: m14,
        m15: m15,
        l4: l4,
        m17: m17,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 4528:
/*!************************************************************************!*\
  !*** D:/web/李爽/qianai365/yuyue/yuyue/buy.vue?vue&type=script&lang=js& ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=script&lang=js& */ 4529);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 4529:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/yuyue/yuyue/buy.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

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
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      address: [],
      totalprice: '0.00',
      couponvisible: false,
      bid: 0,
      nowbid: 0,
      needaddress: 1,
      linkman: '',
      tel: '',
      userinfo: {},
      latitude: "",
      longitude: "",
      allbuydata: {},
      alltotalprice: "",
      type11visible: false,
      type11key: -1,
      regiondata: '',
      items: [],
      editorFormdata: [],
      sindex: '',
      prodata: '',
      yydate: '',
      yyset: '',
      issubmit: false,
      isdate: false,
      timeDialogShow: false,
      datelist: [],
      daydate: [],
      curTopIndex: 0,
      index: 0,
      day: -1,
      days: '请选择服务时间',
      dates: '',
      num: 0,
      timeindex: -1,
      startTime: 0,
      selectDates: '',
      timelist: [],
      proid: '',
      protype: 0,
      carlocat_name: '',
      carlocat_address: '',
      carlocat_latitude: '',
      carlocat_longitude: '',
      carlocat_stop: '',
      carinfor: '',
      buydialogShow: false,
      btntype: 1,
      buydata: {},
      ggname: '',
      danwei: '次',
      yytime: '',
      workerid: 0,
      //此参数用来判断是否从详情选择完服务人员进入
      yydates: '',
      //多时间段数组
      yydates_num: 0,
      fwbusiness: '',
      //到商家户
      fwbid: 0,
      tmplids: '',
      scoredk_money: 0,
      usescore: 0,
      draft: 0 //表单保存到草稿
    };
  },

  onLoad: function onLoad(opt) {
    this.opt = app.getopts(opt);
    if (this.opt.prodata) {
      var prodata = decodeURIComponent(this.opt.prodata);
    } else {
      var prodata = '';
    }
    if (this.opt.yydate) {
      var yydate = decodeURIComponent(this.opt.yydate);
    } else {
      var yydate = '';
    }
    if (this.opt.yydates) {
      var yydates = decodeURIComponent(decodeURIComponent(this.opt.yydates));
    } else {
      var yydates = '';
    }
    var yydate_cache = app.getCache('yydate');
    if (yydate_cache) {
      yydate = yydate_cache;
    }
    this.prodata = prodata;
    this.yydate = yydate;
    this.sindex = opt.sindex;
    this.linkman = opt.linkman;
    this.tel = opt.tel;
    var workerid = opt.workerid || 0;
    if (workerid) {
      this.workerid = workerid;
      this.opt.worker_id = workerid;
    }
    if (yydates && yydates.length > 0) {
      this.yydates = JSON.parse(yydates);
      this.yydates_num = this.yydates.length;
    }
    this.getdata();
  },
  onShow: function onShow() {
    var that = this;
    var pages = getCurrentPages(); //获取加载的页面
    var currentPage = pages[pages.length - 1]; //获取当前页面的对象
    if (currentPage && currentPage.$vm.fwbid) {
      that.fwbusiness = {
        'id': currentPage.$vm.fwbid,
        'name': currentPage.$vm.fwbname
      };
      that.fwbid = currentPage.$vm.fwbid;
    }
  },
  onPullDownRefresh: function onPullDownRefresh() {
    this.getdata();
  },
  methods: {
    getdata: function getdata() {
      var that = this;
      that.loading = true;
      app.post('ApiYuyue/buy', {
        prodata: that.opt.prodata,
        worker_id: that.opt.worker_id,
        yydate: that.yydate,
        yydates: that.yydates
      }, function (res) {
        if (res.status == 1) {
          that.address = res.address;
          if (!that.linkman) {
            that.linkman = res.linkman;
          }
          if (!that.tel) {
            that.tel = res.tel;
          }
          that.userinfo = res.userinfo;
          that.yyset = res.yyset;
          that.allbuydata = res.allbuydata;
          that.fwtypelist = res.fwtypelist;
          if (!that.sindex) {
            that.sindex = that.fwtypelist[0].key;
          }
          if (res.protype) {
            that.protype = res.protype;
          }
          if (res.carinfor) {
            that.carinfor = res.carinfor;
          }
          that.isdate = res.isdate;
          that.datelist = res.datelist;
          //洗车的 直接取出规格信息
          if (res.protype == 1) {
            var buydata = that.allbuydata[0];
            var prodata = buydata.prodata[0];
            var guige = prodata.guige;
            var product = prodata.product;
            that.num = prodata.num;
            that.ggid = guige.id;
            that.proid = product.id;
            that.ggname = guige.name;
            that.danwei = product.danwei;
            that.opt.prodata = that.proid + ',' + that.ggid + ',' + that.num;
            if (!that.yydate) {
              that.nowdate = that.datelist[0].year + that.datelist[0].date;
              app.get('ApiYuyue/isgetTime', {
                date: that.nowdate,
                proid: that.proid
              }, function (res) {
                that.timelist = res.data;
                that.selectTime();
              });
            }
          }
          if (res.tmplids) {
            that.tmplids = res.tmplids;
          }
          if (res.userinfo.canscoredk) {
            that.scoredk_money = res.userinfo.scoredk_money;
          }
          if (res.fw) {
            that.worker_id = res.fw.id;
          }
          if (res.allbuydata && res.allbuydata.length > 0) {
            var firstItem = res.allbuydata.find(function (item) {
              return item.editorFormdata;
            });
            if (firstItem) {
              that.editorFormdata = firstItem.editorFormdata;
            }
          }
          if (res.draft) {
            that.draft = res.draft;
          }
          that.calculatePrice();
          that.loading = false;
          that.loaded();
        } else {
          if (res.msg) {
            app.alert(res.msg, function () {
              if (res.url) {
                app.goto(res.url);
              } else {
                app.goback();
              }
            });
          } else if (res.url) {
            app.goto(res.url);
          } else {
            app.alert('您没有权限购买该商品');
          }
        }
      });
    },
    selectTime: function selectTime() {
      var that = this;
      for (var k = 0; k < that.datelist.length; k++) {
        that.curTopIndex = k;
        that.nowdate = that.datelist[k].year + that.datelist[k].date;
        var timelist = Object.values(that.timelist);
        var keylist = Object.keys(that.timelist);
        var selectedtime = '';
        for (var i = 0; i < timelist.length; i++) {
          if (k == 0 && timelist[i] && timelist[i].status == 1 && selectedtime == '') {
            selectedtime = timelist[i].time;
            that.yydate = that.nowdate + ' ' + selectedtime;
            that.timeindex = i;
            return;
          }
          if (k > 0 && selectedtime == '') {
            selectedtime = timelist[0].time;
            that.yydate = that.nowdate + ' ' + selectedtime;
            that.timeindex = i;
            return;
          }
        }
      }
    },
    buydialogChange: function buydialogChange(e) {
      var prodata = this.prodata.split(',');
      this.proid = prodata[0];
      if (!this.buydialogShow) {
        this.btntype = e.currentTarget.dataset.btntype;
      }
      this.buydialogShow = !this.buydialogShow;
    },
    currgg: function currgg(e) {
      console.log(e);
      var that = this;
      that.ggname = e.ggname;
      that.ggid = e.ggid;
      that.proid = e.proid;
      that.num = e.num;
      that.opt.prodata = that.proid + ',' + that.ggid + ',' + that.num;
      that.getdata();
    },
    chooseCoupon: function chooseCoupon(e) {
      var allbuydata = this.allbuydata;
      var bid = e.bid;
      var couponrid = e.rid;
      var couponkey = e.key;
      if (couponrid == allbuydata[bid].couponrid) {
        allbuydata[bid].couponkey = 0;
        allbuydata[bid].couponrid = 0;
        allbuydata[bid].coupontype = 1;
        allbuydata[bid].coupon_money = 0;
        this.allbuydata = allbuydata;
        this.couponvisible = false;
      } else {
        var couponList = allbuydata[bid].couponList;
        var coupon_money = couponList[couponkey]['money'];
        var coupontype = couponList[couponkey]['type'];
        if (coupontype == 10) {
          coupon_money = allbuydata[bid].sell_price * (100 - couponList[couponkey]['discount']) * 0.01;
        }
        allbuydata[bid].couponkey = couponkey;
        allbuydata[bid].couponrid = couponrid;
        allbuydata[bid].coupontype = coupontype;
        allbuydata[bid].coupon_money = coupon_money;
        this.allbuydata = allbuydata;
        this.couponvisible = false;
      }
      this.calculatePrice();
    },
    showCouponList: function showCouponList(e) {
      this.couponvisible = true;
      this.bid = e.currentTarget.dataset.bid;
    },
    handleClickMask: function handleClickMask() {
      this.couponvisible = false;
    },
    //计算价格
    calculatePrice: function calculatePrice() {
      var that = this;
      var address = that.address;
      var allbuydata = that.allbuydata;
      var alltotalprice = 0;
      var needaddress = 0;
      for (var k in allbuydata) {
        var product_price = parseFloat(allbuydata[k].sell_price);
        var coupon_money = parseFloat(allbuydata[k].coupon_money); //-优惠券抵扣 
        if (allbuydata[k].coupontype == 3) coupon_money = product_price;
        var totalprice = product_price - coupon_money;
        if (totalprice < 0) totalprice = 0; //优惠券不抵扣运费					
        alltotalprice += totalprice;
      }
      if (that.userinfo.canscoredk && that.usescore) {
        var oldalltotalprice = alltotalprice;
        var scoredk_money = parseFloat(that.userinfo.scoredk_money); //-积分抵扣
        var scoredkmaxpercent = parseFloat(that.userinfo.scoredkmaxpercent); //最大抵扣比例
        var scoremaxtype = parseInt(that.userinfo.scoremaxtype); //0按系统，1独立设置
        var scoredkmaxmoney = parseFloat(that.userinfo.scoredkmaxmoney);
        if (scoremaxtype == 0 && scoredk_money > 0 && scoredkmaxpercent > 0 && scoredkmaxpercent < 100 && scoredk_money > oldalltotalprice * scoredkmaxpercent * 0.01) {
          scoredk_money = oldalltotalprice * scoredkmaxpercent * 0.01;
          alltotalprice = oldalltotalprice - scoredk_money;
        } else if (scoremaxtype == 1 && scoredk_money > scoredkmaxmoney) {
          scoredk_money = scoredkmaxmoney;
          alltotalprice = oldalltotalprice - scoredk_money;
        }
      } else {
        var scoredk_money = 0;
      }
      that.needaddress = needaddress;
      var oldalltotalprice = alltotalprice;
      if (alltotalprice < 0) alltotalprice = 0;
      alltotalprice = alltotalprice.toFixed(2);
      that.alltotalprice = alltotalprice;
      that.allbuydata = allbuydata;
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
      var addressid = this.address ? this.address.id : 0;
      var linkman = this.linkman ? this.linkman : '';
      var tel = this.tel ? this.tel : '';
      var worker_id = that.worker_id;
      var frompage = that.opt.frompage ? that.opt.frompage : '';
      var allbuydata = that.allbuydata;
      if (that.sindex == 0) {
        app.error('请选择服务方式');
        return;
      }
      if (!that.protype) {
        if (that.sindex == 2 && addressid == undefined) {
          app.error('请选择地址');
          return;
        }
        if (that.sindex == 1 && (!linkman || !tel)) {
          app.error('请填写联系人及联系电话');
          return;
        }
      }
      // if (worker_id == 0) {
      // 	app.error('请选择服务人员');
      // 	return;
      // }
      var buydata = [];
      for (var i in allbuydata) {
        var formdata_fields = allbuydata[i].formdata;
        var formdata = e.detail.value;
        var newformdata = {};
        for (var j = 0; j < formdata_fields.length; j++) {
          var thisfield = 'form' + allbuydata[i].bid + '_' + j;
          console.log(allbuydata[i]);
          if (formdata_fields[j].val3 == 1 && (formdata[thisfield] === '' || formdata[thisfield] === undefined || formdata[thisfield].length == 0)) {
            app.alert(formdata_fields[j].val1 + ' 必填');
            return;
          }
          if (formdata_fields[j].val3 == 1 && (formdata_fields[j].key == 'time' || formdata_fields[j].key == 'date') && (formdata[thisfield] === '' || formdata[thisfield] === undefined || formdata[thisfield] === '0' || formdata[thisfield].length == 0)) {
            app.alert(formdata_fields[j].val1 + ' 必填');
            return;
          }
          if (formdata_fields[j].key == 'selector') {
            formdata[thisfield] = formdata_fields[j].val2[formdata[thisfield]];
          }
          newformdata['form' + j] = formdata[thisfield];
        }
        //如果是洗车 重置 buydata
        var prodata = allbuydata[i].prodatastr;
        if (that.protype) {
          var prodata = that.proid + ',' + that.ggid + ',' + that.num;
        }
        buydata.push({
          bid: allbuydata[i].bid,
          prodata: allbuydata[i].prodatastr,
          couponrid: allbuydata[i].couponrid,
          formdata: newformdata
        });
      }
      var remark = this.remark;
      var yydate = that.yydate;
      var cardata = '';
      if (that.protype == 1) {
        if (!that.ggid) {
          app.error('请选择服务规格');
          return;
        }
        if (!that.yydate) {
          app.error('请选择预约时间');
          return;
        }
        if (that.sindex == 2) {
          if (!that.carlocat_latitude || !that.carlocat_longitude) {
            app.error('请选择车辆位置');
            return;
          }
          if (!that.carlocat_stop) {
            app.error('请填写停靠位置');
            return;
          }
        }
        if (!that.carinfor || !that.carinfor.id) {
          app.error('请选择车辆信息');
          return;
        }
        cardata = {
          carid: that.carinfor.id,
          carlocat_name: that.carlocat_name,
          carlocat_address: that.carlocat_address,
          carlocat_latitude: that.carlocat_latitude,
          carlocat_longitude: that.carlocat_longitude,
          carlocat_stop: that.carlocat_stop
        };
      }
      app.showLoading('提交中');
      app.post('ApiYuyue/createOrder', {
        frompage: frompage,
        buydata: buydata,
        addressid: addressid,
        linkman: linkman,
        tel: tel,
        remark: remark,
        yydate: that.yydate,
        worker_id: worker_id,
        fwtype: that.sindex,
        cardata: cardata,
        yydates: that.yydates,
        fwbid: that.fwbid,
        usescore: that.usescore
      }, function (res) {
        app.showLoading(false);

        //app.error('订单编号：' +res.payorderid);
        if (res.status == 1 && res.payorderid) {
          that.issubmit = true;
          app.goto('/pagesExt/pay/pay?id=' + res.payorderid, 'redirectTo');
        } else if (res.status == 1 && !res.payorderid) {
          //预约成功提示
          if (that.yyset.yuyue_success) {
            that.subscribeMessage(function () {
              app.alert(that.yyset.yuyue_success, function () {
                app.goto('/yuyue/yuyue/orderlist', 'redirect');
              });
            });
          } else {
            that.subscribeMessage(function () {
              app.goto('/yuyue/yuyue/orderlist', 'redirect');
            });
          }
        } else if (res.status == 0) {
          //that.showsuccess(res.data.msg);
          if (res.msg) {
            app.alert(res.msg, function () {
              if (res.url) {
                app.goto(res.url);
              } else {
                // app.goback();
              }
            });
          } else if (res.url) {
            app.goto(res.url);
          } else {
            app.alert('您没有权限购买该商品');
          }
          return;
        }
      });
    },
    editorChooseImage: function editorChooseImage(e) {
      var that = this;
      var bid = e.currentTarget.dataset.bid;
      var idx = e.currentTarget.dataset.idx;
      var type = e.currentTarget.dataset.type;
      var editorFormdata = that.allbuydata[bid].editorFormdata;
      if (!editorFormdata) editorFormdata = [];
      app.chooseImage(function (data) {
        if (type == 'pics') {
          var pics = editorFormdata[idx];
          if (!pics) {
            pics = [];
          }
          for (var i = 0; i < data.length; i++) {
            pics.push(data[i]);
          }
          editorFormdata[idx] = pics;
        } else {
          editorFormdata[idx] = data[0];
        }
        that.editorFormdata = editorFormdata;
        that.allbuydata[bid].editorFormdata = editorFormdata;
        that.test = Math.random();
      });
    },
    removeimg: function removeimg(e) {
      var that = this;
      var bid = e.currentTarget.dataset.bid;
      var idx = e.currentTarget.dataset.idx;
      var type = e.currentTarget.dataset.type;
      var index = e.currentTarget.dataset.index;
      if (type == 'pics') {
        var pics = that.editorFormdata[idx];
        pics.splice(index, 1);
        that.editorFormdata[idx] = pics;
      } else {
        var pics = '';
        that.editorFormdata[idx] = pics;
      }
      that.$set(that.allbuydata[bid].editorFormdata, idx, pics);
    },
    editorBindPickerChange: function editorBindPickerChange(e) {
      var that = this;
      var bid = e.currentTarget.dataset.bid;
      var idx = e.currentTarget.dataset.idx;
      var val = e.detail.value;
      var editorFormdata = that.allbuydata[bid].editorFormdata;
      if (!editorFormdata) editorFormdata = [];
      editorFormdata[idx] = val;
      // console.log(editorFormdata)
      that.allbuydata[bid].editorFormdata = editorFormdata;
      that.test = Math.random();
    },
    //选择服务方式
    selectFwtype: function selectFwtype(e) {
      var that = this;
      var index = e.currentTarget.dataset.index;
      that.sindex = index;
    },
    inputLinkman: function inputLinkman(e) {
      this.linkman = e.detail.value;
    },
    inputTel: function inputTel(e) {
      this.tel = e.detail.value;
    },
    //选择时间
    chooseTime: function chooseTime(e) {
      var that = this;
      var prodata = that.prodata.split(',');
      that.proid = prodata[0];
      that.timeDialogShow = true;
      that.timeIndex = -1;
      var curTopIndex = that.datelist[0];
      that.nowdate = that.datelist[that.curTopIndex].year + that.datelist[that.curTopIndex].date;
      that.loading = true;
      app.get('ApiYuyue/isgetTime', {
        date: that.nowdate,
        proid: that.proid
      }, function (res) {
        that.loading = false;
        that.timelist = res.data;
      });
    },
    switchTopTab: function switchTopTab(e) {
      var that = this;
      var id = e.currentTarget.dataset.id;
      var index = parseInt(e.currentTarget.dataset.index);
      this.curTopIndex = index;
      that.days = that.datelist[index].year + that.datelist[index].date;
      that.nowdate = that.datelist[index].nowdate;
      // if(!that.dates ){ that.dates = that.daydate[0] }
      this.curIndex = -1;
      this.curIndex2 = -1;
      //检测预约时间是否可预约
      that.loading = true;
      app.get('ApiYuyue/isgetTime', {
        date: that.days,
        proid: that.proid
      }, function (res) {
        that.loading = false;
        that.timelist = res.data;
      });
    },
    switchDateTab: function switchDateTab(e) {
      var that = this;
      var index2 = parseInt(e.currentTarget.dataset.index2);
      var timeint = e.currentTarget.dataset.time;
      var status = e.currentTarget.dataset.status;
      if (status == 0) {
        app.error('此时间不可选择');
        return;
      }
      that.timeint = timeint;
      that.timeindex = index2;
      //console.log(that.timelist);
      that.starttime1 = that.timelist[index2].time;
      if (!that.days || that.days == '请选择服务时间') {
        that.days = that.datelist[0].year + that.datelist[0].date;
      }
      that.selectDates = that.starttime1;
    },
    selectDate: function selectDate(e) {
      var that = this;
      if (that.timeindex >= 0 && that.timelist[that.timeindex].status == 0) {
        that.starttime1 = '';
      }
      if (!that.starttime1) {
        app.error('请选择预约时间');
        return;
      }
      var yydate = that.days + ' ' + that.selectDates;
      that.yydate = yydate;
      this.timeDialogShow = false;
    },
    hidetimeDialog: function hidetimeDialog() {
      this.timeDialogShow = false;
    },
    gotopeople: function gotopeople(e) {
      var that = this;
      if (!that.yydate) {
        app.error('请先选择预约时间');
        return;
      }
      app.goto('selectpeople?prodata=' + that.prodata + '&sindex=' + that.sindex + '&linkman=' + that.linkman + '&tel=' + that.tel);
    },
    locationSelect: function locationSelect(e) {
      var that = this;
      uni.chooseLocation({
        success: function success(res) {
          that.carlocat_name = res.name;
          that.carlocat_address = res.address;
          that.carlocat_latitude = res.latitude;
          that.carlocat_longitude = res.longitude;
        }
      });
    },
    inputCarlocatStop: function inputCarlocatStop(e) {
      this.carlocat_stop = e.detail.value;
    },
    timestampToTime: function timestampToTime(timestamp) {
      console.log(timestamp);
      var date = new Date(parseInt(timestamp));
      var Y = date.getFullYear() + "年";
      var M = (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) + "月";
      var D = (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " ";
      var h = (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":";
      var m = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      //var s = date.getSeconds();
      var date = Y + M + D + h + m;
      this.yydate = date;
    },
    inputChange: function inputChange(e) {
      var that = this;
      var idx = e.currentTarget.dataset.idx;
      var bid = e.currentTarget.dataset.bid;
      this.allbuydata[bid].editorFormdata[idx] = e.detail.value;
    },
    checkboxChange: function checkboxChange(e) {
      var idx = e.currentTarget.dataset.idx;
      var bid = e.currentTarget.dataset.bid;
      var formtype = e.currentTarget.dataset.formtype;
      var value = e.detail.value;
      if (!value) value = 0;
      this.allbuydata[bid].editorFormdata[idx] = value;
    },
    //上传视频
    upVideo: function upVideo(e) {
      var that = this;
      var idx = e.currentTarget.dataset.idx;
      var bid = e.currentTarget.dataset.bid;
      var editorFormdata = that.editorFormdata;
      if (!editorFormdata) editorFormdata = [];
      var up_url = app.globalData.baseurl + 'ApiImageupload/uploadImg/aid/' + app.globalData.aid + '/platform/' + app.globalData.platform + '/session_id/' + app.globalData.session_id;
      uni.chooseVideo({
        sourceType: ['camera', 'album'],
        success: function success(res) {
          var path = res.tempFilePath;
          if (res.size > 0) {
            var maxsize = that.allbuydata[bid]['formdata'][idx].val4;
            if (maxsize) {
              maxsize = parseFloat(maxsize);
              if (maxsize > 0 && maxsize * 1024 * 1024 < res.size) {
                app.alert('视频文件过大');
                return;
              }
            }
          }
          app.showLoading('上传中');
          uni.uploadFile({
            url: up_url,
            filePath: path,
            name: 'file',
            success: function success(res) {
              app.showLoading(false);
              var data = JSON.parse(res.data);
              if (data.status == 1) {
                editorFormdata[idx] = data.url;
                that.editorFormdata = editorFormdata;
                // that.allbuydata[bid].editorFormdata = editorFormdata;
                that.$set(that.allbuydata[bid].editorFormdata, idx, data.url);
              } else {
                app.alert(data.msg);
              }
            },
            fail: function fail(res) {
              app.showLoading(false);
              app.alert(res.errMsg);
            }
          });
        }
      });
    },
    //保存草稿
    saveDraft: function saveDraft(e) {
      var that = this;
      var bid = e.currentTarget.dataset.bid;
      var buydata = that.allbuydata[bid];
      console.log(buydata.editorFormdata);
      app.confirm('确定要保存吗?', function () {
        app.showLoading('提交中');
        app.post('ApiYuyue/saveFromDraft', {
          bid: bid,
          prodata: that.opt.prodata,
          formdata: buydata.editorFormdata
        }, function (res) {
          app.showLoading(false);
          if (res.status == 1) {
            return app.success(res.msg);
          }
          return app.error(res.msg);
        });
      });
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 4530:
/*!********************************************************************************!*\
  !*** D:/web/李爽/qianai365/yuyue/yuyue/buy.vue?vue&type=style&index=0&lang=css& ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buy.vue?vue&type=style&index=0&lang=css& */ 4531);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buy_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 4531:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/yuyue/yuyue/buy.vue?vue&type=style&index=0&lang=css& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[4524,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/yuyue/yuyue/buy.js.map