(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["components/buydialog/buydialog"],{

/***/ 4863:
/*!**************************************************************!*\
  !*** D:/web/李爽/qianai365/components/buydialog/buydialog.vue ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./buydialog.vue?vue&type=template&id=578c2f3c& */ 4864);
/* harmony import */ var _buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./buydialog.vue?vue&type=script&lang=js& */ 4866);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);

var renderjs




/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["render"],
  _buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "components/buydialog/buydialog.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 4864:
/*!*********************************************************************************************!*\
  !*** D:/web/李爽/qianai365/components/buydialog/buydialog.vue?vue&type=template&id=578c2f3c& ***!
  \*********************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buydialog.vue?vue&type=template&id=578c2f3c& */ 4865);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_template_id_578c2f3c___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 4865:
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/components/buydialog/buydialog.vue?vue&type=template&id=578c2f3c& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    loading: function () {
      return __webpack_require__.e(/*! import() | components/loading/loading */ "components/loading/loading").then(__webpack_require__.bind(null, /*! @/components/loading/loading.vue */ 4792))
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
    _vm.isload &&
    (_vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway")
      ? _vm.t("color1")
      : null
  var m1 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? _vm.t("color1")
      : null
  var m2 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? !_vm.isNull(_vm.nowguige.service_fee) &&
        _vm.show_service_fee &&
        _vm.nowguige.service_fee > 0
      : null
  var m3 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0) &&
    m2
      ? _vm.t("服务费")
      : null
  var m4 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? !_vm.isNull(_vm.nowguige.freezemoney_price) &&
        _vm.nowguige.freezemoney_price > 0
      : null
  var m5 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0) &&
    m4
      ? _vm.t("冻结资金")
      : null
  var m6 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? _vm.product.product_type == 2 && Number(_vm.nowguige.unit_price) > 0
      : null
  var m7 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? Number(_vm.nowguige.market_price)
      : null
  var m8 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    ((_vm.shopset &&
      (_vm.shopset.price_show_type == "0" || !_vm.shopset.price_show_type)) ||
      !_vm.shopset) &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? Number(_vm.nowguige.sell_price)
      : null
  var m9 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "0" &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? _vm.t("color1")
      : null
  var m10 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "0" &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? Number(_vm.nowguige.market_price)
      : null
  var m11 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "0" &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? Number(_vm.nowguige.sell_price)
      : null
  var m12 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "0" &&
    _vm.shopset.price_show_type == "2" &&
    _vm.product.lvprice == 1
      ? _vm.t("color1")
      : null
  var m13 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "0" &&
    _vm.shopset.price_show_type == "2" &&
    _vm.product.lvprice == 1
      ? _vm.t("color1")
      : null
  var m14 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "0" &&
    _vm.shopset.price_show_type == "2" &&
    _vm.product.lvprice == 1
      ? _vm.t("color1")
      : null
  var m15 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "1"
      ? _vm.t("color1")
      : null
  var m16 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "1"
      ? _vm.t("color1")
      : null
  var m17 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "1"
      ? _vm.t("color1")
      : null
  var m18 =
    _vm.isload &&
    !(
      _vm.controller == "ApiRestaurantShop" ||
      _vm.controller == "ApiRestaurantTakeaway"
    ) &&
    _vm.shopset &&
    (_vm.shopset.price_show_type == "1" ||
      _vm.shopset.price_show_type == "2") &&
    _vm.product.is_vip == "1" &&
    (_vm.product.price_type != 1 || _vm.nowguige.sell_price > 0)
      ? _vm.t("color1")
      : null
  var m19 = _vm.isload && _vm.nowguige.balance_price ? _vm.t("color1") : null
  var g0 = _vm.isload ? _vm.jlselectdata.length : null
  var l0 =
    _vm.isload && g0 > 0
      ? _vm.__map(_vm.jlselectdata, function (jitem, jindex) {
          var $orig = _vm.__get_orig(jitem)
          var m20 = jitem.num > 0 ? _vm.t("color1") : null
          var m21 = jitem.num > 0 ? _vm.t("color1") : null
          var m22 = _vm.t("color1")
          var m23 = _vm.t("color1")
          var m24 = _vm.t("color1")
          var m25 = jitem.num > 0 ? _vm.t("color1") : null
          return {
            $orig: $orig,
            m20: m20,
            m21: m21,
            m22: m22,
            m23: m23,
            m24: m24,
            m25: m25,
          }
        })
      : null
  var l2 = _vm.isload
    ? _vm.__map(_vm.guigedata, function (item, index) {
        var $orig = _vm.__get_orig(item)
        var l1 = _vm.__map(item.items, function (item2, index2) {
          var $orig = _vm.__get_orig(item2)
          var m26 = _vm.ggselected[item.k] == item2.k ? _vm.t("color1") : null
          var m27 =
            _vm.ggselected[item.k] == item2.k ? _vm.t("color1rgb") : null
          return {
            $orig: $orig,
            m26: m26,
            m27: m27,
          }
        })
        return {
          $orig: $orig,
          l1: l1,
        }
      })
    : null
  var g1 = _vm.isload
    ? _vm.jialiaodata.length > 0 &&
      (_vm.controller == "ApiRestaurantShop" ||
        _vm.controller == "ApiRestaurantTakeaway")
    : null
  var l3 =
    _vm.isload && g1
      ? _vm.__map(_vm.jialiaodata, function (jlitem, jlindex) {
          var $orig = _vm.__get_orig(jlitem)
          var m28 = jlitem.active ? _vm.t("color1") : null
          var m29 = jlitem.active ? _vm.t("color1rgb") : null
          return {
            $orig: $orig,
            m28: m28,
            m29: m29,
          }
        })
      : null
  var m30 = _vm.isload && _vm.product.price_type == 1 ? _vm.t("color2") : null
  var m31 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    _vm.shopset &&
    _vm.shopset.showcommission == 1 &&
    _vm.nowguige.commission > 0
      ? _vm.t("color1")
      : null
  var m32 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    _vm.shopset &&
    _vm.shopset.showcommission == 1 &&
    _vm.nowguige.commission > 0
      ? _vm.t("佣金")
      : null
  var m33 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    _vm.showglass &&
    _vm.product.glass_type &&
    _vm.product.glass_type == 1
      ? _vm.t("color1rgb")
      : null
  var m34 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    _vm.showglass &&
    _vm.product.glass_type &&
    _vm.product.glass_type == 2
      ? _vm.t("color1rgb")
      : null
  var m35 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    !(
      (_vm.nowguige.stock <= 0 && !_vm.product.yuding_stock) ||
      (_vm.product.yuding_stock &&
        _vm.nowguige.stock <= 0 &&
        _vm.product.yuding_stock <= 0)
    ) &&
    _vm.btntype == 0 &&
    _vm.canaddcart
      ? _vm.t("color2")
      : null
  var m36 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    !(
      (_vm.nowguige.stock <= 0 && !_vm.product.yuding_stock) ||
      (_vm.product.yuding_stock &&
        _vm.nowguige.stock <= 0 &&
        _vm.product.yuding_stock <= 0)
    ) &&
    _vm.btntype == 0
      ? _vm.t("color1")
      : null
  var m37 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    !(
      (_vm.nowguige.stock <= 0 && !_vm.product.yuding_stock) ||
      (_vm.product.yuding_stock &&
        _vm.nowguige.stock <= 0 &&
        _vm.product.yuding_stock <= 0)
    ) &&
    _vm.btntype == 1
      ? _vm.t("color2")
      : null
  var m38 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    !(
      (_vm.nowguige.stock <= 0 && !_vm.product.yuding_stock) ||
      (_vm.product.yuding_stock &&
        _vm.nowguige.stock <= 0 &&
        _vm.product.yuding_stock <= 0)
    ) &&
    _vm.btntype == 2
      ? _vm.t("color1")
      : null
  var m39 =
    _vm.isload &&
    !(_vm.product.price_type == 1) &&
    !(
      (_vm.nowguige.stock <= 0 && !_vm.product.yuding_stock) ||
      (_vm.product.yuding_stock &&
        _vm.nowguige.stock <= 0 &&
        _vm.product.yuding_stock <= 0)
    ) &&
    _vm.btntype == 3
      ? _vm.t("color1")
      : null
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
        m13: m13,
        m14: m14,
        m15: m15,
        m16: m16,
        m17: m17,
        m18: m18,
        m19: m19,
        g0: g0,
        l0: l0,
        l2: l2,
        g1: g1,
        l3: l3,
        m30: m30,
        m31: m31,
        m32: m32,
        m33: m33,
        m34: m34,
        m35: m35,
        m36: m36,
        m37: m37,
        m38: m38,
        m39: m39,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 4866:
/*!***************************************************************************************!*\
  !*** D:/web/李爽/qianai365/components/buydialog/buydialog.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./buydialog.vue?vue&type=script&lang=js& */ 4867);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_buydialog_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 4867:
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/components/buydialog/buydialog.vue?vue&type=script&lang=js& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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

var app = getApp();
var _default = {
  data: function data() {
    return {
      ks: '',
      product: {},
      guigelist: {},
      guigedata: {},
      ggselected: {},
      nowguige: {},
      jialiaodata: [],
      jlprice: 0,
      jltitle: '',
      gwcnum: 1,
      isload: false,
      loading: false,
      canaddcart: true,
      shopset: {},
      glassrecord: {},
      showglass: false,
      totalprice: 0,
      jlselected: [],
      hasglassrecord: 0,
      grid: 0,
      show_service_fee: false,
      this_service_fee: 0,
      jlselectdata: [],
      //加料
      pre_url: app.globalData.pre_url,
      glasscustom: {},
      hasglasscustom: 0
    };
  },
  props: {
    btntype: {
      default: 0
    },
    menuindex: {
      default: -1
    },
    controller: {
      default: 'ApiShop'
    },
    needaddcart: {
      default: true
    },
    showbuynum: {
      default: true
    },
    proid: {},
    param: {},
    dkmid: 0,
    //代客下单用户id
    poshopid: {
      default: 0
    } //排队系统里的店铺ID参数，用于页面进入来源区别
  },

  mounted: function mounted() {
    var that = this;
    uni.$on('getglassrecord', function (data) {
      that.getglassrecord();
    });
    that.getdata();
  },
  beforeDestroy: function beforeDestroy() {
    uni.$off('getglassrecord');
  },
  methods: {
    getdata: function getdata() {
      var that = this;
      if (this.controller == 'ApiShop' && app.globalData.isdouyin == 1) {
        app.showLoading('加载中');
        app.post('ApiShop/getDouyinProductId', {
          proid: that.proid
        }, function (res) {
          app.showLoading(false);
          if (res.status == 1) {
            tt.openEcGood({
              promotionId: res.douyin_product_id
            });
          } else {
            app.alert(res.msg);
          }
        });
        return;
      }
      that.loading = true;
      app.post(this.controller + '/getproductdetail', {
        id: that.proid
      }, function (res) {
        that.loading = false;
        if (res.status != 1) {
          app.alert(res.msg);
          return;
        }
        that.product = res.product;
        that.shopset = res.shopset;
        if (!that.product.limit_start) {
          that.product.limit_start = 1;
        }
        that.guigelist = res.guigelist;
        that.guigedata = res.guigedata;
        var guigedata = res.guigedata;
        var ggselected = [];
        for (var i = 0; i < guigedata.length; i++) {
          ggselected.push(0);
        }
        that.ks = ggselected.join(',');
        that.nowguige = that.guigelist[that.ks];
        that.ggselected = ggselected;
        if (that.nowguige.limit_start > 0) that.gwcnum = that.nowguige.limit_start;else that.gwcnum = that.product.limit_start;
        that.isload = true;
        if (that.product.freighttype == 3 || that.product.freighttype == 4) {
          //虚拟商品不能加入购物车
          that.canaddcart = false;
        }
        //是否是眼睛产品
        if (that.product.product_type == 1) {
          that.showglass = true;
          if (that.product.glass_type && that.product.glass_type == 2) {
            that.getglasscustom();
          } else {
            that.getglassrecord();
          }
        }
        if (that.controller == 'ApiRestaurantShop' || that.controller == 'ApiRestaurantTakeaway') {
          that.jialiaodata = res.jialiaodata;
          that.totalprice = that.nowguige.sell_price;
        }
        if (that.product.service_fee_switch == 1) {
          that.show_service_fee = true;
        }
        //新加料
        var jldata = res.jldata;
        var jlselectdata = [];
        if (jldata.length > 0) {
          for (var i = 0; i < jldata.length; i++) {
            var sdata = {
              id: jldata[i].id,
              title: jldata[i].title,
              limit_num: jldata[i].limit_num,
              num: 0,
              price: jldata[i].price
            };
            jlselectdata.push(sdata);
          }
        }
        that.jlselectdata = jlselectdata;
        //新加料结束
      });
    },

    buydialogChange: function buydialogChange() {
      this.$emit('buydialogChange');
    },
    getglassrecord: function getglassrecord(e) {
      var that = this;
      var grid = app.getCache('_glass_record_id');
      if (that.showglass === true && (!that.glassrecord || that.glassrecord && that.glassrecord.id != grid)) {
        app.post('ApiGlass/myrecord', {
          pagenum: 1,
          listrow: 1,
          id: grid
        }, function (resG) {
          var datalist = resG.data;
          if (datalist.length > 0) {
            that.hasglassrecord = 1;
            if (grid > 0) {
              that.grid = grid;
              for (var i in datalist) {
                if (datalist[i].id == grid) {
                  that.glassrecord = datalist[i];
                }
              }
            }
          }
        });
      }
    },
    getglasscustom: function getglasscustom(e) {
      var that = this;
      var gcid = app.getCache('_glass_custom_id');
      if (that.showglass === true && (!that.glasscustom || that.glasscustom && that.glasscustom.id != gcid)) {
        app.post('ApiGlassCustom/myCustom', {
          pagenum: 1,
          listrow: 1,
          id: gcid
        }, function (resG) {
          var datalist = resG.data;
          if (datalist.length > 0) {
            that.hasglasscustom = 1;
            var num = 0;
            if (gcid > 0) {
              that.gcid = gcid;
              for (var i in datalist) {
                if (datalist[i].id == gcid) {
                  that.glasscustom = datalist[i];
                  num = datalist[i].qty_left + datalist[i].qty_right;
                }
              }
              that.gwcnum = num; //改变数量
            }
          }
        });
      }
    },

    showLinkChange: function showLinkChange() {
      this.$emit('showLinkChange');
    },
    //选择规格
    ggchange: function ggchange(e) {
      var idx = e.currentTarget.dataset.idx;
      var itemk = e.currentTarget.dataset.itemk;
      var ggselected = this.ggselected;
      ggselected[itemk] = idx;
      var ks = ggselected.join(',');
      this.ggselected = ggselected;
      this.ks = ks;
      this.nowguige = this.guigelist[this.ks];
      if (this.nowguige.limit_start > 0) {
        if (this.gwcnum < this.nowguige.limit_start) {
          this.gwcnum = this.nowguige.limit_start;
        }
      }
      this.totalprice = parseFloat(parseFloat(this.nowguige.sell_price) + this.jlprice).toFixed(2);
      ;
      if (this.show_service_fee) {
        this.this_service_fee = this.nowguige.service_fee;
      }
    },
    jlchange: function jlchange(index) {
      this.jialiaodata[index].active = this.jialiaodata[index].active == true ? false : true;
      var jlprice = 0;
      var title = '';
      var jlselect = [];
      for (var i = 0; i < this.jialiaodata.length; i++) {
        if (this.jialiaodata[i].active) {
          jlprice = jlprice + parseFloat(this.jialiaodata[i].price);
          title += ',' + this.jialiaodata[i].jltitle;
          jlselect.push(this.jialiaodata[i]);
        }
      }
      this.jltitle = title;
      this.jlprice = jlprice;
      this.totalprice = parseFloat(parseFloat(this.nowguige.sell_price) + jlprice).toFixed(2);
      this.jlselected = jlselect;
      this.jialiaodata = this.jialiaodata;
    },
    //提交并支付
    topay: function topay(e) {
      var that = this;
      var ks = that.ks;
      var proid = that.product.id;
      var ggid = that.guigelist[ks].id;
      var stock = that.guigelist[ks].stock;
      var num = that.gwcnum;
      if (num < 1) num = 1;
      var needaddress = '';
      var addressid = '';
      var checkmemid = '';
      var linkman = '';
      var tel = '';
      var usescore = '';
      var frompage = '';
      var buydata = [];
      var buydatatemp = {
        bid: that.product.bid,
        prodata: proid + ',' + ggid + ',' + num,
        cuxiaoid: '',
        couponrid: '',
        freight_id: '',
        freight_time: '',
        storeid: 0,
        formdata: [],
        type11key: 0,
        moneydec_rate: 0,
        weightids: []
      };
      buydata.push(buydatatemp);
      app.showLoading('提交中');
      app.post('ApiShop/createOrder', {
        frompage: frompage,
        buydata: buydata,
        addressid: addressid,
        linkman: linkman,
        tel: tel,
        checkmemid: checkmemid,
        usescore: usescore,
        latitude: '',
        longitude: '',
        worknum: '',
        discount_code_zc: '',
        poshopid: that.poshopid
      }, function (res) {
        app.showLoading(false);
        if (res.status == 0) {
          app.error(res.msg);
          return;
        }
        if (res.payorderid) app.goto('/pagesExt/pay/pay?id=' + res.payorderid, 'redirectTo');
      });
    },
    tobuy: function tobuy(e) {
      var that = this;
      var ks = that.ks;
      var proid = that.product.id;
      var ggid = that.guigelist[ks].id;
      var stock = that.guigelist[ks].stock;
      var num = that.gwcnum;
      if (num < 1) num = 1;
      if (stock < num && !that.product.shop_yuding || that.product.shop_yuding && stock < num && that.product.yuding_stock < num) {
        app.error('库存不足');
        return;
      }
      if (that.product.limitdata && that.product.limitdata.ismemberlevel_limit) {
        var limitmsg = '该商品' + that.product.limitdata.days + '天内限购' + that.product.limitdata.limit_num + '件';
        that.product.limitdata.hasOwnProperty('days_type');
        if (that.product.limitdata.hasOwnProperty('days_type') && that.product.limitdata.days_type == 1) {
          limitmsg = '本月购买额度已用完，请次月购买。';
        }
        app.error(limitmsg);
        return;
      }
      //加料 如果设置了
      var total_num = 0;
      var jlselectdata = that.jlselectdata;
      for (var i = 0; i < jlselectdata.length; i++) {
        total_num = total_num + jlselectdata[i].num;
      }
      if (that.product.jl_total_min > 0 && total_num < that.product.jl_total_min && jlselectdata.length > 0) return app.error('最少' + that.product.jl_total_min + '份');
      var prodata = proid + ',' + ggid + ',' + num;
      if (that.showglass) {
        if (that.grid > 0) {
          prodata += ',' + that.grid;
        }
        if (that.gcid > 0) {
          prodata += ',' + that.gcid;
        }
      }
      this.$emit('buydialogChange');
      var jldata = [];
      var newjlselectdata = [];
      if (that.jlselectdata.length > 0) {
        for (var i = 0; i < that.jlselectdata.length; i++) {
          if (that.jlselectdata[i].num > 0) {
            newjlselectdata.push(that.jlselectdata[i]);
          }
        }
        jldata.push(newjlselectdata);
      }
      if (this.controller == 'ApiShop') {
        var tourl = '/pagesZ/shop/buy?prodata=' + prodata;
        if (that.param && that.param.roomid > 0) {
          tourl += '&roomid=' + that.param.roomid;
        }
        if (jldata.length > 0) {
          tourl += '&jldata=' + JSON.stringify(jldata);
        }
        if (that.poshopid && that.poshopid > 0) {
          tourl += '&poshopid=' + that.poshopid;
        }
        app.goto(tourl);
      } else if (this.controller == 'ApiSeckill') {
        app.goto('/activity/seckill/buy?prodata=' + prodata);
      } else if (this.controller == 'ApiSeckill2') {
        app.goto('/activity/seckill2/buy?prodata=' + prodata);
      } else if (this.controller == 'ApiRestaurantTakeaway') {
        app.goto('/restaurant/takeaway/buy?prodata=' + prodata);
      } else if (this.controller == 'ApiRestaurantShop') {
        app.goto('/restaurant/shop/buy?prodata=' + prodata);
      }
    },
    //加入购物车操作
    addcart: function addcart() {
      var that = this;
      var ks = that.ks;
      var num = that.gwcnum;
      var proid = that.product.id;
      var ggid = that.guigelist[ks].id;
      var stock = that.guigelist[ks].stock;
      //新加料 如果设置了必选
      var total_num = 0;
      var jlselectdata = that.jlselectdata;
      for (var i = 0; i < jlselectdata.length; i++) {
        total_num = total_num + jlselectdata[i].num;
      }
      if (that.product.jl_total_min > 0 && total_num < that.product.jl_total_min && jlselectdata.length > 0) return app.error('最少' + that.product.jl_total_min + '份');
      if (num < 1) num = 1;
      if (stock < num) {
        app.error('库存不足');
        return;
      }
      var glass_record_id = 0;
      if (that.showglass) {
        glass_record_id = that.grid;
      }
      var addcartdata = {
        proid: proid,
        ggid: ggid,
        num: num,
        jlprice: that.jlprice,
        jltitle: that.jltitle,
        ggname: that.nowguige.name,
        ggprice: that.nowguige.sell_price,
        glass_record_id: glass_record_id
      };
      if (this.needaddcart) {
        app.post(this.controller + '/addcart', {
          proid: proid,
          ggid: ggid,
          num: num,
          glass_record_id: glass_record_id,
          jldata: that.jlselectdata
        }, function (res) {
          if (res.status == 1) {
            app.success('添加成功');
            that.$emit('addcart', addcartdata);
            that.$emit('buydialogChange');
          } else {
            app.error(res.msg);
          }
        });
      } else {
        that.$emit('addcart', addcartdata);
        that.$emit('buydialogChange');
      }
    },
    //加
    gwcplus: function gwcplus(e) {
      var gwcnum = this.gwcnum + 1;
      var ks = this.ks;
      if (gwcnum > this.guigelist[ks].stock) {
        app.error('库存不足');
        return 1;
      }
      if (this.product.perlimitdan > 0 && gwcnum > this.product.perlimitdan) {
        app.error('每单限购' + this.product.perlimitdan + '件');
        return 1;
      }
      this.gwcnum = this.gwcnum + 1;
    },
    //减
    gwcminus: function gwcminus(e) {
      var gwcnum = this.gwcnum - 1;
      var ks = this.ks;
      if (this.nowguige.limit_start > 0) {
        if (gwcnum <= this.nowguige.limit_start - 1) {
          if (this.nowguige.limit_start > 1) {
            app.error('该规格' + this.nowguige.limit_start + '件起售');
          }
          return;
        }
      } else {
        if (gwcnum <= this.product.limit_start - 1) {
          if (this.product.limit_start > 1) {
            app.error('该商品' + this.product.limit_start + '件起售');
          }
          return;
        }
      }
      this.gwcnum = this.gwcnum - 1;
    },
    //输入
    gwcinput: function gwcinput(e) {
      var ks = this.ks;
      var gwcnum = parseInt(e.detail.value);
      if (gwcnum < 1) return 1;
      if (gwcnum > this.guigelist[ks].stock) {
        return this.guigelist[ks].stock > 0 ? this.guigelist[ks].stock : 1;
      }
      if (this.product.perlimitdan > 0 && gwcnum > this.product.perlimitdan) {
        app.error('每单限购' + this.product.perlimitdan + '件');
        gwcnum = this.product.perlimitdan;
      }
      this.gwcnum = gwcnum;
    },
    // 输入失去焦点 起售数量判断
    gwcinputblur: function gwcinputblur(e) {
      var ks = this.ks;
      var gwcnum = parseInt(e.detail.value);
      if (gwcnum < 1) return 1;
      if (gwcnum > this.guigelist[ks].stock) {
        return this.guigelist[ks].stock > 0 ? this.guigelist[ks].stock : 1;
      }
      if (this.nowguige.limit_start > 0) {
        if (gwcnum <= this.nowguige.limit_start - 1) {
          if (this.nowguige.limit_start > 1) {
            app.error('该规格' + this.nowguige.limit_start + '件起售');
          }
          gwcnum = this.nowguige.limit_start;
        }
      } else {
        if (gwcnum <= this.product.limit_start - 1) {
          if (this.product.limit_start > 1) {
            app.error('该商品' + this.product.limit_start + '件起售');
          }
          gwcnum = this.product.limit_start;
        }
      }
      this.gwcnum = gwcnum;
    },
    jladdnum: function jladdnum(index) {
      var that = this;
      var jlselectdata = that.jlselectdata;
      var selectdata = jlselectdata[index];
      var selectnum = selectdata.num + 1;

      //判断总份数
      var total_num = 1;
      for (var i = 0; i < jlselectdata.length; i++) {
        total_num = total_num + jlselectdata[i].num;
      }
      if (total_num > that.product.jl_total_max && that.product.jl_total_max > 0 && jlselectdata.length > 0) {
        app.error('最多' + that.product.jl_total_max + '份');
        return;
      }
      if (selectnum > selectdata.limit_num) {
        selectnum = selectdata.num - 1;
        app.error('限购' + selectdata.limit_num + '份');
        return;
      }
      selectdata.num = selectnum;
      that.jlselectdata[index] = selectdata;
    },
    jlsubnum: function jlsubnum(index) {
      var that = this;
      var jlselectdata = that.jlselectdata;
      var selectdata = jlselectdata[index];
      var selectnum = selectdata.num - 1;
      if (selectnum < 0) {
        var selectnum = 0;
      }
      selectdata.num = selectnum;
      that.jlselectdata[index] = selectdata;
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ })

}]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/buydialog/buydialog.js.map
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/buydialog/buydialog-create-component',
    {
        'components/buydialog/buydialog-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('2')['createComponent'](__webpack_require__(4863))
        })
    },
    [['components/buydialog/buydialog-create-component']]
]);
