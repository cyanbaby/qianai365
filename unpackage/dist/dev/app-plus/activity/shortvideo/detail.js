"use weex:vue";
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/*!*********************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/main.js?{"page":"activity%2Fshortvideo%2Fdetail"} ***!
  \*********************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var uni_app_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! uni-app-style */ 1);\n/* harmony import */ var uni_app_style__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(uni_app_style__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var uni_polyfill__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! uni-polyfill */ 4);\n/* harmony import */ var uni_polyfill__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(uni_polyfill__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _activity_shortvideo_detail_nvue_mpType_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./activity/shortvideo/detail.nvue?mpType=page */ 5);\n\n        \n        \n        \n        \n        _activity_shortvideo_detail_nvue_mpType_page__WEBPACK_IMPORTED_MODULE_2__[\"default\"].mpType = 'page'\n        _activity_shortvideo_detail_nvue_mpType_page__WEBPACK_IMPORTED_MODULE_2__[\"default\"].route = 'activity/shortvideo/detail'\n        _activity_shortvideo_detail_nvue_mpType_page__WEBPACK_IMPORTED_MODULE_2__[\"default\"].el = '#root'\n        new Vue(_activity_shortvideo_detail_nvue_mpType_page__WEBPACK_IMPORTED_MODULE_2__[\"default\"])\n        //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7O0FBRUEsUUFBOEI7QUFDOUIsUUFBNkI7QUFDN0IsUUFBdUU7QUFDdkUsUUFBUSxvRkFBRztBQUNYLFFBQVEsb0ZBQUc7QUFDWCxRQUFRLG9GQUFHO0FBQ1gsZ0JBQWdCLG9GQUFHIiwiZmlsZSI6IjAuanMiLCJzb3VyY2VzQ29udGVudCI6WyJcbiAgICAgICAgXG4gICAgICAgIGltcG9ydCAndW5pLWFwcC1zdHlsZSdcbiAgICAgICAgaW1wb3J0ICd1bmktcG9seWZpbGwnXG4gICAgICAgIGltcG9ydCBBcHAgZnJvbSAnLi9hY3Rpdml0eS9zaG9ydHZpZGVvL2RldGFpbC5udnVlP21wVHlwZT1wYWdlJ1xuICAgICAgICBBcHAubXBUeXBlID0gJ3BhZ2UnXG4gICAgICAgIEFwcC5yb3V0ZSA9ICdhY3Rpdml0eS9zaG9ydHZpZGVvL2RldGFpbCdcbiAgICAgICAgQXBwLmVsID0gJyNyb290J1xuICAgICAgICBuZXcgVnVlKEFwcClcbiAgICAgICAgIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///0\n");

/***/ }),
/* 1 */
/*!***********************************************************!*\
  !*** D:/peng/dd267/uniapp267/main.js?{"type":"appStyle"} ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

eval("Vue.prototype.__$appStyle__ = {}\nVue.prototype.__merge_style && Vue.prototype.__merge_style(__webpack_require__(/*! ./App.vue?vue&type=style&index=0&lang=css */ 2).default,Vue.prototype.__$appStyle__)\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQ0EsMkRBQTJELG1CQUFPLENBQUMsa0RBQTJDIiwiZmlsZSI6IjEuanMiLCJzb3VyY2VzQ29udGVudCI6WyJWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18gPSB7fVxuVnVlLnByb3RvdHlwZS5fX21lcmdlX3N0eWxlICYmIFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZShyZXF1aXJlKFwiLi9BcHAudnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmbGFuZz1jc3NcIikuZGVmYXVsdCxWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18pXG4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///1\n");

/***/ }),
/* 2 */
/*!***********************************************************************!*\
  !*** D:/peng/dd267/uniapp267/App.vue?vue&type=style&index=0&lang=css ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_style_index_0_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--10-oneOf-0-2!../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./App.vue?vue&type=style&index=0&lang=css */ 3);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_style_index_0_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_style_index_0_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_style_index_0_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_style_index_0_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_App_vue_vue_type_style_index_0_lang_css__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 3 */
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!./node_modules/postcss-loader/src??ref--10-oneOf-0-2!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/App.vue?vue&type=style&index=0&lang=css ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = {
  "button-view": {
    "textAlign": "left",
    "fontSize": "28rpx",
    "lineHeight": 1.4,
    "width::after": 0,
    "height::after": 0
  },
  "button-view-hover": {
    "backgroundColor": "rgba(0,0,0,0)"
  },
  "tabbarbot": {
    "bottom": "110rpx"
  },
  "flex": {
    "display": "flex"
  },
  "flex1": {
    "flexGrow": 1,
    "flexShrink": 1
  },
  "flex0": {
    "flexGrow": 0,
    "flexShrink": 0
  },
  "flex-row": {
    "display": "flex",
    "flexDirection": "row"
  },
  "flex-col": {
    "display": "flex",
    "flexDirection": "column"
  },
  "flex-x-center": {
    "display": "flex",
    "justifyContent": "center"
  },
  "flex-y-center": {
    "display": "flex",
    "alignItems": "center"
  },
  "flex-y-bottom": {
    "display": "flex",
    "alignItems": "flex-end"
  },
  "flex-bt": {
    "display": "flex",
    "flexDirection": "row",
    "justifyContent": "space-between"
  },
  "flex-aw": {
    "display": "flex",
    "flexDirection": "row",
    "justifyContent": "space-around"
  },
  "flex-xy-center": {
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center"
  },
  "flex-x-bottom": {
    "display": "flex",
    "justifyContent": "flex-end"
  },
  "flex-wp": {
    "display": "flex",
    "flexWrap": "wrap"
  },
  "popup__container": {
    "position": "fixed",
    "bottom": 0,
    "left": 0,
    "right": 0,
    "width": 100,
    "zIndex": 10,
    "backgroundColor": "#ffffff"
  },
  "popup__overlay": {
    "position": "fixed",
    "bottom": 0,
    "left": 0,
    "right": 0,
    "width": 100,
    "height": 100,
    "zIndex": 11,
    "opacity": 0.3,
    "backgroundColor": "#000000"
  },
  "popup__modal": {
    "width": 100,
    "position": "absolute",
    "bottom": 0,
    "color": "#3d4145",
    "overflowX": "hidden",
    "overflowY": "hidden",
    "opacity": 1,
    "paddingBottom": "20rpx",
    "backgroundColor": "#ffffff",
    "borderTopLeftRadius": "20rpx",
    "borderTopRightRadius": "20rpx",
    "borderBottomRightRadius": 0,
    "borderBottomLeftRadius": 0,
    "zIndex": 12,
    "minHeight": "600rpx",
    "maxHeight": "1000rpx"
  },
  "popup__title": {
    "textAlign": "center",
    "paddingTop": "30rpx",
    "paddingRight": "30rpx",
    "paddingBottom": "30rpx",
    "paddingLeft": "30rpx",
    "position": "relative"
  },
  "popup__title-text": {
    "fontSize": "32rpx"
  },
  "popup__close": {
    "position": "absolute",
    "top": "34rpx",
    "right": "34rpx"
  },
  "popup__content": {
    "width": 100,
    "maxHeight": "880rpx",
    "overflowY": "scroll",
    "paddingTop": "20rpx",
    "paddingRight": 0,
    "paddingBottom": "20rpx",
    "paddingLeft": 0
  },
  "wxfaceimg": {
    "width": "50rpx",
    "height": "50rpx"
  },
  "copyright": {
    "width": 100,
    "lineHeight": "40rpx",
    "color": "#C9C9C9",
    "fontSize": "26rpx",
    "textAlign": "center",
    "whiteSpace": "pre",
    "paddingTop": "30rpx",
    "paddingRight": 0,
    "paddingBottom": "30rpx",
    "paddingLeft": 0
  },
  "give-coupon": {
    "width": 100,
    "height": 100,
    "position": "absolute",
    "left": 0,
    "top": 0,
    "zIndex": 2000,
    "backgroundColor": "rgba(0,0,0,0.5)"
  },
  "sharetypecontent": {
    "height": "250rpx",
    "width": "710rpx",
    "marginTop": "20rpx",
    "marginRight": "20rpx",
    "marginBottom": "20rpx",
    "marginLeft": "20rpx",
    "display": "flex",
    "paddingTop": "50rpx",
    "paddingRight": "50rpx",
    "paddingBottom": "50rpx",
    "paddingLeft": "50rpx",
    "alignItems": "flex-end",
    "justifyContent": "center"
  },
  "posterDialog": {
    "position": "fixed",
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center",
    "zIndex": 9,
    "width": 100,
    "height": 100,
    "backgroundColor": "rgba(0,0,0,0.8)",
    "left": 0
  },
  "linkDialog": {
    "backgroundColor": "rgba(0,0,0,0.4)",
    "zIndex": 11
  },
  "layui-imgbox-close": {
    "position": "absolute",
    "width": "32rpx",
    "height": "32rpx",
    "right": "-16rpx",
    "top": "-16rpx",
    "zIndex": 10,
    "color": "#999999",
    "fontSize": "32rpx",
    "borderRadius": 50,
    "backgroundColor": "#ffffff"
  },
  "buydialog-mask": {
    "position": "fixed",
    "top": "0",
    "left": "0",
    "width": 100,
    "backgroundColor": "rgba(0,0,0,0.5)",
    "bottom": "0",
    "zIndex": 10
  },
  "buydialog": {
    "position": "fixed",
    "width": 100,
    "left": "0",
    "bottom": "0",
    "backgroundColor": "#ffffff",
    "zIndex": 11,
    "borderTopLeftRadius": "20rpx",
    "borderTopRightRadius": "20rpx",
    "borderBottomRightRadius": "0",
    "borderBottomLeftRadius": "0"
  },
  "glassinfo": {
    "width": 94,
    "marginTop": "10rpx",
    "marginRight": 3,
    "marginBottom": 0,
    "marginLeft": 3,
    "color": "#333333",
    "display": "flex",
    "justifyContent": "space-between",
    "alignItems": "center",
    "paddingTop": "12rpx",
    "paddingRight": "12rpx",
    "paddingBottom": "12rpx",
    "paddingLeft": "12rpx",
    "backgroundColor": "#f4f4f4",
    "borderRadius": "10rpx",
    "fontSize": "34rpx"
  },
  "description": {
    "width": 100,
    "fontSize": "24rpx",
    "height": "42rpx",
    "lineHeight": "42rpx",
    "color": "#888888"
  },
  "member": {
    "paddingTop": "5rpx",
    "paddingRight": 0,
    "paddingBottom": "5rpx",
    "paddingLeft": 0,
    "width": 100
  },
  "member_module": {
    "position": "relative",
    "borderRadius": "8rpx",
    "borderWidth": "1rpx",
    "borderStyle": "solid",
    "borderColor": "#ffffff",
    "overflow": "hidden",
    "boxSizing": "content-box"
  },
  "member_lable": {
    "height": 100,
    "fontSize": "22rpx",
    "color": "#ffffff",
    "backgroundColor": "#ffffff",
    "paddingTop": 0,
    "paddingRight": "15rpx",
    "paddingBottom": 0,
    "paddingLeft": "15rpx"
  },
  "member_value": {
    "paddingTop": 0,
    "paddingRight": "15rpx",
    "paddingBottom": 0,
    "paddingLeft": "15rpx",
    "fontSize": "30rpx",
    "color": "#ffffff"
  },
  "@FONT-FACE": [
    {
      "fontFamily": "iconfont",
      "src": "url('data:application/x-font-woff2;charset=utf-8;base64,d09GMgABAAAAAAiMAAsAAAAAD9QAAAg/AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHEIGVgCEYgqPVIwvATYCJANECyQABCAFhG0HgXAbQw0jkjBWE9lfFthubhBRyiSrUzRXp8wKpVxqlGjo1tposcEe7Mc4TiDSsuledI/vG/kAbu3fNnIjL3ZcptHFkVbE0AZtjrL4JnBmXplFGJ0fiLEZh4DoH5JhOY3naef71XUJBJhAEEU8o4HAZAFwqdMUcZg0TIZMvaylHdfeR36QQW9RqM0Bmc/HwNXS2YRSVWmyHkVHOKxKaXe3l8lSS1PEohnPIFRquYfugmsKYcEZjPUYrE3PWhRYgFHxYw8DQUB7lpyP9joMhjACKx43qA9GpJEV5BHSFhlR20+Wgy/LInIAlrHfJ35UzSWE5BUkqHpgi/7Yz0kPqcJ1d5th6q4dgOlKQBGUBzxTvJn2xeC8C6r+Gp4fIJGUfVIqYruH4XDHeyMWMk2YPvpPPJDomlQFt5lC4RiWC9EBLtHSr04peE7aCMkbKCBoAA8IMYAPhAggAEIIExiSIAJDNRADIQPQQPAADBAUQAIECZACQQBUQMgBg8HQBLaDQYOH2AQFAJRulDSQCnkXqAIipjNOXIJ2GNoLd4UmKOZ30XnHSzxIJGMgphOjBLRYnBnDi5eKWYlAmauoKBarpFOmuorMx1SKLb44oamQUTqPW4rjp232QsB5pvkfG4K3jQz3UUwoAzenyIJ3jKEneoHDMw0FBdEwW6NY/Uy69fymVmlmkeS4geoB/fP7GYJBYyikDwT0fn/9qK7Om/gD+XrjjVAw2Pl0MG1jqNWpQKrbb9h3lbtmuWG6Po1wFdGyMX4sxlAy0nmckVuOxu8I6uDYxBpsphijfXM0LIFpNCQEbfaoeE5vpnxrYTzf5etvaKQ3NhjIbN4emzNv9c5Rm479N5fBjUV99/EJU9EoA922ShIYJOdlGNPOo5bD28FqWwoJwtRX56ogSmelaVuMkTY7aGcSE3qC0Q+b63yDzmZjCVo0kGvH9oLiZMpkow0yq4fzRsvthcRq1zin11Jo8ilUP3PK9IdZsq2h5Jasl28tjiem+f26rUhGKGQMBrv0Nxj1gyZ17mrb4nFEDyjYHDPI7vJtGmH2sZQpPlBkYxVWa/QAJzpbPWYf0W2gbd3O9ZWxeLevierfxeoxdutScHA9O9Bm/t3X6vRu7VWwObrL2ks1pAevJHdbH6xpYyWjmie1eGO5qBY2Rkm2+Niu6y7XTGvswW3JsPlYHyen00YVI+DX6QucDuumLazB7989q1nYuBHf695ozvER0oX1F0rnqY/yXdH3oudFdBlB1BdYF3sBVZWtFvZuDNv5vAG9q1RbL05y1HMkpfPX96k2ZE/5wxW2tG0zZvZYrsHYQlUC/wIa9r2ULL7vbs/cp/VspkNuEp0tTs5u79ZlOWqu9ub0qoa5j+JZTRtd4FP0HS7gA/34UYdOCddr9Knd62T+sLhhiSYPMQqNK0+4h4cfNJhjbOBIXu08cuTwEWfK6oaOqLP8ZdfUaqkkX11ayuyJCfZk/edqZTtNCrXI+m1kR5NbJx+VtXkwsdbDiUlbQsFjh86/MrneYJEOF84vmj2Rnegk+/xFuTpnfXlUnu3r2GlsJ7Xqg6Cc8P1oxej3wnKCD8YTY8a0aN++qKhFdKa/9w2mMQnL3EDZy4+Fcl8Tl/xCKSBe62t8ofbCIccHG4XKmL0qpeqqBJLEhHV/av7ZkXArYQdrX5dQN6lovdx9t37fSmQEMWI1QRIppGRAzVBWW+eXdiUjT9+bY2w1G8fqfRQ6Rzet2Kxib6/w47hd/zPLiPdp3dPeE8sk4ds5pQ8rZCe6y9zSqLR3WLaM8uXQR8T0bismzO3FIYuI4MwcIXqkOT+I5C+Nj1N///KKeMddetzQopQ6ThW9T6u6LRqfO9mo2aJFPB4+Vfwb8S/C59YyLraic5dHVdnFaHdh4Sx5utTPXqsy1ziLq7F8lpFLX2PRUZaWmCZHh1brizLIJ5HTI7+Q1YtCC3Fdmo7vV1t5h3uDN11mK7qSXTEVzYzWDfOjkqRyupMTlvbmGk+f2yjeUr6lb7e7rASxKCmLXETyeUm3jcZ+5DCuke5kn9yU1HmB07GKqqCTigiVCEIWSNSWG42D4yr3rzQgJtiis8MxSa8PW9ZJXHpAx2/iYS0Ht8l/mT4te8qplZw2f0FH9eK1cLKggxozSY+HnEnDebaiVzgA4VmboTiWY+gDyBJsAgCqKpWBgtHk1YLG5McijixNL5njBcIliNYEAKhKZL3w/+F4ZFcuqWpkPSD8wEUlqdM3PVQ56ccbvq/VLe8lr/9NxPwjjdzlDpnVlvCnZZBDAJWNkg3K6ALV/5aPmVDldyNkNEBPCD84Adsh/H/U0GGlEhrwx0kANL0ESDy9Ebg/rIiubJTjRHRASAiRSCiIkKHmpZcnfDCoTgQQoRGhUQ6tYjOIxFhQIHhiAHmYpxACCuwkJGQoJhQUuKSFFun3CB8s3hEBFARFaBiISEkGWWFx168RIWNn1nvjrHqyWvI1X/mFXEaIYTMr+8OY3IhpqyY+84keYxch0oaXOZOhqJP5UB6H46hmjtqjzZXkPK/qmrJCVlanxTVeI0J263bGeq/prHq6Ol8nfv4LuYwQCw58a/5hTO72RqvSVFB/cl/pwKmsTxteymo7GXs86iTEh9aOI51UY8721KPNFWkwPq/U6kVUlVfDi+ncXwOgQf6CMscUDCeoJI3OYLLYHG6e8uxuihYpLhTwOwcPkRsOop6vb8ouegc+a7nonOctuvtc3JClf7rswF/v3Ra8FayhRYdLUgv10kcCnnLFSlV+VUy55bVnHeiuXCYB27Wu4648j3D1z1q2pUy424QQrSQtqehiAQ==') format('woff2'),\r\n  url('iconfont.woff?t=1616549770830') format('woff'),\r\n  url('iconfont.ttf?t=1616549770830') format('truetype')"
    }
  ],
  "iconfont": {
    "fontFamily": "\"iconfont\"",
    "fontSize": "16",
    "fontStyle": "normal",
    "WebkitFontSmoothing": "antialiased",
    "MozOsxFontSmoothing": "grayscale"
  },
  "iconyouhuiquanxia": {
    "content:before": "\"\\e60d\""
  },
  "iconyouhuiquanzhong": {
    "content:before": "\"\\e60c\""
  },
  "iconyouhuiquan": {
    "content:before": "\"\\e60b\""
  },
  "iconjiantou": {
    "content:before": "\"\\e60a\""
  },
  "icondingwei": {
    "content:before": "\"\\e608\""
  },
  "icontuikuandingdan": {
    "content:before": "\"\\e607\""
  },
  "iconyiwancheng": {
    "content:before": "\"\\e606\""
  },
  "icondaishouhuo": {
    "content:before": "\"\\e605\""
  },
  "icondaifahuo": {
    "content:before": "\"\\e604\""
  },
  "icondaifukuan": {
    "content:before": "\"\\e603\""
  },
  "iconchenggong": {
    "content:before": "\"\\e668\""
  },
  "icondaoxu": {
    "content:before": "\"\\e602\""
  },
  "iconshaixuan": {
    "content:before": "\"\\e6ad\""
  },
  "iconshangla": {
    "content:before": "\"\\e609\""
  },
  "icon_gouwuche": {
    "content:before": "\"\\e618\""
  },
  "iconsearchsousuo": {
    "content:before": "\"\\e6e0\""
  },
  "wxParse": {
    "userSelect": "none",
    "width": 100,
    "fontFamily": "Helvetica, \"PingFangSC\", 'Microsoft Yahei', '微软雅黑', Arial, sans-serif",
    "color": "#333333",
    "lineHeight": 1.5,
    "fontSize": 1
  },
  "@VERSION": 2
}

/***/ }),
/* 4 */
/*!*******************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-cli-shared/lib/uni-polyfill.js ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

if (typeof Promise !== 'undefined' && !Promise.prototype.finally) {
  Promise.prototype.finally = function (callback) {
    var promise = this.constructor;
    return this.then(function (value) {
      return promise.resolve(callback()).then(function () {
        return value;
      });
    }, function (reason) {
      return promise.resolve(callback()).then(function () {
        throw reason;
      });
    });
  };
}
if (typeof uni !== 'undefined' && uni && uni.requireGlobal) {
  var global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}

/***/ }),
/* 5 */
/*!***************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?mpType=page ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./detail.nvue?vue&type=template&id=5d189c5f&mpType=page */ 6);\n/* harmony import */ var _detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./detail.nvue?vue&type=script&lang=js&mpType=page */ 38);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 15);\n\nvar renderjs\n\n\nfunction injectStyles (context) {\n  \n  if(!this.options.style){\n          this.options.style = {}\n      }\n      if(Vue.prototype.__merge_style && Vue.prototype.__$appStyle__){\n        Vue.prototype.__merge_style(Vue.prototype.__$appStyle__, this.options.style)\n      }\n      if(Vue.prototype.__merge_style){\n                Vue.prototype.__merge_style(__webpack_require__(/*! ./detail.nvue?vue&type=style&index=0&lang=css&mpType=page */ 45).default, this.options.style)\n            }else{\n                Object.assign(this.options.style,__webpack_require__(/*! ./detail.nvue?vue&type=style&index=0&lang=css&mpType=page */ 45).default)\n            }\n\n}\n\n/* normalize component */\n\nvar component = Object(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  \"7b0424b2\",\n  false,\n  _detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ninjectStyles.call(component)\ncomponent.options.__file = \"activity/shortvideo/detail.nvue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBK0g7QUFDL0g7QUFDc0U7QUFDTDtBQUNqRTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRDQUE0QyxtQkFBTyxDQUFDLG1FQUEyRDtBQUMvRyxhQUFhO0FBQ2IsaURBQWlELG1CQUFPLENBQUMsbUVBQTJEO0FBQ3BIOztBQUVBOztBQUVBO0FBQ29MO0FBQ3BMLGdCQUFnQiwyTEFBVTtBQUMxQixFQUFFLHdGQUFNO0FBQ1IsRUFBRSw2RkFBTTtBQUNSLEVBQUUsc0dBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsaUdBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ0E7QUFDZSxnRiIsImZpbGUiOiI1LmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgcmVuZGVyLCBzdGF0aWNSZW5kZXJGbnMsIHJlY3ljbGFibGVSZW5kZXIsIGNvbXBvbmVudHMgfSBmcm9tIFwiLi9kZXRhaWwubnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD01ZDE4OWM1ZiZtcFR5cGU9cGFnZVwiXG52YXIgcmVuZGVyanNcbmltcG9ydCBzY3JpcHQgZnJvbSBcIi4vZGV0YWlsLm52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIlxuZXhwb3J0ICogZnJvbSBcIi4vZGV0YWlsLm52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmbXBUeXBlPXBhZ2VcIlxuZnVuY3Rpb24gaW5qZWN0U3R5bGVzIChjb250ZXh0KSB7XG4gIFxuICBpZighdGhpcy5vcHRpb25zLnN0eWxlKXtcbiAgICAgICAgICB0aGlzLm9wdGlvbnMuc3R5bGUgPSB7fVxuICAgICAgfVxuICAgICAgaWYoVnVlLnByb3RvdHlwZS5fX21lcmdlX3N0eWxlICYmIFZ1ZS5wcm90b3R5cGUuX18kYXBwU3R5bGVfXyl7XG4gICAgICAgIFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZShWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18sIHRoaXMub3B0aW9ucy5zdHlsZSlcbiAgICAgIH1cbiAgICAgIGlmKFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZSl7XG4gICAgICAgICAgICAgICAgVnVlLnByb3RvdHlwZS5fX21lcmdlX3N0eWxlKHJlcXVpcmUoXCIuL2RldGFpbC5udnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmbGFuZz1jc3MmbXBUeXBlPXBhZ2VcIikuZGVmYXVsdCwgdGhpcy5vcHRpb25zLnN0eWxlKVxuICAgICAgICAgICAgfWVsc2V7XG4gICAgICAgICAgICAgICAgT2JqZWN0LmFzc2lnbih0aGlzLm9wdGlvbnMuc3R5bGUscmVxdWlyZShcIi4vZGV0YWlsLm52dWU/dnVlJnR5cGU9c3R5bGUmaW5kZXg9MCZsYW5nPWNzcyZtcFR5cGU9cGFnZVwiKS5kZWZhdWx0KVxuICAgICAgICAgICAgfVxuXG59XG5cbi8qIG5vcm1hbGl6ZSBjb21wb25lbnQgKi9cbmltcG9ydCBub3JtYWxpemVyIGZyb20gXCIhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3Z1ZS1sb2FkZXIvbGliL3J1bnRpbWUvY29tcG9uZW50Tm9ybWFsaXplci5qc1wiXG52YXIgY29tcG9uZW50ID0gbm9ybWFsaXplcihcbiAgc2NyaXB0LFxuICByZW5kZXIsXG4gIHN0YXRpY1JlbmRlckZucyxcbiAgZmFsc2UsXG4gIG51bGwsXG4gIG51bGwsXG4gIFwiN2IwNDI0YjJcIixcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmluamVjdFN0eWxlcy5jYWxsKGNvbXBvbmVudClcbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwiYWN0aXZpdHkvc2hvcnR2aWRlby9kZXRhaWwubnZ1ZVwiXG5leHBvcnQgZGVmYXVsdCBjb21wb25lbnQuZXhwb3J0cyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///5\n");

/***/ }),
/* 6 */
/*!*********************************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?vue&type=template&id=5d189c5f&mpType=page ***!
  \*********************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./detail.nvue?vue&type=template&id=5d189c5f&mpType=page */ 7);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_template_id_5d189c5f_mpType_page__WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 7 */
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?vue&type=template&id=5d189c5f&mpType=page ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    loading: __webpack_require__(/*! @/components/loading/loading.vue */ 8).default,
    dpTabbar: __webpack_require__(/*! @/components/dp-tabbar/dp-tabbar.vue */ 16).default,
    popmsg: __webpack_require__(/*! @/components/popmsg/popmsg.vue */ 24).default,
    wxface: __webpack_require__(/*! @/components/wxface/wxface.vue */ 31).default,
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
  return _vm.isload
    ? _c(
        "view",
        { staticClass: ["page"], style: { height: _vm.pageHeight + "px" } },
        [
          _c(
            "swiper",
            {
              staticClass: ["swiper"],
              style: { height: _vm.pageHeight + "px" },
              attrs: { circular: _vm.circular, vertical: true },
              on: { change: _vm.onSwiperChange },
            },
            _vm._l(_vm.videoList, function (item) {
              return _c(
                "swiper-item",
                { key: item.id },
                [
                  _c("u-video", {
                    ref: item.id,
                    refInFor: true,
                    staticClass: ["video"],
                    style: { height: _vm.pageHeight + "px" },
                    attrs: {
                      id: item.id,
                      src: item.src,
                      controls: false,
                      loop: true,
                      showCenterPlayBtn: false,
                      enableProgressGesture: _vm.videoGesture,
                    },
                    on: {
                      play: _vm.onplay,
                      ended: _vm.playend,
                      timeupdate: _vm.timeupdate,
                      error: _vm.changeBid,
                      click: _vm.playpause,
                    },
                  }),
                ],
                1
              )
            }),
            1
          ),
          !_vm.isalipay
            ? _c(
                "view",
                {
                  staticClass: ["goback"],
                  style: { top: _vm.gobacktopHeight + "px" },
                  on: { click: _vm.goback },
                },
                [
                  _c("u-image", {
                    staticClass: ["goback-img"],
                    attrs: { src: _vm.pre_url + "/static/img/goback.png" },
                  }),
                ],
                1
              )
            : _vm._e(),
          !_vm.isplayst
            ? _c(
                "view",
                { staticClass: ["playbox"], on: { click: _vm.playClick } },
                [
                  _c("u-image", {
                    staticClass: ["playbox-img"],
                    attrs: {
                      src: _vm.pre_url + "/static/img/shortvideo_playnum.png",
                    },
                  }),
                ],
                1
              )
            : _vm._e(),
          !_vm.shortvideoStyle
            ? _c("block", [
                _c("view", { staticClass: ["video-right-pos", "flex"] }, [
                  _c(
                    "view",
                    {
                      staticClass: ["logo"],
                      attrs: {
                        dataUrl:
                          _vm.videoDataList[_vm._videoDataIndex].bid == 0
                            ? "/pages/index/index"
                            : "/pages/business/index?id=" +
                              _vm.videoDataList[_vm._videoDataIndex].bid,
                      },
                      on: { click: _vm.gotourl },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["logo-img"],
                        attrs: {
                          src: _vm.videoDataList[_vm._videoDataIndex].logo,
                        },
                      }),
                    ],
                    1
                  ),
                  _c(
                    "view",
                    { staticClass: ["video-right-pos-options"] },
                    [
                      _c("u-image", {
                        staticClass: ["viewnum-img"],
                        attrs: {
                          src: _vm.pre_url + "/static/img/shortvideo_view.png",
                        },
                      }),
                      _c(
                        "u-text",
                        {
                          staticClass: ["viewnum-txt"],
                          appendAsTree: true,
                          attrs: { append: "tree" },
                        },
                        [
                          _vm._v(
                            _vm._s(
                              _vm.videoDataList[_vm._videoDataIndex].view_num
                            )
                          ),
                        ]
                      ),
                    ],
                    1
                  ),
                  _c(
                    "view",
                    {
                      staticClass: ["video-right-pos-options"],
                      on: { click: _vm.dozan },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["likenum-img"],
                        attrs: {
                          src: _vm.videoDataList[_vm._videoDataIndex].iszan
                            ? _vm.pre_url + "/static/img/shortvideo_like2.png"
                            : _vm.pre_url + "/static/img/shortvideo_like.png",
                        },
                      }),
                      _c(
                        "u-text",
                        {
                          staticClass: ["likenum-txt"],
                          appendAsTree: true,
                          attrs: { append: "tree" },
                        },
                        [
                          _vm._v(
                            _vm._s(
                              _vm.videoDataList[_vm._videoDataIndex].zan_num
                            )
                          ),
                        ]
                      ),
                    ],
                    1
                  ),
                  _vm.videoDataList[_vm._videoDataIndex].comment == 1
                    ? _c(
                        "view",
                        {
                          staticClass: ["video-right-pos-options"],
                          on: { click: _vm.commentClick },
                        },
                        [
                          _c("u-image", {
                            staticClass: ["commentnum-img"],
                            attrs: {
                              src:
                                _vm.pre_url +
                                "/static/img/shortvideo_comment.png",
                            },
                          }),
                          _c(
                            "u-text",
                            {
                              staticClass: ["commentnum-txt"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [
                              _vm._v(
                                _vm._s(
                                  _vm.videoDataList[_vm._videoDataIndex]
                                    .commentnum
                                )
                              ),
                            ]
                          ),
                        ],
                        1
                      )
                    : _vm._e(),
                  _c(
                    "view",
                    {
                      staticClass: ["video-right-pos-options"],
                      on: { click: _vm.shareClick },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["sharenum-img"],
                        attrs: {
                          src: _vm.pre_url + "/static/img/shortvideo_share.png",
                        },
                      }),
                    ],
                    1
                  ),
                ]),
              ])
            : _vm._e(),
          _vm.shortvideoStyle
            ? _c("block", [
                _c("view", { staticClass: ["video-right-pos", "flex"] }, [
                  _c(
                    "view",
                    {
                      staticClass: ["logo"],
                      attrs: {
                        dataUrl:
                          _vm.videoDataList[_vm._videoDataIndex].bid == 0
                            ? "/pages/index/index"
                            : "/pages/business/index?id=" +
                              _vm.videoDataList[_vm._videoDataIndex].bid,
                      },
                      on: { click: _vm.gotourl },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["logo-img"],
                        attrs: {
                          src: _vm.videoDataList[_vm._videoDataIndex].logo,
                        },
                      }),
                    ],
                    1
                  ),
                  _c(
                    "view",
                    {
                      staticClass: ["video-right-pos-options"],
                      on: { click: _vm.dozan },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["likenum-img"],
                        attrs: {
                          src: _vm.videoDataList[_vm._videoDataIndex].iszan
                            ? _vm.pre_url +
                              "/static/img/shortvideo/dianzanactive.png"
                            : _vm.pre_url +
                              "/static/img/shortvideo/dianzan.png",
                        },
                      }),
                      _c(
                        "u-text",
                        {
                          staticClass: ["likenum-txt"],
                          appendAsTree: true,
                          attrs: { append: "tree" },
                        },
                        [
                          _vm._v(
                            _vm._s(
                              _vm.videoDataList[_vm._videoDataIndex].zan_num
                            )
                          ),
                        ]
                      ),
                    ],
                    1
                  ),
                  _vm.videoDataList[_vm._videoDataIndex].comment == 1
                    ? _c(
                        "view",
                        {
                          staticClass: ["video-right-pos-options"],
                          on: { click: _vm.commentClick },
                        },
                        [
                          _c("u-image", {
                            staticClass: ["commentnum-img"],
                            attrs: {
                              src:
                                _vm.pre_url +
                                "/static/img/shortvideo/pinglun.png",
                            },
                          }),
                          _c(
                            "u-text",
                            {
                              staticClass: ["commentnum-txt"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [
                              _vm._v(
                                _vm._s(
                                  _vm.videoDataList[_vm._videoDataIndex]
                                    .commentnum
                                )
                              ),
                            ]
                          ),
                        ],
                        1
                      )
                    : _vm._e(),
                  _c(
                    "view",
                    {
                      staticClass: ["video-right-pos-options"],
                      on: { click: _vm.shareClick },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["sharenum-img"],
                        attrs: {
                          src: _vm.pre_url + "/static/img/shortvideo_share.png",
                        },
                      }),
                      _c(
                        "u-text",
                        {
                          staticClass: ["sharenum-txt"],
                          appendAsTree: true,
                          attrs: { append: "tree" },
                        },
                        [
                          _vm._v(
                            _vm._s(
                              _vm.videoDataList[_vm._videoDataIndex].share_num
                            )
                          ),
                        ]
                      ),
                    ],
                    1
                  ),
                ]),
              ])
            : _vm._e(),
          _vm.videoDataList[_vm._videoDataIndex].linkurl && !_vm.shortvideoStyle
            ? _c(
                "view",
                {
                  staticClass: ["linkurl"],
                  attrs: {
                    dataUrl: _vm.videoDataList[_vm._videoDataIndex].linkurl,
                  },
                  on: { click: _vm.gotourl },
                },
                [
                  _c(
                    "u-text",
                    {
                      staticClass: ["linkurl-txt"],
                      appendAsTree: true,
                      attrs: { append: "tree" },
                    },
                    [
                      _vm._v(
                        _vm._s(_vm.videoDataList[_vm._videoDataIndex].linkname)
                      ),
                    ]
                  ),
                  _c("u-image", {
                    staticClass: ["linkurl-img"],
                    attrs: {
                      src:
                        _vm.pre_url + "/static/img/shortvideo_arrowright.png",
                    },
                  }),
                ],
                1
              )
            : _vm._e(),
          _vm.videoDataList[_vm._videoDataIndex].pronum > 0 &&
          !_vm.shortvideoStyle
            ? _c(
                "view",
                {
                  staticClass: ["cart"],
                  style:
                    _vm.menuindex > -1 || _vm.bottomshare_status == 2
                      ? "bottom:150rpx"
                      : "",
                  on: { click: _vm.proboxClick },
                },
                [
                  _c("u-image", {
                    staticClass: ["cart-img"],
                    attrs: {
                      src: _vm.pre_url + "/static/img/shortvideo_cart.png",
                    },
                  }),
                  _c(
                    "u-text",
                    {
                      staticClass: ["cart-txt"],
                      appendAsTree: true,
                      attrs: { append: "tree" },
                    },
                    [
                      _vm._v(
                        _vm._s(_vm.videoDataList[_vm._videoDataIndex].pronum)
                      ),
                    ]
                  ),
                ],
                1
              )
            : _vm._e(),
          !_vm.videoDataList[_vm._videoDataIndex].linkurl &&
          _vm.prodialogshow &&
          _vm.videoDataList[_vm._videoDataIndex].proid > 0
            ? _c(
                "view",
                {
                  staticClass: ["prodialog"],
                  style:
                    _vm.menuindex > -1 || _vm.bottomshare_status == 2
                      ? "bottom:230rpx"
                      : "",
                },
                [
                  _vm.videoDataList[_vm._videoDataIndex].protype == "shop"
                    ? _c(
                        "view",
                        {
                          attrs: {
                            dataUrl:
                              "/pages/shop/product?id=" +
                              _vm.videoDataList[_vm._videoDataIndex].proid,
                          },
                          on: { click: _vm.gotourl },
                        },
                        [
                          _c("u-image", {
                            staticClass: ["prodialog-bgimg"],
                            attrs: {
                              src:
                                _vm.pre_url +
                                "/static/img/shortvideo_probg.png",
                            },
                          }),
                          _c(
                            "view",
                            { staticClass: ["prodialog-content"] },
                            [
                              _c("u-image", {
                                staticClass: ["prodialog-content-img"],
                                attrs: {
                                  src: _vm.videoDataList[_vm._videoDataIndex]
                                    .propic,
                                },
                              }),
                              _c(
                                "view",
                                { staticClass: ["prodialog-content-info"] },
                                [
                                  _c(
                                    "u-text",
                                    {
                                      staticClass: ["prodialog-content-name"],
                                      appendAsTree: true,
                                      attrs: { append: "tree" },
                                    },
                                    [
                                      _vm._v(
                                        _vm._s(
                                          _vm.videoDataList[_vm._videoDataIndex]
                                            .proname
                                        )
                                      ),
                                    ]
                                  ),
                                  _c(
                                    "u-text",
                                    {
                                      staticClass: ["prodialog-content-sales"],
                                      appendAsTree: true,
                                      attrs: { append: "tree" },
                                    },
                                    [
                                      _vm._v(
                                        _vm._s(
                                          _vm.videoDataList[_vm._videoDataIndex]
                                            .prosales
                                        ) + "人购买"
                                      ),
                                    ]
                                  ),
                                  _c(
                                    "u-text",
                                    {
                                      staticClass: ["prodialog-content-price"],
                                      appendAsTree: true,
                                      attrs: { append: "tree" },
                                    },
                                    [
                                      _vm._v(
                                        "￥" +
                                          _vm._s(
                                            _vm.videoDataList[
                                              _vm._videoDataIndex
                                            ].prosell_price
                                          )
                                      ),
                                    ]
                                  ),
                                ]
                              ),
                            ],
                            1
                          ),
                          _c("u-image", {
                            staticClass: ["prodialog-close"],
                            attrs: {
                              src: _vm.pre_url + "/static/img/close.png",
                            },
                            on: { click: _vm.prodialogClose },
                          }),
                        ],
                        1
                      )
                    : _vm._e(),
                  _vm.videoDataList[_vm._videoDataIndex].protype == "gift_bag"
                    ? _c(
                        "view",
                        {
                          attrs: {
                            dataUrl:
                              "/pagesA/giftbag/list?gbid=" +
                              _vm.videoDataList[_vm._videoDataIndex].proid +
                              "&bid=" +
                              _vm.videoDataList[_vm._videoDataIndex].probid,
                          },
                          on: { click: _vm.gotourl },
                        },
                        [
                          _c("u-image", {
                            staticClass: ["prodialog-bgimg"],
                            attrs: {
                              src:
                                _vm.pre_url +
                                "/static/img/shortvideo_probg.png",
                            },
                          }),
                          _c(
                            "view",
                            { staticClass: ["prodialog-content"] },
                            [
                              _c("u-image", {
                                staticClass: ["prodialog-content-img"],
                                attrs: {
                                  src: _vm.videoDataList[_vm._videoDataIndex]
                                    .propic,
                                },
                              }),
                              _c(
                                "view",
                                { staticClass: ["prodialog-content-info"] },
                                [
                                  _c(
                                    "u-text",
                                    {
                                      staticClass: ["prodialog-content-name"],
                                      appendAsTree: true,
                                      attrs: { append: "tree" },
                                    },
                                    [
                                      _vm._v(
                                        _vm._s(
                                          _vm.videoDataList[_vm._videoDataIndex]
                                            .proname
                                        )
                                      ),
                                    ]
                                  ),
                                  _c("u-text", {
                                    staticClass: ["prodialog-content-sales"],
                                    appendAsTree: true,
                                    attrs: { append: "tree" },
                                  }),
                                  _c(
                                    "u-text",
                                    {
                                      staticClass: ["prodialog-content-price"],
                                      appendAsTree: true,
                                      attrs: { append: "tree" },
                                    },
                                    [
                                      _vm._v(
                                        "￥" +
                                          _vm._s(
                                            _vm.videoDataList[
                                              _vm._videoDataIndex
                                            ].prosell_price
                                          )
                                      ),
                                    ]
                                  ),
                                ]
                              ),
                            ],
                            1
                          ),
                          _c("u-image", {
                            staticClass: ["prodialog-close"],
                            attrs: {
                              src: _vm.pre_url + "/static/img/close.png",
                            },
                            on: { click: _vm.prodialogClose },
                          }),
                        ],
                        1
                      )
                    : _vm._e(),
                ]
              )
            : _vm._e(),
          !_vm.shortvideoStyle
            ? _c(
                "view",
                {
                  staticClass: ["title"],
                  style:
                    _vm.menuindex > -1 || _vm.bottomshare_status == 2
                      ? "bottom:300rpx"
                      : "",
                },
                [
                  _c(
                    "u-text",
                    {
                      staticClass: ["title-txt"],
                      appendAsTree: true,
                      attrs: { append: "tree" },
                    },
                    [
                      _vm._v(
                        _vm._s(_vm.videoDataList[_vm._videoDataIndex].name)
                      ),
                    ]
                  ),
                ]
              )
            : _vm._e(),
          _c(
            "view",
            {
              staticClass: ["description"],
              style:
                _vm.menuindex > -1 || _vm.bottomshare_status == 2
                  ? "bottom:200rpx"
                  : "",
            },
            [
              _c(
                "u-text",
                {
                  staticClass: ["description-txt"],
                  appendAsTree: true,
                  attrs: { append: "tree" },
                },
                [
                  _vm._v(
                    _vm._s(_vm.videoDataList[_vm._videoDataIndex].description)
                  ),
                ]
              ),
            ]
          ),
          _vm.bottomshare_status == 2
            ? _c("view", { staticClass: ["bottomshare"] }, [
                _c(
                  "view",
                  {
                    staticStyle: {
                      width: "720rpx",
                      margin: "0 auto",
                      display: "flex",
                      flexDirection: "unset",
                    },
                  },
                  [
                    _vm.shareinfor
                      ? _c(
                          "view",
                          { staticClass: ["nocss", "bottomshare_item"] },
                          [
                            _c(
                              "view",
                              {
                                staticClass: ["nocss"],
                                staticStyle: { justifyContent: "center" },
                              },
                              [
                                _c("u-image", {
                                  staticClass: ["bottomshare_headimg"],
                                  staticStyle: { backgroundColor: "#ccc" },
                                  attrs: { src: _vm.shareinfor.headimg },
                                }),
                              ],
                              1
                            ),
                            _c(
                              "view",
                              { staticClass: ["nocss", "bottomshare_title"] },
                              [
                                _c("u-text", [
                                  _vm._v(_vm._s(_vm.shareinfor.nickname)),
                                ]),
                              ]
                            ),
                          ]
                        )
                      : _vm._e(),
                    _c(
                      "view",
                      {
                        staticClass: ["nocss", "bottomshare_item"],
                        on: { click: _vm.shareClick },
                      },
                      [
                        _c(
                          "view",
                          {
                            staticClass: ["nocss"],
                            staticStyle: { justifyContent: "center" },
                          },
                          [
                            _c("u-image", {
                              staticClass: ["bottomshare_headimg"],
                              staticStyle: { borderRadius: "0", border: "0" },
                              attrs: {
                                src:
                                  _vm.pre_url +
                                  "/static/img/shortvideo_share.png",
                              },
                            }),
                          ],
                          1
                        ),
                        _vm._m(0),
                      ]
                    ),
                    _vm.videoDataList[_vm._videoDataIndex].pronum > 0
                      ? _c(
                          "view",
                          {
                            staticClass: ["nocss", "bottomshare_item"],
                            on: { click: _vm.proboxClick },
                          },
                          [
                            _c(
                              "view",
                              {
                                staticClass: ["nocss"],
                                staticStyle: { justifyContent: "center" },
                              },
                              [
                                _c("u-image", {
                                  staticClass: ["bottomshare_headimg"],
                                  staticStyle: {
                                    borderRadius: "0",
                                    border: "0",
                                  },
                                  attrs: {
                                    src:
                                      _vm.pre_url + "/static/img/cart_64.png",
                                  },
                                }),
                              ],
                              1
                            ),
                            _c(
                              "view",
                              { staticClass: ["nocss", "bottomshare_title"] },
                              [
                                _vm.videoDataList[_vm._videoDataIndex]
                                  .protype == "shop"
                                  ? _c(
                                      "u-text",
                                      {
                                        appendAsTree: true,
                                        attrs: { append: "tree" },
                                      },
                                      [_vm._v("立即购买")]
                                    )
                                  : _vm._e(),
                                _vm.videoDataList[_vm._videoDataIndex]
                                  .protype == "gift_bag"
                                  ? _c(
                                      "u-text",
                                      {
                                        appendAsTree: true,
                                        attrs: { append: "tree" },
                                      },
                                      [_vm._v("立即领取")]
                                    )
                                  : _vm._e(),
                              ]
                            ),
                          ]
                        )
                      : _vm._e(),
                    _vm.binfo && _vm.binfo.bid > 0
                      ? _c(
                          "view",
                          {
                            staticClass: ["nocss", "bottomshare_item"],
                            attrs: {
                              dataLatitude: _vm.binfo.latitude,
                              dataLongitude: _vm.binfo.longitude,
                              dataCompany: _vm.binfo.name,
                              dataAddress: _vm.binfo.address,
                            },
                            on: { click: _vm.openLocation },
                          },
                          [
                            _c(
                              "view",
                              {
                                staticClass: ["nocss"],
                                staticStyle: { justifyContent: "center" },
                              },
                              [
                                _c("u-image", {
                                  staticClass: ["bottomshare_headimg"],
                                  staticStyle: {
                                    borderRadius: "0",
                                    border: "0",
                                  },
                                  attrs: {
                                    src:
                                      _vm.pre_url + "/static/img/daohang.png",
                                  },
                                }),
                              ],
                              1
                            ),
                            _c(
                              "view",
                              { staticClass: ["nocss", "bottomshare_title"] },
                              [_c("u-text", [_vm._v(_vm._s(_vm.binfo.name))])]
                            ),
                          ]
                        )
                      : _vm._e(),
                  ]
                ),
              ])
            : _vm._e(),
          _vm.loading ? _c("loading") : _vm._e(),
          _c("dp-tabbar", {
            attrs: { opt: _vm.opt },
            on: { getmenuindex: _vm.getmenuindex },
          }),
          _c("popmsg", { ref: "popmsg" }),
          _vm.sharetypevisible
            ? _c(
                "view",
                {
                  staticClass: ["popupshare__content"],
                  style: _vm.menuindex > -1 ? "bottom:110rpx" : "",
                },
                [
                  _c("u-image", {
                    staticClass: ["popupshare__close2"],
                    attrs: { src: _vm.pre_url + "/static/img/close.png" },
                    on: { click: _vm.handleClickMask },
                  }),
                  _c(
                    "view",
                    { staticClass: ["sharetypecontent"] },
                    [
                      _vm.platform == "app"
                        ? _c(
                            "view",
                            {
                              staticClass: ["sharetypecontent-f1"],
                              on: { click: _vm.shareapp },
                            },
                            [
                              _c("u-image", {
                                staticClass: ["sharetypecontent-f1-img"],
                                attrs: {
                                  src:
                                    _vm.pre_url +
                                    "/static/img/sharefriends.png",
                                },
                              }),
                              _c(
                                "u-text",
                                {
                                  staticClass: ["sharetypecontent-f1-t1"],
                                  appendAsTree: true,
                                  attrs: { append: "tree" },
                                },
                                [_vm._v("分享给好友")]
                              ),
                            ],
                            1
                          )
                        : _vm._e(),
                      _vm.platform != "h5" && _vm.platform != "mp"
                        ? _c(
                            "button",
                            {
                              staticClass: ["sharetypecontent-f1"],
                              attrs: { openType: "share" },
                            },
                            [
                              _c("u-image", {
                                staticClass: ["sharetypecontent-f1-img"],
                                attrs: {
                                  src:
                                    _vm.pre_url +
                                    "/static/img/sharefriends.png",
                                },
                              }),
                              _c(
                                "u-text",
                                {
                                  staticClass: ["sharetypecontent-f1-t1"],
                                  appendAsTree: true,
                                  attrs: { append: "tree" },
                                },
                                [_vm._v("分享给好友")]
                              ),
                            ],
                            1
                          )
                        : _vm._e(),
                      _c(
                        "view",
                        {
                          staticClass: ["sharetypecontent-f2"],
                          on: { click: _vm.showPoster },
                        },
                        [
                          _c("u-image", {
                            staticClass: ["sharetypecontent-f2-img"],
                            attrs: {
                              src: _vm.pre_url + "/static/img/sharepic.png",
                            },
                          }),
                          _c(
                            "u-text",
                            {
                              staticClass: ["sharetypecontent-f2-t1"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [_vm._v("生成分享图片")]
                          ),
                        ],
                        1
                      ),
                    ],
                    1
                  ),
                ],
                1
              )
            : _vm._e(),
          _vm.showposter
            ? _c("view", { staticClass: ["posterDialog"] }, [
                _c("view", { staticClass: ["posterDialog-main"] }, [
                  _c(
                    "view",
                    {
                      staticClass: ["posterDialog-close"],
                      on: { click: _vm.posterDialogClose },
                    },
                    [
                      _c("u-image", {
                        staticClass: ["posterDialog-img"],
                        attrs: { src: _vm.pre_url + "/static/img/close.png" },
                      }),
                    ],
                    1
                  ),
                  _c(
                    "view",
                    { staticClass: ["posterDialog-content"] },
                    [
                      _c("u-image", {
                        staticClass: ["posterDialog-content-img"],
                        attrs: {
                          src: _vm.posterpic,
                          mode: "aspectFit",
                          dataUrl: _vm.posterpic,
                        },
                        on: { click: _vm.previewImage },
                      }),
                    ],
                    1
                  ),
                ]),
              ])
            : _vm._e(),
          _vm.showcomment
            ? _c(
                "view",
                {
                  staticClass: ["plbox"],
                  style: _vm.menuindex > -1 ? "bottom:110rpx" : "bottom:0rpx",
                },
                [
                  _c(
                    "view",
                    {
                      class: [
                        _vm.commentScrollTop > 1 ? "plbox_titleTop" : "",
                        "plbox_title",
                      ],
                    },
                    [
                      _c(
                        "u-text",
                        {
                          staticClass: ["plbox_title-t1"],
                          appendAsTree: true,
                          attrs: { append: "tree" },
                        },
                        [_vm._v("评论")]
                      ),
                      _c(
                        "u-text",
                        {
                          staticClass: ["plbox_title-t2"],
                          appendAsTree: true,
                          attrs: { append: "tree" },
                        },
                        [
                          _vm._v(
                            "(" +
                              _vm._s(
                                _vm.videoDataList[_vm._videoDataIndex]
                                  .commentnum
                              ) +
                              ")"
                          ),
                        ]
                      ),
                    ]
                  ),
                  _c("u-image", {
                    staticClass: ["plbox-close"],
                    attrs: { src: _vm.pre_url + "/static/img/close.png" },
                    on: { click: _vm.commentClick },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: ["plbox_content"],
                      attrs: { scrollY: "true" },
                      on: {
                        scrolltolower: _vm.getmorecomment,
                        scroll: _vm.commentScroll,
                        scrolltoupper: _vm.commentScrolltoupper,
                      },
                    },
                    [
                      _vm._l(_vm.commentlist, function (item, idx) {
                        return _c("block", { key: item.id }, [
                          _c("view", { staticClass: ["plbox_content-item"] }, [
                            _c(
                              "view",
                              {
                                staticClass: ["plbox_content-item-f1", "flex0"],
                              },
                              [
                                _c("u-image", {
                                  staticClass: ["plbox_content-item-f1-img"],
                                  attrs: { src: item.headimg },
                                }),
                              ],
                              1
                            ),
                            _c(
                              "view",
                              {
                                staticClass: [
                                  "plbox_content-item-f2",
                                  "flex-col",
                                ],
                              },
                              [
                                _c(
                                  "u-text",
                                  {
                                    staticClass: ["plbox_content-item-f2-t1"],
                                    appendAsTree: true,
                                    attrs: { append: "tree" },
                                  },
                                  [_vm._v(_vm._s(item.nickname))]
                                ),
                                _c(
                                  "view",
                                  {
                                    staticClass: [
                                      "plbox_content-item-f2-t2",
                                      "plbox_content-plcontent",
                                    ],
                                  },
                                  _vm._l(item.content, function (con) {
                                    return _c(
                                      "block",
                                      [
                                        con.type == "text"
                                          ? _c(
                                              "u-text",
                                              {
                                                staticClass: [
                                                  "plbox_content-plcontent-text",
                                                ],
                                                appendAsTree: true,
                                                attrs: { append: "tree" },
                                              },
                                              [_vm._v(_vm._s(con.content))]
                                            )
                                          : _vm._e(),
                                        con.type == "image"
                                          ? _c("u-image", {
                                              staticClass: [
                                                "plbox_content-plcontent-image",
                                              ],
                                              attrs: { src: con.content },
                                            })
                                          : _vm._e(),
                                      ],
                                      1
                                    )
                                  }),
                                  1
                                ),
                                item.replylist.length > 0
                                  ? _c("block", [
                                      _c(
                                        "view",
                                        {
                                          staticClass: ["plbox_content-relist"],
                                        },
                                        _vm._l(
                                          item.replylist,
                                          function (hfitem, index) {
                                            return _c("block", { key: index }, [
                                              _c(
                                                "view",
                                                {
                                                  staticClass: [
                                                    "plbox_content-relist-item2",
                                                  ],
                                                },
                                                [
                                                  _c(
                                                    "view",
                                                    {
                                                      staticClass: [
                                                        "flex-row",
                                                        "flex-y-center",
                                                      ],
                                                    },
                                                    [
                                                      _c("u-image", {
                                                        staticClass: [
                                                          "plbox_content-relist-headimg",
                                                        ],
                                                        attrs: {
                                                          src: hfitem.headimg,
                                                        },
                                                      }),
                                                      _c(
                                                        "u-text",
                                                        {
                                                          staticClass: [
                                                            "plbox_content-relist-nickname",
                                                          ],
                                                          appendAsTree: true,
                                                          attrs: {
                                                            append: "tree",
                                                          },
                                                        },
                                                        [
                                                          _vm._v(
                                                            _vm._s(
                                                              hfitem.nickname
                                                            )
                                                          ),
                                                        ]
                                                      ),
                                                    ],
                                                    1
                                                  ),
                                                  _c(
                                                    "view",
                                                    {
                                                      staticClass: [
                                                        "plbox_content-relist-f2",
                                                        "plbox_content-plcontent",
                                                      ],
                                                    },
                                                    _vm._l(
                                                      hfitem.content,
                                                      function (con) {
                                                        return _c(
                                                          "block",
                                                          [
                                                            con.type == "text"
                                                              ? _c(
                                                                  "u-text",
                                                                  {
                                                                    staticClass:
                                                                      [
                                                                        "plbox_content-plcontent-text",
                                                                      ],
                                                                    appendAsTree: true,
                                                                    attrs: {
                                                                      append:
                                                                        "tree",
                                                                    },
                                                                  },
                                                                  [
                                                                    _vm._v(
                                                                      _vm._s(
                                                                        con.content
                                                                      )
                                                                    ),
                                                                  ]
                                                                )
                                                              : _vm._e(),
                                                            con.type == "image"
                                                              ? _c("u-image", {
                                                                  staticClass: [
                                                                    "plbox_content-plcontent-image",
                                                                  ],
                                                                  attrs: {
                                                                    src: con.content,
                                                                  },
                                                                })
                                                              : _vm._e(),
                                                          ],
                                                          1
                                                        )
                                                      }
                                                    ),
                                                    1
                                                  ),
                                                ]
                                              ),
                                            ])
                                          }
                                        ),
                                        1
                                      ),
                                    ])
                                  : _vm._e(),
                                _c(
                                  "view",
                                  { staticClass: ["plbox_content-item-f2-t3"] },
                                  [
                                    _c(
                                      "u-text",
                                      {
                                        staticClass: [
                                          "plbox_content-item-f2-t3-x1",
                                        ],
                                        appendAsTree: true,
                                        attrs: { append: "tree" },
                                      },
                                      [_vm._v(_vm._s(item.createtime))]
                                    ),
                                    _c(
                                      "view",
                                      {
                                        staticClass: [
                                          "plbox_content-item-f2-t3-x2",
                                        ],
                                      },
                                      [
                                        _c(
                                          "u-text",
                                          {
                                            staticClass: [
                                              "plbox_content-item-f2-phuifu",
                                            ],
                                            appendAsTree: true,
                                            attrs: {
                                              dataId: item.id,
                                              dataNickname: item.nickname,
                                              append: "tree",
                                            },
                                            on: { click: _vm.replyClick },
                                          },
                                          [_vm._v("回复")]
                                        ),
                                      ]
                                    ),
                                    _c(
                                      "view",
                                      {
                                        staticClass: [
                                          "plbox_content-item-f2-pzan",
                                        ],
                                        attrs: {
                                          dataId: item.id,
                                          dataIndex: idx,
                                        },
                                        on: { click: _vm.pzan },
                                      },
                                      [
                                        _c("u-image", {
                                          staticClass: [
                                            "plbox_content-item-f2-pzan-img",
                                          ],
                                          attrs: {
                                            src:
                                              _vm.pre_url +
                                              "/static/img/zan-" +
                                              (item.iszan == 1 ? "2" : "1") +
                                              ".png",
                                          },
                                        }),
                                        _c(
                                          "u-text",
                                          {
                                            staticClass: [
                                              "plbox_content-item-f2-pzan-txt",
                                            ],
                                            appendAsTree: true,
                                            attrs: { append: "tree" },
                                          },
                                          [_vm._v(_vm._s(item.zan))]
                                        ),
                                      ],
                                      1
                                    ),
                                  ]
                                ),
                              ],
                              1
                            ),
                          ]),
                        ])
                      }),
                      _vm.nomore
                        ? _c("view", [
                            _c(
                              "u-text",
                              {
                                staticClass: ["comment-nomore"],
                                appendAsTree: true,
                                attrs: { append: "tree" },
                              },
                              [_vm._v("没有更多数据了")]
                            ),
                          ])
                        : _vm._e(),
                      _vm.nodata
                        ? _c(
                            "view",
                            {
                              staticClass: [
                                "flex",
                                "flex-x-center",
                                "flex-y-center",
                              ],
                              staticStyle: { width: "100%", height: "100%" },
                            },
                            [
                              _c(
                                "u-text",
                                {
                                  staticClass: ["comment-nodata"],
                                  appendAsTree: true,
                                  attrs: { append: "tree" },
                                },
                                [_vm._v("暂无评论!")]
                              ),
                            ]
                          )
                        : _vm._e(),
                    ],
                    2
                  ),
                  _vm.loading ? _c("loading") : _vm._e(),
                  _c("view", { staticStyle: { height: "160rpx" } }),
                  _vm.hfid != 0
                    ? _c("view", {
                        staticClass: ["plbox-replyshadow"],
                        on: { click: _vm.replyshadowClick },
                      })
                    : _vm._e(),
                  _c(
                    "view",
                    { staticClass: ["pinglun"] },
                    [
                      _c("u-image", {
                        staticClass: ["pinglun-faceicon"],
                        attrs: {
                          src: _vm.pre_url + "/static/img/face-icon.png",
                        },
                        on: { click: _vm.toggleFaceBox },
                      }),
                      _c("u-input", {
                        staticClass: ["pinglun-input"],
                        attrs: {
                          confirmHold: "true",
                          confirmType: "send",
                          cursorSpacing: "20",
                          type: "text",
                          value: _vm.message,
                          placeholder: _vm.messageholder,
                        },
                        on: {
                          confirm: _vm.sendMessage,
                          focus: _vm.onInputFocus,
                          input: _vm.messageChange,
                        },
                      }),
                      _c(
                        "view",
                        {
                          staticClass: ["pinglun-buybtn"],
                          on: { click: _vm.sendcomment },
                        },
                        [
                          _c(
                            "u-text",
                            {
                              staticClass: ["pinglun-buybtn-txt"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [_vm._v("发表")]
                          ),
                        ]
                      ),
                    ],
                    1
                  ),
                  _vm.faceshow
                    ? _c("wxface", { on: { selectface: _vm.selectface } })
                    : _vm._e(),
                ],
                1
              )
            : _vm._e(),
          _vm.showproduct
            ? _c(
                "view",
                {
                  staticClass: ["probox"],
                  style: _vm.menuindex > -1 ? "bottom:110rpx" : "bottom:0rpx",
                },
                [
                  _vm.prolist &&
                  _vm.prolist[0] &&
                  _vm.prolist[0]["type"] == "gift_bag"
                    ? _c("block", [
                        _c("view", { staticClass: ["probox_title"] }, [
                          _c(
                            "u-text",
                            {
                              staticClass: ["probox_title-t1"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [_vm._v("礼包详情")]
                          ),
                          _c(
                            "u-text",
                            {
                              staticClass: ["plbox_title-t2"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [_vm._v("(" + _vm._s(_vm.prolist.length) + ")")]
                          ),
                        ]),
                      ])
                    : _c("block", [
                        _c("view", { staticClass: ["probox_title"] }, [
                          _c(
                            "u-text",
                            {
                              staticClass: ["probox_title-t1"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [_vm._v("全部商品")]
                          ),
                          _c(
                            "u-text",
                            {
                              staticClass: ["plbox_title-t2"],
                              appendAsTree: true,
                              attrs: { append: "tree" },
                            },
                            [
                              _vm._v(
                                "(" +
                                  _vm._s(
                                    _vm.videoDataList[_vm._videoDataIndex]
                                      .pronum
                                  ) +
                                  ")"
                              ),
                            ]
                          ),
                        ]),
                      ]),
                  _c("u-image", {
                    staticClass: ["plbox-close"],
                    attrs: { src: _vm.pre_url + "/static/img/close.png" },
                    on: { click: _vm.proboxClickClose },
                  }),
                  _c(
                    "scroll-view",
                    {
                      staticClass: ["probox_content"],
                      attrs: { scrollY: "true" },
                    },
                    [
                      _vm._l(_vm.prolist, function (item, idx) {
                        return _c("block", { key: item.id }, [
                          item.type == "shop"
                            ? _c(
                                "view",
                                {
                                  staticClass: ["probox_content-item"],
                                  attrs: {
                                    dataUrl:
                                      "/pages/shop/product?id=" + item.id,
                                  },
                                  on: { click: _vm.gotourl },
                                },
                                [
                                  _c("u-image", {
                                    staticClass: ["probox_content-item-img"],
                                    attrs: { src: item.pic },
                                  }),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["probox_content-item-info"],
                                    },
                                    [
                                      _c(
                                        "u-text",
                                        {
                                          staticClass: [
                                            "probox_content-item-name",
                                          ],
                                          appendAsTree: true,
                                          attrs: { append: "tree" },
                                        },
                                        [_vm._v(_vm._s(item.name))]
                                      ),
                                      _c(
                                        "u-text",
                                        {
                                          staticClass: [
                                            "probox_content-item-sales",
                                          ],
                                          appendAsTree: true,
                                          attrs: { append: "tree" },
                                        },
                                        [_vm._v(_vm._s(item.sales) + "人购买")]
                                      ),
                                      _c(
                                        "u-text",
                                        {
                                          staticClass: [
                                            "probox_content-item-price",
                                          ],
                                          appendAsTree: true,
                                          attrs: { append: "tree" },
                                        },
                                        [_vm._v("￥" + _vm._s(item.sell_price))]
                                      ),
                                    ]
                                  ),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["probox_content-item-btn"],
                                    },
                                    [
                                      _c(
                                        "u-text",
                                        {
                                          staticClass: [
                                            "probox_content-item-btn-txt",
                                          ],
                                          appendAsTree: true,
                                          attrs: { append: "tree" },
                                        },
                                        [_vm._v("立即抢购")]
                                      ),
                                    ]
                                  ),
                                ],
                                1
                              )
                            : _vm._e(),
                          item.type == "gift_bag"
                            ? _c(
                                "view",
                                {
                                  staticClass: ["probox_content-item"],
                                  attrs: {
                                    dataUrl:
                                      "/pagesA/giftbag/detail?id=" +
                                      item.id +
                                      "&gbid=" +
                                      item.gbid +
                                      "&bid=" +
                                      item.bid,
                                  },
                                  on: { click: _vm.gotourl },
                                },
                                [
                                  _c("u-image", {
                                    staticClass: ["probox_content-item-img"],
                                    attrs: { src: item.pic },
                                  }),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["probox_content-item-info"],
                                      staticStyle: {
                                        overflow: "hidden",
                                        display: "block",
                                      },
                                    },
                                    [
                                      _c(
                                        "u-text",
                                        {
                                          staticClass: [
                                            "probox_content-item-name",
                                          ],
                                          appendAsTree: true,
                                          attrs: { append: "tree" },
                                        },
                                        [
                                          _vm._v(
                                            _vm._s(idx + 1) +
                                              "、 " +
                                              _vm._s(item.name)
                                          ),
                                        ]
                                      ),
                                      _c(
                                        "view",
                                        {
                                          staticClass: [
                                            "probox_content-item-price",
                                          ],
                                          staticStyle: {
                                            flexDirection: "unset",
                                            display: "block",
                                            lineHeight: "60rpx",
                                            height: "60rpx",
                                            overflow: "hidden",
                                          },
                                        },
                                        [
                                          _c("u-text", [
                                            _vm._v(
                                              "￥" + _vm._s(item.sell_price)
                                            ),
                                          ]),
                                          _c(
                                            "view",
                                            { staticClass: ["gbdesc"] },
                                            [_c("u-text", [_vm._v("详情")])]
                                          ),
                                        ]
                                      ),
                                      item.shortdesc
                                        ? _c(
                                            "u-text",
                                            {
                                              staticClass: ["gbshortdesc"],
                                              appendAsTree: true,
                                              attrs: { append: "tree" },
                                            },
                                            [_vm._v(_vm._s(item.shortdesc))]
                                          )
                                        : _vm._e(),
                                    ]
                                  ),
                                ],
                                1
                              )
                            : _vm._e(),
                        ])
                      }),
                      _vm.prolist &&
                      _vm.prolist[0] &&
                      _vm.prolist[0]["type"] == "gift_bag"
                        ? _c("block", [
                            _c("view", {
                              staticClass: ["notabbarbot"],
                              staticStyle: {
                                width: "100%",
                                height: "110rpx",
                                boxSizing: "content-box",
                              },
                            }),
                            _c(
                              "view",
                              {
                                staticClass: ["bottombar", "flex-row"],
                                class:
                                  _vm.menuindex > -1
                                    ? "tabbarbot"
                                    : "notabbarbot",
                              },
                              [
                                _c(
                                  "view",
                                  {
                                    staticStyle: {
                                      textAlign: "center",
                                      lineHeight: "100%",
                                      width: "50%",
                                    },
                                  },
                                  [
                                    _vm.prolist[0]["pirce"] > 0
                                      ? _c(
                                          "u-text",
                                          {
                                            appendAsTree: true,
                                            attrs: { append: "tree" },
                                          },
                                          [
                                            _vm._v(
                                              "价格：￥" +
                                                _vm._s(_vm.prolist[0]["pirce"])
                                            ),
                                          ]
                                        )
                                      : _c(
                                          "u-text",
                                          {
                                            appendAsTree: true,
                                            attrs: { append: "tree" },
                                          },
                                          [_vm._v("价格：免费")]
                                        ),
                                  ]
                                ),
                                _c(
                                  "view",
                                  {
                                    staticClass: ["tobuy"],
                                    style: { margin: "0 auto" },
                                    attrs: {
                                      dataUrl:
                                        "/pagesA/giftbag/buy?gbid=" +
                                        _vm.prolist[0]["gbid"] +
                                        "&num=1&bid=" +
                                        _vm.prolist[0]["bid"],
                                    },
                                    on: { click: _vm.goto },
                                  },
                                  [
                                    _c(
                                      "u-text",
                                      {
                                        appendAsTree: true,
                                        attrs: { append: "tree" },
                                      },
                                      [_vm._v("立即领取")]
                                    ),
                                  ]
                                ),
                              ]
                            ),
                          ])
                        : _vm._e(),
                    ],
                    2
                  ),
                ],
                1
              )
            : _vm._e(),
          _vm.countMmainStatus
            ? _c(
                "view",
                {
                  staticClass: ["count-main"],
                  on: { click: _vm.openPopupShow },
                },
                [
                  _c("view", { staticClass: ["postions-view"] }, [
                    _c("view", {
                      staticClass: ["class1"],
                      style: {
                        background:
                          "conic-gradient(#f06e34 " +
                          _vm.currentValue +
                          "%, " +
                          _vm.inactiveColor +
                          " " +
                          _vm.currentValue +
                          "% 100%)",
                      },
                    }),
                    _c(
                      "view",
                      { staticClass: ["circle"] },
                      [
                        _vm.countTimeShow
                          ? _c("block", [
                              _vm.countTextShow
                                ? _c(
                                    "view",
                                    { staticClass: ["time-num-view"] },
                                    [
                                      _c("u-image", {
                                        staticStyle: {
                                          width: "76rpx",
                                          height: "76rpx",
                                        },
                                        attrs: {
                                          src:
                                            _vm.pre_url +
                                            "/static/img/gift.png",
                                        },
                                      }),
                                    ],
                                    1
                                  )
                                : _c("view", { staticClass: ["text-tips"] }, [
                                    _c("view", [
                                      _c("u-text", [_vm._v("奖励")]),
                                    ]),
                                    _c("view", [
                                      _c("u-text", [_vm._v("已获得")]),
                                    ]),
                                  ]),
                            ])
                          : _vm._e(),
                      ],
                      1
                    ),
                    _c("view", {
                      staticClass: ["circle1"],
                      style: { background: _vm.t("color1") },
                    }),
                    _c(
                      "view",
                      {
                        staticClass: ["circle2"],
                        style: {
                          transform:
                            "translateX(-50%) rotate(" +
                            _vm.currentValue * 3.6 +
                            "deg)",
                        },
                      },
                      [
                        _c("view", {
                          staticClass: ["circle2-r"],
                          style: { background: _vm.t("color1") },
                        }),
                      ]
                    ),
                  ]),
                ]
              )
            : _vm._e(),
          _vm.popupShow
            ? _c("block", [
                _c(
                  "view",
                  {
                    staticClass: [
                      "give-coupon",
                      "flex-x-center",
                      "flex-y-center",
                    ],
                  },
                  [
                    _c(
                      "view",
                      { staticClass: ["coupon-block"] },
                      [
                        _c("u-image", {
                          staticStyle: { width: "630rpx", height: "330rpx" },
                          attrs: {
                            src:
                              _vm.pre_url +
                              (_vm.only_show == 1
                                ? "/static/img/coupon-top2.png"
                                : "/static/img/coupon-top.png"),
                          },
                        }),
                        _c(
                          "view",
                          {
                            staticClass: [
                              "coupon-del",
                              "flex-x-center",
                              "flex-y-center",
                            ],
                            attrs: { dataUrl: _vm.give_coupon_close_url },
                            on: { click: _vm.give_coupon_close },
                          },
                          [
                            _c("u-image", {
                              attrs: {
                                src: _vm.pre_url + "/static/img/coupon-del.png",
                              },
                            }),
                          ],
                          1
                        ),
                        _c(
                          "view",
                          {
                            staticClass: [
                              "flex",
                              "flex-x-center",
                              "flex-y-center",
                            ],
                          },
                          [
                            _c("view", { staticClass: ["coupon-info"] }, [
                              _c(
                                "view",
                                {
                                  staticClass: ["flex-x-center", "coupon-get"],
                                  staticStyle: { textAlign: "center" },
                                },
                                [
                                  _c("u-text", [
                                    _vm._v(_vm._s(_vm.tispTextReward)),
                                  ]),
                                ]
                              ),
                              _c(
                                "view",
                                {
                                  staticStyle: {
                                    background: "#f5f5f5",
                                    padding: "10rpx 0",
                                    maxHeight: "600rpx",
                                    overflowY: "scroll",
                                  },
                                },
                                _vm._l(
                                  _vm.give_reward_list,
                                  function (item, index) {
                                    return _c("block", { key: item.id }, [
                                      _c(
                                        "view",
                                        { staticClass: ["coupon-coupon"] },
                                        [
                                          _c("view", {
                                            class:
                                              item.type == 1
                                                ? "pt_img1"
                                                : "pt_img2",
                                          }),
                                          _c(
                                            "view",
                                            {
                                              staticClass: ["pt_left"],
                                              class:
                                                item.type == 1 ? "" : "bg2",
                                            },
                                            [
                                              _c(
                                                "view",
                                                { staticClass: ["f1"] },
                                                [
                                                  _c("u-text", [
                                                    _vm._v(_vm._s(item.value)),
                                                  ]),
                                                ]
                                              ),
                                            ]
                                          ),
                                          _c(
                                            "view",
                                            { staticClass: ["pt_right"] },
                                            [
                                              _c(
                                                "view",
                                                { staticClass: ["f1"] },
                                                [
                                                  _c(
                                                    "view",
                                                    { staticClass: ["t1"] },
                                                    [
                                                      _c("u-text", [
                                                        _vm._v(
                                                          _vm._s(item.title)
                                                        ),
                                                      ]),
                                                    ]
                                                  ),
                                                  item.sec_title
                                                    ? _c(
                                                        "view",
                                                        { staticClass: ["t2"] },
                                                        [
                                                          _c("u-text", [
                                                            _vm._v(
                                                              _vm._s(
                                                                item.sec_title
                                                              )
                                                            ),
                                                          ]),
                                                        ]
                                                      )
                                                    : _vm._e(),
                                                ]
                                              ),
                                            ]
                                          ),
                                        ]
                                      ),
                                    ])
                                  }
                                ),
                                1
                              ),
                              _vm.only_show == 0
                                ? _c(
                                    "view",
                                    {
                                      staticClass: [
                                        "flex-x-center",
                                        "coupon-btn",
                                      ],
                                      staticStyle: { textAlign: "center" },
                                      attrs: {
                                        dataUrl: "/pages/my/usercenter",
                                      },
                                      on: { click: _vm.goto },
                                    },
                                    [_c("u-text", [_vm._v("前往查看")])]
                                  )
                                : _vm._e(),
                            ]),
                          ]
                        ),
                      ],
                      1
                    ),
                  ]
                ),
              ])
            : _vm._e(),
          _vm.shortvideoStyle
            ? _c(
                "view",
                {
                  staticClass: [
                    "count-main-info",
                    "flex",
                    "flex-y-center",
                    "flex-row",
                  ],
                  style: { top: _vm.gobacktopHeight + 38 + "px" },
                  attrs: {
                    dataUrl:
                      _vm.videoDataList[_vm._videoDataIndex].bid == 0
                        ? "/pages/index/index"
                        : "/pages/business/index?id=" +
                          _vm.videoDataList[_vm._videoDataIndex].bid,
                  },
                  on: { click: _vm.gotourl },
                },
                [
                  _c(
                    "view",
                    { staticClass: ["head-portrait"] },
                    [
                      _c("u-image", {
                        attrs: {
                          src: _vm.videoDataList[_vm._videoDataIndex].logo,
                        },
                      }),
                    ],
                    1
                  ),
                  _c(
                    "view",
                    { staticClass: ["info-view", "flex", "flex-col"] },
                    [
                      _c("view", { staticClass: ["info-view-title"] }, [
                        _c("u-text", [_vm._v(_vm._s(_vm.binfo.name))]),
                      ]),
                      _c("view", { staticClass: ["info-view-zan"] }, [
                        _c("u-text", [
                          _vm._v(
                            _vm._s(
                              _vm.videoDataList[_vm._videoDataIndex].zan_num
                            ) + "人点赞"
                          ),
                        ]),
                      ]),
                    ]
                  ),
                ]
              )
            : _vm._e(),
          _vm.shortvideoStyle
            ? _c(
                "view",
                { staticClass: ["comment-rotation-view"] },
                [
                  _c(
                    "swiper",
                    {
                      staticStyle: { height: "120rpx" },
                      attrs: {
                        autoplay: true,
                        interval: 5000,
                        vertical: true,
                        displayMultipleItems: 2,
                        circular: true,
                      },
                    },
                    _vm._l(_vm.commentlist, function (item, index) {
                      return _c(
                        "swiper-item",
                        {
                          staticClass: ["comment-swiper-item"],
                          on: { click: _vm.commentClick },
                        },
                        [
                          _c(
                            "view",
                            {
                              staticClass: [
                                "comment-options",
                                "flex",
                                "flex-y-center",
                                "flex-row",
                              ],
                            },
                            [
                              _c("view", { staticClass: ["nick-text"] }, [
                                _c("u-text", [
                                  _vm._v(
                                    _vm._s(
                                      item.nickname.replace(/^.{2}/, "***")
                                    ) + "："
                                  ),
                                ]),
                              ]),
                              _c(
                                "view",
                                { staticClass: ["comment-text"] },
                                _vm._l(item.content, function (con) {
                                  return _c(
                                    "block",
                                    [
                                      con.type == "text"
                                        ? _c(
                                            "view",
                                            {
                                              staticClass: [
                                                "comment-text-view",
                                              ],
                                            },
                                            [
                                              _c("u-text", [
                                                _vm._v(_vm._s(con.content)),
                                              ]),
                                            ]
                                          )
                                        : _vm._e(),
                                      con.type == "image"
                                        ? _c("u-image", {
                                            staticClass: ["plcontent-image"],
                                            attrs: { src: con.content },
                                          })
                                        : _vm._e(),
                                    ],
                                    1
                                  )
                                }),
                                1
                              ),
                            ]
                          ),
                        ]
                      )
                    }),
                    1
                  ),
                ],
                1
              )
            : _vm._e(),
          _vm.shortvideoStyle
            ? _c("view", { staticClass: ["page-but-view", "flex"] }, [
                _c("view", { staticClass: ["but-options-top", "flex"] }, [
                  _c(
                    "view",
                    {
                      staticClass: ["flex", "but-top"],
                      on: { click: _vm.gobackhome },
                    },
                    [
                      _c("u-image", {
                        attrs: {
                          src:
                            _vm.pre_url + "/static/img/shortvideo/shouye.png",
                        },
                      }),
                      _c("u-text", [_vm._v("首页")]),
                    ],
                    1
                  ),
                  _c(
                    "view",
                    {
                      staticClass: ["flex", "but-top"],
                      attrs: {
                        dataUrl:
                          "tel::" + _vm.videoDataList[_vm._videoDataIndex].tel,
                      },
                      on: { click: _vm.goto },
                    },
                    [
                      _c("u-image", {
                        attrs: {
                          src:
                            _vm.pre_url + "/static/img/shortvideo/dianhua.png",
                        },
                      }),
                      _c("u-text", [_vm._v("客服")]),
                    ],
                    1
                  ),
                ]),
                _c(
                  "view",
                  {
                    staticClass: [
                      "but-options-view",
                      "flex",
                      "flex-y-center",
                      "invitation-class",
                    ],
                    style: {
                      width:
                        _vm.videoDataList[_vm._videoDataIndex].pronum > 0
                          ? ""
                          : "470rpx",
                    },
                    on: { click: _vm.shareClick },
                  },
                  [
                    _c("u-image", {
                      attrs: {
                        src:
                          _vm.pre_url +
                          "/static/img/shortvideo/fenxianglianjie.png",
                      },
                    }),
                    _c("u-text", [_vm._v("邀请好友")]),
                  ],
                  1
                ),
                _vm.videoDataList[_vm._videoDataIndex].pronum > 0
                  ? _c(
                      "view",
                      {
                        staticClass: [
                          "but-options-view",
                          "flex",
                          "flex-y-center",
                          "flash-sale-class",
                        ],
                        on: { click: _vm.proboxClick },
                      },
                      [
                        _c("u-image", {
                          attrs: {
                            src:
                              _vm.pre_url +
                              "/static/img/shortvideo/gouwuche.png",
                          },
                        }),
                        _c("u-text", [_vm._v("立即抢购")]),
                      ],
                      1
                    )
                  : _vm._e(),
              ])
            : _vm._e(),
        ],
        1
      )
    : _vm._e()
}
var recyclableRender = false
var staticRenderFns = [
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("view", { staticClass: ["nocss", "bottomshare_title"] }, [
      _c("u-text", [_vm._v("分享")]),
    ])
  },
]
render._withStripped = true



/***/ }),
/* 8 */
/*!**************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/loading/loading.vue ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loading.vue?vue&type=template&id=e4cdeb04& */ 9);\n/* harmony import */ var _loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./loading.vue?vue&type=script&lang=js& */ 11);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 15);\n\nvar renderjs\n\n\nfunction injectStyles (context) {\n  \n  if(!this.options.style){\n          this.options.style = {}\n      }\n      if(Vue.prototype.__merge_style && Vue.prototype.__$appStyle__){\n        Vue.prototype.__merge_style(Vue.prototype.__$appStyle__, this.options.style)\n      }\n      if(Vue.prototype.__merge_style){\n                Vue.prototype.__merge_style(__webpack_require__(/*! ./loading.vue?vue&type=style&index=0&lang=css& */ 13).default, this.options.style)\n            }else{\n                Object.assign(this.options.style,__webpack_require__(/*! ./loading.vue?vue&type=style&index=0&lang=css& */ 13).default)\n            }\n\n}\n\n/* normalize component */\n\nvar component = Object(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  \"1c0efdd1\",\n  false,\n  _loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ninjectStyles.call(component)\ncomponent.options.__file = \"components/loading/loading.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBb0g7QUFDcEg7QUFDMkQ7QUFDTDtBQUN0RDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRDQUE0QyxtQkFBTyxDQUFDLHdEQUFnRDtBQUNwRyxhQUFhO0FBQ2IsaURBQWlELG1CQUFPLENBQUMsd0RBQWdEO0FBQ3pHOztBQUVBOztBQUVBO0FBQ29MO0FBQ3BMLGdCQUFnQiwyTEFBVTtBQUMxQixFQUFFLDZFQUFNO0FBQ1IsRUFBRSxrRkFBTTtBQUNSLEVBQUUsMkZBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsc0ZBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ0E7QUFDZSxnRiIsImZpbGUiOiI4LmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgcmVuZGVyLCBzdGF0aWNSZW5kZXJGbnMsIHJlY3ljbGFibGVSZW5kZXIsIGNvbXBvbmVudHMgfSBmcm9tIFwiLi9sb2FkaW5nLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1lNGNkZWIwNCZcIlxudmFyIHJlbmRlcmpzXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL2xvYWRpbmcudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJlwiXG5leHBvcnQgKiBmcm9tIFwiLi9sb2FkaW5nLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIlxuZnVuY3Rpb24gaW5qZWN0U3R5bGVzIChjb250ZXh0KSB7XG4gIFxuICBpZighdGhpcy5vcHRpb25zLnN0eWxlKXtcbiAgICAgICAgICB0aGlzLm9wdGlvbnMuc3R5bGUgPSB7fVxuICAgICAgfVxuICAgICAgaWYoVnVlLnByb3RvdHlwZS5fX21lcmdlX3N0eWxlICYmIFZ1ZS5wcm90b3R5cGUuX18kYXBwU3R5bGVfXyl7XG4gICAgICAgIFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZShWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18sIHRoaXMub3B0aW9ucy5zdHlsZSlcbiAgICAgIH1cbiAgICAgIGlmKFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZSl7XG4gICAgICAgICAgICAgICAgVnVlLnByb3RvdHlwZS5fX21lcmdlX3N0eWxlKHJlcXVpcmUoXCIuL2xvYWRpbmcudnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmbGFuZz1jc3MmXCIpLmRlZmF1bHQsIHRoaXMub3B0aW9ucy5zdHlsZSlcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIE9iamVjdC5hc3NpZ24odGhpcy5vcHRpb25zLnN0eWxlLHJlcXVpcmUoXCIuL2xvYWRpbmcudnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmbGFuZz1jc3MmXCIpLmRlZmF1bHQpXG4gICAgICAgICAgICB9XG5cbn1cblxuLyogbm9ybWFsaXplIGNvbXBvbmVudCAqL1xuaW1wb3J0IG5vcm1hbGl6ZXIgZnJvbSBcIiEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvcnVudGltZS9jb21wb25lbnROb3JtYWxpemVyLmpzXCJcbnZhciBjb21wb25lbnQgPSBub3JtYWxpemVyKFxuICBzY3JpcHQsXG4gIHJlbmRlcixcbiAgc3RhdGljUmVuZGVyRm5zLFxuICBmYWxzZSxcbiAgbnVsbCxcbiAgbnVsbCxcbiAgXCIxYzBlZmRkMVwiLFxuICBmYWxzZSxcbiAgY29tcG9uZW50cyxcbiAgcmVuZGVyanNcbilcblxuaW5qZWN0U3R5bGVzLmNhbGwoY29tcG9uZW50KVxuY29tcG9uZW50Lm9wdGlvbnMuX19maWxlID0gXCJjb21wb25lbnRzL2xvYWRpbmcvbG9hZGluZy52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///8\n");

/***/ }),
/* 9 */
/*!*********************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/loading/loading.vue?vue&type=template&id=e4cdeb04& ***!
  \*********************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./loading.vue?vue&type=template&id=e4cdeb04& */ 10);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_template_id_e4cdeb04___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 10 */
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/loading/loading.vue?vue&type=template&id=e4cdeb04& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    { staticClass: ["loading-wrap"], style: _vm.loadstyle },
    [
      _c("u-image", {
        staticClass: ["loading-img"],
        attrs: {
          src: _vm.pre_url + "/upload/loading/icon_" + _vm.aid + ".png",
        },
      }),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 11 */
/*!***************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/loading/loading.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib??ref--5-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./loading.vue?vue&type=script&lang=js& */ 12);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQXlkLENBQWdCLHFmQUFHLEVBQUMiLCJmaWxlIjoiMTEuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbW9kIGZyb20gXCItIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/cmVmLS01LTAhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXIvaW5kZXguanM/P3JlZi0tNS0xIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vbG9hZGluZy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCI7IGV4cG9ydCBkZWZhdWx0IG1vZDsgZXhwb3J0ICogZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9yZWYtLTUtMCEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlci9pbmRleC5qcz8/cmVmLS01LTEhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3Z1ZS1sb2FkZXIvbGliL2luZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9sb2FkaW5nLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///11\n");

/***/ }),
/* 12 */
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--5-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/loading/loading.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\n//\n//\n//\n//\n//\nvar _default = {\n  data: function data() {\n    return {\n      aid: getApp().globalData.aid,\n      pre_url: getApp().globalData.pre_url\n    };\n  },\n  props: {\n    loadstyle: {\n      default: ''\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tcG9uZW50cy9sb2FkaW5nL2xvYWRpbmcudnVlIl0sIm5hbWVzIjpbImRhdGEiLCJhaWQiLCJwcmVfdXJsIiwicHJvcHMiLCJsb2Fkc3R5bGUiLCJkZWZhdWx0Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztlQU1BO0VBQ0FBO0lBQ0E7TUFDQUM7TUFDQUM7SUFDQTtFQUNBO0VBQ0FDO0lBQ0FDO01BQUFDO0lBQUE7RUFDQTtBQUNBO0FBQUEiLCJmaWxlIjoiMTIuanMiLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XHJcblx0PHZpZXcgY2xhc3M9XCJsb2FkaW5nLXdyYXBcIiA6c3R5bGU9XCJsb2Fkc3R5bGVcIj5cclxuXHRcdDxpbWFnZSAgY2xhc3M9XCJsb2FkaW5nLWltZ1wiIDpzcmM9XCJwcmVfdXJsKycvdXBsb2FkL2xvYWRpbmcvaWNvbl8nK2FpZCsnLnBuZydcIj48L2ltYWdlPlxyXG5cdDwvdmlldz5cclxuPC90ZW1wbGF0ZT5cclxuPHNjcmlwdD5cclxuXHRleHBvcnQgZGVmYXVsdCB7XHJcblx0XHRkYXRhKCl7XHJcblx0XHRcdHJldHVybiB7XHJcblx0XHRcdFx0YWlkOmdldEFwcCgpLmdsb2JhbERhdGEuYWlkLFxyXG5cdFx0XHRcdHByZV91cmw6Z2V0QXBwKCkuZ2xvYmFsRGF0YS5wcmVfdXJsXHJcblx0XHRcdH1cclxuXHRcdH0sXHJcblx0XHRwcm9wczoge1xyXG5cdFx0XHRsb2Fkc3R5bGU6e2RlZmF1bHQ6Jyd9XHJcblx0XHR9XHJcblx0fVxyXG48L3NjcmlwdD5cclxuPHN0eWxlPlxyXG4ubG9hZGluZy13cmFwIHtwb3NpdGlvbjogZml4ZWQ7d2lkdGg6IDY0cnB4O2hlaWdodDogNjRycHg7bGVmdDogNTAlO3RvcDogMzglO3otaW5kZXg6IDk5OTk5O3RleHQtYWxpZ246IGNlbnRlcjttYXJnaW4tbGVmdDogLTMycnB4O2JvcmRlci1yYWRpdXM6IDM1cnB4O31cclxuLmxvYWRpbmctaW1nIHt3aWR0aDogNjRycHg7aGVpZ2h0OiA2NHJweDtwb3NpdGlvbjogYWJzb2x1dGU7YW5pbWF0aW9uOiBsb2FkaW5nIDAuOHMgbGluZWFyIDBzIGluZmluaXRlO2xlZnQ6IDA7dG9wOiAwO31cclxuLmxvYWRpbmctaW1nMCB7d2lkdGg6IDY0cnB4O2hlaWdodDogNjRycHg7cG9zaXRpb246IGFic29sdXRlO2FuaW1hdGlvbjogbG9hZGluZyAwLjhzIGxpbmVhciAwcyBpbmZpbml0ZTtsZWZ0OiAwO3RvcDogMDt9XHJcbi5sb2FkaW5nLWltZzEge3dpZHRoOiA2NHJweDtoZWlnaHQ6IDY0cnB4O3Bvc2l0aW9uOiBhYnNvbHV0ZTthbmltYXRpb246IGxvYWRpbmcgMC44cyBlYXNlIDBzIGluZmluaXRlO2xlZnQ6IDA7dG9wOiAwO31cclxuQGtleWZyYW1lcyBsb2FkaW5nIHswJSB7dHJhbnNmb3JtOiByb3RhdGUoMCk7fTEwMCUge3RyYW5zZm9ybTogcm90YXRlKDM2MGRlZyk7fX1cclxuQC13ZWJraXQta2V5ZnJhbWVzIGxvYWRpbmcgezAlIHt0cmFuc2Zvcm06IHJvdGF0ZSgwKTt9MTAwJSB7dHJhbnNmb3JtOiByb3RhdGUoMzYwZGVnKTt9fVxyXG48L3N0eWxlPiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///12\n");

/***/ }),
/* 13 */
/*!***********************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/loading/loading.vue?vue&type=style&index=0&lang=css& ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--10-oneOf-0-2!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./loading.vue?vue&type=style&index=0&lang=css& */ 14);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_loading_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 14 */
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!./node_modules/postcss-loader/src??ref--10-oneOf-0-2!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/loading/loading.vue?vue&type=style&index=0&lang=css& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = {
  "loading-wrap": {
    "position": "fixed",
    "width": "64rpx",
    "height": "64rpx",
    "left": 50,
    "top": 38,
    "zIndex": 99999,
    "textAlign": "center",
    "marginLeft": "-32rpx",
    "borderRadius": "35rpx"
  },
  "loading-img": {
    "width": "64rpx",
    "height": "64rpx",
    "position": "absolute",
    "animation": "loading 0.8s linear 0s infinite",
    "left": 0,
    "top": 0
  },
  "loading-img0": {
    "width": "64rpx",
    "height": "64rpx",
    "position": "absolute",
    "animation": "loading 0.8s linear 0s infinite",
    "left": 0,
    "top": 0
  },
  "loading-img1": {
    "width": "64rpx",
    "height": "64rpx",
    "position": "absolute",
    "animation": "loading 0.8s ease 0s infinite",
    "left": 0,
    "top": 0
  },
  "@VERSION": 2
}

/***/ }),
/* 15 */
/*!**********************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js ***!
  \**********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return normalizeComponent; });
/* globals __VUE_SSR_CONTEXT__ */

// IMPORTANT: Do NOT use ES2015 features in this file (except for modules).
// This module is a runtime utility for cleaner component module output and will
// be included in the final webpack user bundle.

function normalizeComponent (
  scriptExports,
  render,
  staticRenderFns,
  functionalTemplate,
  injectStyles,
  scopeId,
  moduleIdentifier, /* server only */
  shadowMode, /* vue-cli only */
  components, // fixed by xxxxxx auto components
  renderjs // fixed by xxxxxx renderjs
) {
  // Vue.extend constructor export interop
  var options = typeof scriptExports === 'function'
    ? scriptExports.options
    : scriptExports

  // fixed by xxxxxx auto components
  if (components) {
    if (!options.components) {
      options.components = {}
    }
    var hasOwn = Object.prototype.hasOwnProperty
    for (var name in components) {
      if (hasOwn.call(components, name) && !hasOwn.call(options.components, name)) {
        options.components[name] = components[name]
      }
    }
  }
  // fixed by xxxxxx renderjs
  if (renderjs) {
    if(typeof renderjs.beforeCreate === 'function'){
			renderjs.beforeCreate = [renderjs.beforeCreate]
		}
    (renderjs.beforeCreate || (renderjs.beforeCreate = [])).unshift(function() {
      this[renderjs.__module] = this
    });
    (options.mixins || (options.mixins = [])).push(renderjs)
  }

  // render functions
  if (render) {
    options.render = render
    options.staticRenderFns = staticRenderFns
    options._compiled = true
  }

  // functional template
  if (functionalTemplate) {
    options.functional = true
  }

  // scopedId
  if (scopeId) {
    options._scopeId = 'data-v-' + scopeId
  }

  var hook
  if (moduleIdentifier) { // server build
    hook = function (context) {
      // 2.3 injection
      context =
        context || // cached call
        (this.$vnode && this.$vnode.ssrContext) || // stateful
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) // functional
      // 2.2 with runInNewContext: true
      if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
        context = __VUE_SSR_CONTEXT__
      }
      // inject component styles
      if (injectStyles) {
        injectStyles.call(this, context)
      }
      // register component module identifier for async chunk inferrence
      if (context && context._registeredComponents) {
        context._registeredComponents.add(moduleIdentifier)
      }
    }
    // used by ssr in case component is cached and beforeCreate
    // never gets called
    options._ssrRegister = hook
  } else if (injectStyles) {
    hook = shadowMode
      ? function () { injectStyles.call(this, this.$root.$options.shadowRoot) }
      : injectStyles
  }

  if (hook) {
    if (options.functional) {
      // for template-only hot-reload because in that case the render fn doesn't
      // go through the normalizer
      options._injectStyles = hook
      // register for functioal component in vue file
      var originalRender = options.render
      options.render = function renderWithStyleInjection (h, context) {
        hook.call(context)
        return originalRender(h, context)
      }
    } else {
      // inject component registration as beforeCreate hook
      var existing = options.beforeCreate
      options.beforeCreate = existing
        ? [].concat(existing, hook)
        : [hook]
    }
  }

  return {
    exports: scriptExports,
    options: options
  }
}


/***/ }),
/* 16 */
/*!******************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dp-tabbar.vue?vue&type=template&id=bf0a1df8&scoped=true& */ 17);\n/* harmony import */ var _dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dp-tabbar.vue?vue&type=script&lang=js& */ 19);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 15);\n\nvar renderjs\n\n\nfunction injectStyles (context) {\n  \n  if(!this.options.style){\n          this.options.style = {}\n      }\n      if(Vue.prototype.__merge_style && Vue.prototype.__$appStyle__){\n        Vue.prototype.__merge_style(Vue.prototype.__$appStyle__, this.options.style)\n      }\n      if(Vue.prototype.__merge_style){\n                Vue.prototype.__merge_style(__webpack_require__(/*! ./dp-tabbar.vue?vue&type=style&index=0&id=bf0a1df8&scoped=true&lang=css& */ 22).default, this.options.style)\n            }else{\n                Object.assign(this.options.style,__webpack_require__(/*! ./dp-tabbar.vue?vue&type=style&index=0&id=bf0a1df8&scoped=true&lang=css& */ 22).default)\n            }\n\n}\n\n/* normalize component */\n\nvar component = Object(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  \"bf0a1df8\",\n  \"5ea97397\",\n  false,\n  _dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ninjectStyles.call(component)\ncomponent.options.__file = \"components/dp-tabbar/dp-tabbar.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBa0k7QUFDbEk7QUFDNkQ7QUFDTDtBQUN4RDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRDQUE0QyxtQkFBTyxDQUFDLGtGQUEwRTtBQUM5SCxhQUFhO0FBQ2IsaURBQWlELG1CQUFPLENBQUMsa0ZBQTBFO0FBQ25JOztBQUVBOztBQUVBO0FBQ29MO0FBQ3BMLGdCQUFnQiwyTEFBVTtBQUMxQixFQUFFLCtFQUFNO0FBQ1IsRUFBRSxnR0FBTTtBQUNSLEVBQUUseUdBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsb0dBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ0E7QUFDZSxnRiIsImZpbGUiOiIxNi5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzIH0gZnJvbSBcIi4vZHAtdGFiYmFyLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1iZjBhMWRmOCZzY29wZWQ9dHJ1ZSZcIlxudmFyIHJlbmRlcmpzXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL2RwLXRhYmJhci52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCJcbmV4cG9ydCAqIGZyb20gXCIuL2RwLXRhYmJhci52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCJcbmZ1bmN0aW9uIGluamVjdFN0eWxlcyAoY29udGV4dCkge1xuICBcbiAgaWYoIXRoaXMub3B0aW9ucy5zdHlsZSl7XG4gICAgICAgICAgdGhpcy5vcHRpb25zLnN0eWxlID0ge31cbiAgICAgIH1cbiAgICAgIGlmKFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZSAmJiBWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18pe1xuICAgICAgICBWdWUucHJvdG90eXBlLl9fbWVyZ2Vfc3R5bGUoVnVlLnByb3RvdHlwZS5fXyRhcHBTdHlsZV9fLCB0aGlzLm9wdGlvbnMuc3R5bGUpXG4gICAgICB9XG4gICAgICBpZihWdWUucHJvdG90eXBlLl9fbWVyZ2Vfc3R5bGUpe1xuICAgICAgICAgICAgICAgIFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZShyZXF1aXJlKFwiLi9kcC10YWJiYXIudnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmaWQ9YmYwYTFkZjgmc2NvcGVkPXRydWUmbGFuZz1jc3MmXCIpLmRlZmF1bHQsIHRoaXMub3B0aW9ucy5zdHlsZSlcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIE9iamVjdC5hc3NpZ24odGhpcy5vcHRpb25zLnN0eWxlLHJlcXVpcmUoXCIuL2RwLXRhYmJhci52dWU/dnVlJnR5cGU9c3R5bGUmaW5kZXg9MCZpZD1iZjBhMWRmOCZzY29wZWQ9dHJ1ZSZsYW5nPWNzcyZcIikuZGVmYXVsdClcbiAgICAgICAgICAgIH1cblxufVxuXG4vKiBub3JtYWxpemUgY29tcG9uZW50ICovXG5pbXBvcnQgbm9ybWFsaXplciBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9ydW50aW1lL2NvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBcImJmMGExZGY4XCIsXG4gIFwiNWVhOTczOTdcIixcbiAgZmFsc2UsXG4gIGNvbXBvbmVudHMsXG4gIHJlbmRlcmpzXG4pXG5cbmluamVjdFN0eWxlcy5jYWxsKGNvbXBvbmVudClcbmNvbXBvbmVudC5vcHRpb25zLl9fZmlsZSA9IFwiY29tcG9uZW50cy9kcC10YWJiYXIvZHAtdGFiYmFyLnZ1ZVwiXG5leHBvcnQgZGVmYXVsdCBjb21wb25lbnQuZXhwb3J0cyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///16\n");

/***/ }),
/* 17 */
/*!*************************************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue?vue&type=template&id=bf0a1df8&scoped=true& ***!
  \*************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./dp-tabbar.vue?vue&type=template&id=bf0a1df8&scoped=true& */ 18);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_template_id_bf0a1df8_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 18 */
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue?vue&type=template&id=bf0a1df8&scoped=true& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _vm.currentIndex > -1
    ? _c("view", [
        _vm.menudata.menustyle == 1 &&
        (_vm.menudata.list.length == 3 || _vm.menudata.list.length == 5)
          ? _c("view", { staticClass: ["dp-tabbar"] }, [
              _c("view", { staticClass: ["dp-tabbar-bot"] }),
              _vm.menudata.list.length == 5
                ? _c(
                    "view",
                    { staticClass: ["dp-tabbar-module"] },
                    [
                      _c("view", {
                        staticClass: ["dp-tabbar-cut"],
                        style: {
                          backgroundColor: _vm.menudata.backgroundColor,
                        },
                      }),
                      _c(
                        "view",
                        {
                          staticClass: ["dp-tabbar-sideL", "dp-tabbar-sideLP"],
                          style: {
                            backgroundColor: _vm.menudata.backgroundColor,
                          },
                        },
                        _vm._l(_vm.menudata.list, function (item, index) {
                          return index < 2
                            ? _c(
                                "view",
                                {
                                  key: item.id,
                                  staticClass: ["dp-tabbar-item"],
                                  attrs: {
                                    dataUrl: item.pagePath,
                                    dataIndex: index,
                                    dataOpentype:
                                      index != 0 && _vm.getplatform() == "baidu"
                                        ? ""
                                        : _vm.opentype,
                                  },
                                  on: { click: _vm.goto },
                                },
                                [
                                  _c(
                                    "view",
                                    { staticClass: ["dp-tabbar-image-box"] },
                                    [
                                      _vm.currentIndex === index
                                        ? _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: {
                                              src: item.selectedIconPath,
                                            },
                                          })
                                        : _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: { src: item.iconPath },
                                          }),
                                    ],
                                    1
                                  ),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["dp-tabbar-text"],
                                      style: { color: item.color },
                                    },
                                    [_c("u-text", [_vm._v(_vm._s(item.text))])]
                                  ),
                                ]
                              )
                            : _vm._e()
                        }),
                        0
                      ),
                      _vm._l(_vm.menudata.list, function (item, index) {
                        return index == 2
                          ? _c(
                              "view",
                              {
                                key: item.id,
                                staticClass: ["dp-tabbar-center"],
                                style:
                                  "background-image: radial-gradient(circle at top, rgba(0,0,0,0) 55rpx, " +
                                  _vm.menudata.backgroundColor +
                                  " 55rpx);",
                                attrs: {
                                  dataUrl: item.pagePath,
                                  dataIndex: index,
                                  dataOpentype:
                                    index != 0 && _vm.getplatform() == "baidu"
                                      ? ""
                                      : _vm.opentype,
                                },
                                on: { click: _vm.goto },
                              },
                              [
                                _c("u-image", {
                                  attrs: { src: item.iconPath },
                                }),
                                _c("view", { style: { color: item.color } }, [
                                  _c("u-text", [_vm._v(_vm._s(item.text))]),
                                ]),
                              ],
                              1
                            )
                          : _vm._e()
                      }),
                      _c(
                        "view",
                        {
                          staticClass: ["dp-tabbar-sideR", "dp-tabbar-sideRP"],
                          style: {
                            backgroundColor: _vm.menudata.backgroundColor,
                          },
                        },
                        _vm._l(_vm.menudata.list, function (item, index) {
                          return index >= 3
                            ? _c(
                                "view",
                                {
                                  key: item.id,
                                  staticClass: ["dp-tabbar-item"],
                                  attrs: {
                                    dataUrl: item.pagePath,
                                    dataIndex: index,
                                    dataOpentype:
                                      index != 0 && _vm.getplatform() == "baidu"
                                        ? ""
                                        : _vm.opentype,
                                  },
                                  on: { click: _vm.goto },
                                },
                                [
                                  _c(
                                    "view",
                                    { staticClass: ["dp-tabbar-image-box"] },
                                    [
                                      _vm.currentIndex === index
                                        ? _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: {
                                              src: item.selectedIconPath,
                                            },
                                          })
                                        : _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: { src: item.iconPath },
                                          }),
                                    ],
                                    1
                                  ),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["dp-tabbar-text"],
                                      style: { color: item.color },
                                    },
                                    [_c("u-text", [_vm._v(_vm._s(item.text))])]
                                  ),
                                ]
                              )
                            : _vm._e()
                        }),
                        0
                      ),
                    ],
                    2
                  )
                : _vm._e(),
              _vm.menudata.list.length == 3
                ? _c(
                    "view",
                    { staticClass: ["dp-tabbar-module"] },
                    [
                      _c("view", {
                        staticClass: ["dp-tabbar-cut"],
                        style: {
                          backgroundColor: _vm.menudata.backgroundColor,
                        },
                      }),
                      _c(
                        "view",
                        {
                          staticClass: ["dp-tabbar-sideL"],
                          style: {
                            backgroundColor: _vm.menudata.backgroundColor,
                          },
                        },
                        _vm._l(_vm.menudata.list, function (item, index) {
                          return index < 1
                            ? _c(
                                "view",
                                {
                                  key: item.id,
                                  staticClass: ["dp-tabbar-item"],
                                  attrs: {
                                    dataUrl: item.pagePath,
                                    dataIndex: index,
                                    dataOpentype:
                                      index != 0 && _vm.getplatform() == "baidu"
                                        ? ""
                                        : _vm.opentype,
                                  },
                                  on: { click: _vm.goto },
                                },
                                [
                                  _c(
                                    "view",
                                    { staticClass: ["dp-tabbar-image-box"] },
                                    [
                                      _vm.currentIndex === index
                                        ? _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: {
                                              src: item.selectedIconPath,
                                            },
                                          })
                                        : _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: { src: item.iconPath },
                                          }),
                                    ],
                                    1
                                  ),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["dp-tabbar-text"],
                                      style: { color: item.color },
                                    },
                                    [_c("u-text", [_vm._v(_vm._s(item.text))])]
                                  ),
                                ]
                              )
                            : _vm._e()
                        }),
                        0
                      ),
                      _vm._l(_vm.menudata.list, function (item, index) {
                        return index == 1
                          ? _c(
                              "view",
                              {
                                key: item.id,
                                staticClass: ["dp-tabbar-center"],
                                style:
                                  "background-image: radial-gradient(circle at top, rgba(0,0,0,0) 55rpx, " +
                                  _vm.menudata.backgroundColor +
                                  " 55rpx);",
                                attrs: {
                                  dataUrl: item.pagePath,
                                  dataIndex: index,
                                  dataOpentype:
                                    index != 0 && _vm.getplatform() == "baidu"
                                      ? ""
                                      : _vm.opentype,
                                },
                                on: { click: _vm.goto },
                              },
                              [
                                _c("u-image", {
                                  attrs: { src: item.iconPath },
                                }),
                                _c("view", { style: { color: item.color } }, [
                                  _c("u-text", [_vm._v(_vm._s(item.text))]),
                                ]),
                              ],
                              1
                            )
                          : _vm._e()
                      }),
                      _c(
                        "view",
                        {
                          staticClass: ["dp-tabbar-sideR"],
                          style: {
                            backgroundColor: _vm.menudata.backgroundColor,
                          },
                        },
                        _vm._l(_vm.menudata.list, function (item, index) {
                          return index >= 2
                            ? _c(
                                "view",
                                {
                                  key: item.id,
                                  staticClass: ["dp-tabbar-item"],
                                  attrs: {
                                    dataUrl: item.pagePath,
                                    dataIndex: index,
                                    dataOpentype:
                                      index != 0 && _vm.getplatform() == "baidu"
                                        ? ""
                                        : _vm.opentype,
                                  },
                                  on: { click: _vm.goto },
                                },
                                [
                                  _c(
                                    "view",
                                    { staticClass: ["dp-tabbar-image-box"] },
                                    [
                                      _vm.currentIndex === index
                                        ? _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: {
                                              src: item.selectedIconPath,
                                            },
                                          })
                                        : _c("u-image", {
                                            staticClass: ["dp-tabbar-icon"],
                                            attrs: { src: item.iconPath },
                                          }),
                                    ],
                                    1
                                  ),
                                  _c(
                                    "view",
                                    {
                                      staticClass: ["dp-tabbar-text"],
                                      style: { color: item.color },
                                    },
                                    [_c("u-text", [_vm._v(_vm._s(item.text))])]
                                  ),
                                ]
                              )
                            : _vm._e()
                        }),
                        0
                      ),
                    ],
                    2
                  )
                : _vm._e(),
            ])
          : _c("view", { staticClass: ["dp-tabbar"] }, [
              _c("view", { staticClass: ["dp-tabbar-bot"] }),
              _c(
                "view",
                {
                  staticClass: ["dp-tabbar-bar"],
                  style: { backgroundColor: _vm.menudata.backgroundColor },
                },
                _vm._l(_vm.menudata.list, function (item, index) {
                  return _c(
                    "view",
                    {
                      key: item.id,
                      staticClass: ["dp-tabbar-item"],
                      attrs: {
                        dataUrl: item.pagePath,
                        dataIndex: index,
                        dataOpentype:
                          index != 0 && _vm.getplatform() == "baidu"
                            ? ""
                            : _vm.opentype,
                      },
                      on: { click: _vm.goto },
                    },
                    [
                      _c(
                        "view",
                        { staticClass: ["dp-tabbar-image-box"] },
                        [
                          _vm.currentIndex === index
                            ? _c("u-image", {
                                staticClass: ["dp-tabbar-icon"],
                                attrs: { src: item.selectedIconPath },
                              })
                            : _c("u-image", {
                                staticClass: ["dp-tabbar-icon"],
                                attrs: { src: item.iconPath },
                              }),
                        ],
                        1
                      ),
                      _c(
                        "view",
                        {
                          staticClass: ["dp-tabbar-text"],
                          style: { color: item.color },
                        },
                        [_c("u-text", [_vm._v(_vm._s(item.text))])]
                      ),
                    ]
                  )
                }),
                0
              ),
            ]),
      ])
    : _vm._e()
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 19 */
/*!*******************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib??ref--5-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./dp-tabbar.vue?vue&type=script&lang=js& */ 20);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQTJkLENBQWdCLHVmQUFHLEVBQUMiLCJmaWxlIjoiMTkuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbW9kIGZyb20gXCItIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/cmVmLS01LTAhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXIvaW5kZXguanM/P3JlZi0tNS0xIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vZHAtdGFiYmFyLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P3JlZi0tNS0wIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTUtMSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL2RwLXRhYmJhci52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///19\n");

/***/ }),
/* 20 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--5-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue?vue&type=script&lang=js& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("/* WEBPACK VAR INJECTION */(function(__f__) {\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n\nvar app = getApp();\nvar _default = {\n  data: function data() {\n    return {\n      menudata: {},\n      currentIndex: -1,\n      i: 0,\n      opentype: 'reLaunch'\n    };\n  },\n  mounted: function mounted() {\n    var that = this;\n    that.settabbar();\n    if (app.globalData.platform == 'toutiao') {\n      setTimeout(function () {\n        that.settabbar();\n      }, 100);\n    }\n  },\n  props: {\n    opt: {}\n  },\n  methods: {\n    settabbar: function settabbar() {\n      var that = this;\n      if (!app.globalData.isinit && this.i < 100) {\n        setTimeout(function () {\n          that.i++;\n          that.settabbar();\n        }, 100);\n      } else {\n        var opentype = 'reLaunch';\n        //var currenturl = app._url();\n\n        var pages = getCurrentPages(); //获取加载的页面\n        var currentPage = pages[pages.length - 1]; //获取当前页面的对象\n        var currenturl = '/' + (currentPage.route ? currentPage.route : currentPage.__route__); //当前页面url \n        if (app.globalData.platform == 'baidu') {\n          var opts = currentPage.options;\n        } else {\n          var opts = currentPage.$vm.opt;\n        }\n        if (opts && opts.id && opts.bid && currenturl != '/pagesExt/business/index') {\n          currenturl += '?id=' + opts.id + '&bid=' + opts.bid;\n        } else if (opts && opts.id) {\n          currenturl += '?id=' + opts.id;\n        } else if (opts && opts.cid) {\n          currenturl += '?cid=' + opts.cid;\n        } else if (opts && opts.gid) {\n          currenturl += '?gid=' + opts.gid;\n        } else if (opts && opts.bid) {\n          currenturl += '?bid=' + opts.bid;\n        } else if (opts && opts.type && opts.type == 'firstbuy') {\n          //首消界面 平台导航\n          currenturl += '?type=' + opts.type;\n        }\n        __f__(\"log\", currenturl, \" at components/dp-tabbar/dp-tabbar.vue:129\");\n        if (!that.opt.defaultIndex) {\n          if (that.opt.reloadthispage && that.opt.reloadthispage == 1) {\n            var currentIndex = 0;\n          } else {\n            var currentIndex = -1;\n          }\n        } else {\n          var currentIndex = that.opt.defaultIndex;\n        }\n        var hastabbar = false;\n        var menudata = JSON.parse(JSON.stringify(app.globalData.initdata.menudata));\n        var tablist = menudata['list'];\n        var bindBusiness = 0; //绑定商户 商户默认导航\n        if (app.globalData && app.globalData.initdata && app.globalData.initdata.bind_business) {\n          bindBusiness = app.globalData.initdata.bind_business;\n        }\n        for (var i = 0; i < tablist.length; i++) {\n          if (tablist[i]['pagePath'] == currenturl && bindBusiness == 0) {\n            currentIndex = i;\n            hastabbar = true;\n            menudata['list'][i].color = menudata['selectedColor'];\n          } else {\n            menudata['list'][i].color = menudata['color'];\n          }\n        }\n        if (hastabbar == false) {\n          var menu2data = JSON.parse(JSON.stringify(app.globalData.initdata.menu2data));\n          if (menu2data.length > 0) {\n            //首消界面 商户导航\n            if (opts && opts.type == 'firstbuy' && opts.typebid) {\n              currenturl = currenturl.split('?')[0];\n              currenturl += '?id=' + opts.typebid;\n            }\n            //绑定商户 商户默认导航\n            if (bindBusiness > 0 && currenturl == '/pages/index/index') {\n              currenturl = '/pagesExt/business/index?id=' + bindBusiness;\n            }\n            for (var i in menu2data) {\n              if (opts && opts.bid) {\n                menu2data[i].indexurl = menu2data[i].indexurl.replace('[bid]', opts.bid);\n              } else if (opts && opts.type == 'firstbuy' && opts.typebid) {\n                //首消界面 商户默认导航\n                menu2data[i].indexurl = menu2data[i].indexurl.replace('[bid]', opts.typebid);\n              } else if (bindBusiness > 0) {\n                //绑定商户 商户默认导航\n                menu2data[i].indexurl = menu2data[i].indexurl.replace('[bid]', bindBusiness);\n              }\n              if (menu2data[i].indexurl.split('?')[0] == '/pagesA/livepay/mobile_recharge' || menu2data[i].indexurl.split('?')[0] == '/pagesA/livepay/ordinary_recharge' || menu2data[i].indexurl.split('?')[0] == '/pagesA/livepay/record_recharge') {\n                menu2data[i].indexurl = menu2data[i].indexurl.split('?')[0];\n              }\n              if (menu2data[i].indexurl == currenturl) {\n                hastabbar = true;\n                currentIndex = 10;\n                menudata = menu2data[i];\n                for (var j in menudata.list) {\n                  if (opts && opts.bid) {\n                    menudata.list[j].pagePath = menudata.list[j].pagePath.replace('[bid]', opts.bid);\n                  } else if (opts && opts.type == 'firstbuy' && opts.typebid) {\n                    //首消界面 商户默认导航\n                    menudata.list[j].pagePath = menudata.list[j].pagePath.replace('[bid]', opts.typebid);\n                  } else if (bindBusiness > 0) {\n                    //绑定商户 商户默认导航\n                    menudata.list[j].pagePath = menudata.list[j].pagePath.replace('[bid]', bindBusiness);\n                  }\n                  if (menudata.list[j].pagePath == currenturl && menudata['selectedColor']) {\n                    menudata['list'][j].color = menudata['selectedColor'];\n                    if (menudata['list'][j]['selectedIconPath']) {\n                      menudata['list'][j].iconPath = menudata['list'][j]['selectedIconPath'];\n                    }\n                  } else if (menudata['color']) {\n                    menudata['list'][j].color = menudata['color'];\n                  }\n                }\n                opentype = '';\n              }\n            }\n          }\n        }\n        that.opentype = opentype;\n        that.currentIndex = currentIndex;\n        that.menudata = menudata;\n        //app.globalData.currentIndex = currentIndex;\n        __f__(\"log\", currentIndex, \" at components/dp-tabbar/dp-tabbar.vue:213\");\n        that.$emit('getmenuindex', currentIndex);\n      }\n    }\n  }\n};\nexports.default = _default;\n/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/format-log.js */ 21)[\"default\"]))//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tcG9uZW50cy9kcC10YWJiYXIvZHAtdGFiYmFyLnZ1ZSJdLCJuYW1lcyI6WyJkYXRhIiwibWVudWRhdGEiLCJjdXJyZW50SW5kZXgiLCJpIiwib3BlbnR5cGUiLCJtb3VudGVkIiwidGhhdCIsInNldFRpbWVvdXQiLCJwcm9wcyIsIm9wdCIsIm1ldGhvZHMiLCJzZXR0YWJiYXIiLCJjdXJyZW50dXJsIiwiYmluZEJ1c2luZXNzIiwiaGFzdGFiYmFyIiwibWVudTJkYXRhIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUF3RUE7QUFBQSxlQUNBO0VBQ0FBO0lBQ0E7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7SUFDQTtFQUNBO0VBQ0FDO0lBQ0E7SUFDQUM7SUFDQTtNQUNBQztRQUNBRDtNQUNBO0lBQ0E7RUFDQTtFQUNBRTtJQUNBQztFQUNBO0VBQ0FDO0lBQ0FDO01BQ0E7TUFDQTtRQUNBSjtVQUNBRDtVQUNBQTtRQUNBO01BQ0E7UUFDQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBO1VBQ0E7UUFDQTtVQUNBO1FBQ0E7UUFDQTtVQUNBTTtRQUNBO1VBQ0FBO1FBQ0E7VUFDQUE7UUFDQTtVQUNBQTtRQUNBO1VBQ0FBO1FBQ0E7VUFDQTtVQUNBQTtRQUNBO1FBQ0E7UUFDQTtVQUNBO1lBQ0E7VUFDQTtZQUNBO1VBQ0E7UUFDQTtVQUNBO1FBQ0E7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1VBQ0FDO1FBQ0E7UUFDQTtVQUNBO1lBQ0FYO1lBQ0FZO1lBQ0FiO1VBQ0E7WUFDQUE7VUFDQTtRQUNBO1FBQ0E7VUFDQTtVQUNBO1lBQ0E7WUFDQTtjQUNBVztjQUNBQTtZQUNBO1lBQ0E7WUFDQTtjQUNBQTtZQUNBO1lBQ0E7Y0FDQTtnQkFDQUc7Y0FDQTtnQkFDQTtnQkFDQUE7Y0FDQTtnQkFDQTtnQkFDQUE7Y0FDQTtjQUNBO2dCQUNBQTtjQUNBO2NBQ0E7Z0JBQ0FEO2dCQUNBWjtnQkFDQUQ7Z0JBQ0E7a0JBQ0E7b0JBQ0FBO2tCQUNBO29CQUNBO29CQUNBQTtrQkFDQTtvQkFDQTtvQkFDQUE7a0JBQ0E7a0JBQ0E7b0JBQ0FBO29CQUNBO3NCQUNBQTtvQkFDQTtrQkFDQTtvQkFDQUE7a0JBQ0E7Z0JBQ0E7Z0JBQ0FHO2NBQ0E7WUFDQTtVQUNBO1FBQ0E7UUFDQUU7UUFDQUE7UUFDQUE7UUFDQTtRQUNBO1FBQ0FBO01BQ0E7SUFDQTtFQUNBO0FBQ0E7QUFBQSwyQiIsImZpbGUiOiIyMC5qcyIsInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cclxuPHZpZXcgdi1pZj1cImN1cnJlbnRJbmRleD4tMVwiPlxyXG5cdDx2aWV3IGNsYXNzPVwiZHAtdGFiYmFyXCIgdi1pZj1cIm1lbnVkYXRhLm1lbnVzdHlsZT09MSAmJiAoKG1lbnVkYXRhLmxpc3QpLmxlbmd0aD09MyB8fCAobWVudWRhdGEubGlzdCkubGVuZ3RoPT01KVwiPlxyXG5cdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItYm90XCI+PC92aWV3PlxyXG5cdFx0PHZpZXcgdi1pZj1cIihtZW51ZGF0YS5saXN0KS5sZW5ndGg9PTVcIiBjbGFzcz1cImRwLXRhYmJhci1tb2R1bGVcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItY3V0XCIgOnN0eWxlPVwie2JhY2tncm91bmRDb2xvcjptZW51ZGF0YS5iYWNrZ3JvdW5kQ29sb3J9XCI+PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImRwLXRhYmJhci1zaWRlTCBkcC10YWJiYXItc2lkZUxQXCIgOnN0eWxlPVwie2JhY2tncm91bmRDb2xvcjptZW51ZGF0YS5iYWNrZ3JvdW5kQ29sb3J9XCI+XHJcblx0XHRcdFx0PHZpZXcgQGNsaWNrPVwiZ290b1wiIDpkYXRhLXVybD1cIml0ZW0ucGFnZVBhdGhcIiA6ZGF0YS1pbmRleD1cImluZGV4XCIgOmRhdGEtb3BlbnR5cGU9XCJpbmRleCE9MCAmJiBnZXRwbGF0Zm9ybSgpPT0nYmFpZHUnPycnOm9wZW50eXBlXCIgY2xhc3M9XCJkcC10YWJiYXItaXRlbVwiIHYtZm9yPVwiKGl0ZW0saW5kZXgpIGluIG1lbnVkYXRhLmxpc3RcIiA6a2V5PVwiaXRlbS5pZFwiIHYtaWY9XCJpbmRleDwyXCI+XHJcblx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cImRwLXRhYmJhci1pbWFnZS1ib3hcIj5cclxuXHRcdFx0XHRcdFx0PGltYWdlIHYtaWY9XCJjdXJyZW50SW5kZXg9PT1pbmRleFwiIGNsYXNzPVwiZHAtdGFiYmFyLWljb25cIiA6c3JjPVwiaXRlbS5zZWxlY3RlZEljb25QYXRoXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdFx0PGltYWdlIHYtZWxzZSBjbGFzcz1cImRwLXRhYmJhci1pY29uXCIgOnNyYz1cIml0ZW0uaWNvblBhdGhcIj48L2ltYWdlPlxyXG5cdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItdGV4dFwiIDpzdHlsZT1cIntjb2xvcjppdGVtLmNvbG9yfVwiPnt7aXRlbS50ZXh0fX08L3ZpZXc+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IEBjbGljaz1cImdvdG9cIiA6ZGF0YS11cmw9XCJpdGVtLnBhZ2VQYXRoXCIgOmRhdGEtaW5kZXg9XCJpbmRleFwiIDpkYXRhLW9wZW50eXBlPVwiaW5kZXghPTAgJiYgZ2V0cGxhdGZvcm0oKT09J2JhaWR1Jz8nJzpvcGVudHlwZVwiIHYtZm9yPVwiKGl0ZW0saW5kZXgpIGluIG1lbnVkYXRhLmxpc3RcIiA6a2V5PVwiaXRlbS5pZFwiIHYtaWY9XCJpbmRleD09MlwiIGNsYXNzPVwiZHAtdGFiYmFyLWNlbnRlclwiIDpzdHlsZT1cIidiYWNrZ3JvdW5kLWltYWdlOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IHRvcCwgcmdiYSgwLDAsMCwwKSA1NXJweCwgJyArIG1lbnVkYXRhLmJhY2tncm91bmRDb2xvciArJyA1NXJweCk7J1wiPlxyXG5cdFx0XHRcdDxpbWFnZSA6c3JjPVwiaXRlbS5pY29uUGF0aFwiPjwvaW1hZ2U+XHJcblx0XHRcdFx0PHZpZXcgOnN0eWxlPVwie2NvbG9yOml0ZW0uY29sb3J9XCI+e3tpdGVtLnRleHR9fTwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImRwLXRhYmJhci1zaWRlUiBkcC10YWJiYXItc2lkZVJQXCIgOnN0eWxlPVwie2JhY2tncm91bmRDb2xvcjptZW51ZGF0YS5iYWNrZ3JvdW5kQ29sb3J9XCI+XHJcblx0XHRcdFx0PHZpZXcgQGNsaWNrPVwiZ290b1wiIDpkYXRhLXVybD1cIml0ZW0ucGFnZVBhdGhcIiA6ZGF0YS1pbmRleD1cImluZGV4XCIgOmRhdGEtb3BlbnR5cGU9XCJpbmRleCE9MCAmJiBnZXRwbGF0Zm9ybSgpPT0nYmFpZHUnPycnOm9wZW50eXBlXCIgY2xhc3M9XCJkcC10YWJiYXItaXRlbVwiIHYtZm9yPVwiKGl0ZW0saW5kZXgpIGluIG1lbnVkYXRhLmxpc3RcIiA6a2V5PVwiaXRlbS5pZFwiIHYtaWY9XCJpbmRleD49M1wiPlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItaW1hZ2UtYm94XCI+XHJcblx0XHRcdFx0XHRcdDxpbWFnZSB2LWlmPVwiY3VycmVudEluZGV4PT09aW5kZXhcIiBjbGFzcz1cImRwLXRhYmJhci1pY29uXCIgOnNyYz1cIml0ZW0uc2VsZWN0ZWRJY29uUGF0aFwiPjwvaW1hZ2U+XHJcblx0XHRcdFx0XHRcdDxpbWFnZSB2LWVsc2UgY2xhc3M9XCJkcC10YWJiYXItaWNvblwiIDpzcmM9XCJpdGVtLmljb25QYXRoXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiZHAtdGFiYmFyLXRleHRcIiA6c3R5bGU9XCJ7Y29sb3I6aXRlbS5jb2xvcn1cIj57e2l0ZW0udGV4dH19PC92aWV3PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0PC92aWV3PlxyXG5cdFx0PHZpZXcgdi1pZj1cIihtZW51ZGF0YS5saXN0KS5sZW5ndGg9PTNcIiBjbGFzcz1cImRwLXRhYmJhci1tb2R1bGVcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItY3V0XCIgOnN0eWxlPVwie2JhY2tncm91bmRDb2xvcjptZW51ZGF0YS5iYWNrZ3JvdW5kQ29sb3J9XCI+PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImRwLXRhYmJhci1zaWRlTFwiIDpzdHlsZT1cIntiYWNrZ3JvdW5kQ29sb3I6bWVudWRhdGEuYmFja2dyb3VuZENvbG9yfVwiPlxyXG5cdFx0XHRcdDx2aWV3IEBjbGljaz1cImdvdG9cIiA6ZGF0YS11cmw9XCJpdGVtLnBhZ2VQYXRoXCIgOmRhdGEtaW5kZXg9XCJpbmRleFwiIDpkYXRhLW9wZW50eXBlPVwiaW5kZXghPTAgJiYgZ2V0cGxhdGZvcm0oKT09J2JhaWR1Jz8nJzpvcGVudHlwZVwiIGNsYXNzPVwiZHAtdGFiYmFyLWl0ZW1cIiB2LWZvcj1cIihpdGVtLGluZGV4KSBpbiBtZW51ZGF0YS5saXN0XCIgOmtleT1cIml0ZW0uaWRcIiB2LWlmPVwiaW5kZXg8MVwiPlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItaW1hZ2UtYm94XCI+XHJcblx0XHRcdFx0XHRcdDxpbWFnZSB2LWlmPVwiY3VycmVudEluZGV4PT09aW5kZXhcIiBjbGFzcz1cImRwLXRhYmJhci1pY29uXCIgOnNyYz1cIml0ZW0uc2VsZWN0ZWRJY29uUGF0aFwiPjwvaW1hZ2U+XHJcblx0XHRcdFx0XHRcdDxpbWFnZSB2LWVsc2UgY2xhc3M9XCJkcC10YWJiYXItaWNvblwiIDpzcmM9XCJpdGVtLmljb25QYXRoXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiZHAtdGFiYmFyLXRleHRcIiA6c3R5bGU9XCJ7Y29sb3I6aXRlbS5jb2xvcn1cIj57e2l0ZW0udGV4dH19PC92aWV3PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBAY2xpY2s9XCJnb3RvXCIgOmRhdGEtdXJsPVwiaXRlbS5wYWdlUGF0aFwiIDpkYXRhLWluZGV4PVwiaW5kZXhcIiA6ZGF0YS1vcGVudHlwZT1cImluZGV4IT0wICYmIGdldHBsYXRmb3JtKCk9PSdiYWlkdSc/Jyc6b3BlbnR5cGVcIiB2LWZvcj1cIihpdGVtLGluZGV4KSBpbiBtZW51ZGF0YS5saXN0XCIgOmtleT1cIml0ZW0uaWRcIiB2LWlmPVwiaW5kZXg9PTFcIiBjbGFzcz1cImRwLXRhYmJhci1jZW50ZXJcIiA6c3R5bGU9XCInYmFja2dyb3VuZC1pbWFnZTogcmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCB0b3AsIHJnYmEoMCwwLDAsMCkgNTVycHgsICcgKyBtZW51ZGF0YS5iYWNrZ3JvdW5kQ29sb3IgKycgNTVycHgpOydcIj5cclxuXHRcdFx0XHQ8aW1hZ2UgOnNyYz1cIml0ZW0uaWNvblBhdGhcIj48L2ltYWdlPlxyXG5cdFx0XHRcdDx2aWV3IDpzdHlsZT1cIntjb2xvcjppdGVtLmNvbG9yfVwiPnt7aXRlbS50ZXh0fX08L3ZpZXc+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItc2lkZVJcIiA6c3R5bGU9XCJ7YmFja2dyb3VuZENvbG9yOm1lbnVkYXRhLmJhY2tncm91bmRDb2xvcn1cIj5cclxuXHRcdFx0XHQ8dmlldyBAY2xpY2s9XCJnb3RvXCIgOmRhdGEtdXJsPVwiaXRlbS5wYWdlUGF0aFwiIDpkYXRhLWluZGV4PVwiaW5kZXhcIiA6ZGF0YS1vcGVudHlwZT1cImluZGV4IT0wICYmIGdldHBsYXRmb3JtKCk9PSdiYWlkdSc/Jyc6b3BlbnR5cGVcIiBjbGFzcz1cImRwLXRhYmJhci1pdGVtXCIgdi1mb3I9XCIoaXRlbSxpbmRleCkgaW4gbWVudWRhdGEubGlzdFwiIDprZXk9XCJpdGVtLmlkXCIgdi1pZj1cImluZGV4Pj0yXCI+XHJcblx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cImRwLXRhYmJhci1pbWFnZS1ib3hcIj5cclxuXHRcdFx0XHRcdFx0PGltYWdlIHYtaWY9XCJjdXJyZW50SW5kZXg9PT1pbmRleFwiIGNsYXNzPVwiZHAtdGFiYmFyLWljb25cIiA6c3JjPVwiaXRlbS5zZWxlY3RlZEljb25QYXRoXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdFx0PGltYWdlIHYtZWxzZSBjbGFzcz1cImRwLXRhYmJhci1pY29uXCIgOnNyYz1cIml0ZW0uaWNvblBhdGhcIj48L2ltYWdlPlxyXG5cdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItdGV4dFwiIDpzdHlsZT1cIntjb2xvcjppdGVtLmNvbG9yfVwiPnt7aXRlbS50ZXh0fX08L3ZpZXc+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHQ8L3ZpZXc+XHJcblx0PC92aWV3PlxyXG5cdDx2aWV3IGNsYXNzPVwiZHAtdGFiYmFyXCIgdi1lbHNlPlxyXG5cdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItYm90XCI+PC92aWV3PlxyXG5cdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItYmFyXCIgOnN0eWxlPVwie2JhY2tncm91bmRDb2xvcjptZW51ZGF0YS5iYWNrZ3JvdW5kQ29sb3J9XCI+XHJcblx0XHRcdDx2aWV3IEBjbGljaz1cImdvdG9cIiA6ZGF0YS11cmw9XCJpdGVtLnBhZ2VQYXRoXCIgOmRhdGEtaW5kZXg9XCJpbmRleFwiXHJcblx0XHRcdFx0OmRhdGEtb3BlbnR5cGU9XCJpbmRleCE9MCAmJiBnZXRwbGF0Zm9ybSgpPT0nYmFpZHUnPycnOm9wZW50eXBlXCIgY2xhc3M9XCJkcC10YWJiYXItaXRlbVwiIFxyXG5cdFx0XHRcdHYtZm9yPVwiKGl0ZW0saW5kZXgpIGluIG1lbnVkYXRhLmxpc3RcIiA6a2V5PVwiaXRlbS5pZFwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiZHAtdGFiYmFyLWltYWdlLWJveFwiPlxyXG5cdFx0XHRcdFx0PGltYWdlIHYtaWY9XCJjdXJyZW50SW5kZXg9PT1pbmRleFwiIGNsYXNzPVwiZHAtdGFiYmFyLWljb25cIiA6c3JjPVwiaXRlbS5zZWxlY3RlZEljb25QYXRoXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdDxpbWFnZSB2LWVsc2UgY2xhc3M9XCJkcC10YWJiYXItaWNvblwiIDpzcmM9XCJpdGVtLmljb25QYXRoXCI+PC9pbWFnZT5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJkcC10YWJiYXItdGV4dFwiIDpzdHlsZT1cIntjb2xvcjppdGVtLmNvbG9yfVwiPnt7aXRlbS50ZXh0fX08L3ZpZXc+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHQ8L3ZpZXc+XHJcbjwvdmlldz5cclxuPC90ZW1wbGF0ZT5cclxuPHNjcmlwdD5cclxuXHR2YXIgYXBwID0gZ2V0QXBwKCk7XHJcblx0ZXhwb3J0IGRlZmF1bHQge1xyXG5cdFx0ZGF0YSgpIHtcclxuXHRcdFx0cmV0dXJuIHtcclxuXHRcdFx0XHRtZW51ZGF0YToge30sXHJcblx0XHRcdFx0Y3VycmVudEluZGV4OiAtMSxcclxuXHRcdFx0XHRpOiAwLFxyXG5cdFx0XHRcdG9wZW50eXBlOiAncmVMYXVuY2gnLFxyXG5cdFx0XHR9XHJcblx0XHR9LFxyXG5cdFx0bW91bnRlZDogZnVuY3Rpb24oKSB7XHJcblx0XHRcdHZhciB0aGF0ID0gdGhpc1xyXG5cdFx0XHR0aGF0LnNldHRhYmJhcigpO1xyXG5cdFx0XHRpZiAoYXBwLmdsb2JhbERhdGEucGxhdGZvcm0gPT0gJ3RvdXRpYW8nKSB7XHJcblx0XHRcdFx0c2V0VGltZW91dChmdW5jdGlvbigpIHtcclxuXHRcdFx0XHRcdHRoYXQuc2V0dGFiYmFyKCk7XHJcblx0XHRcdFx0fSwgMTAwKVxyXG5cdFx0XHR9XHJcblx0XHR9LFxyXG5cdFx0cHJvcHM6IHtcclxuXHRcdFx0b3B0OiB7fVxyXG5cdFx0fSxcclxuXHRcdG1ldGhvZHM6IHtcclxuXHRcdFx0c2V0dGFiYmFyOiBmdW5jdGlvbigpIHtcclxuXHRcdFx0XHR2YXIgdGhhdCA9IHRoaXNcclxuXHRcdFx0XHRpZiAoIWFwcC5nbG9iYWxEYXRhLmlzaW5pdCAmJiB0aGlzLmkgPCAxMDApIHtcclxuXHRcdFx0XHRcdHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0XHRcdHRoYXQuaSsrO1xyXG5cdFx0XHRcdFx0XHR0aGF0LnNldHRhYmJhcigpO1xyXG5cdFx0XHRcdFx0fSwgMTAwKVxyXG5cdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHR2YXIgb3BlbnR5cGUgPSAncmVMYXVuY2gnO1xyXG5cdFx0XHRcdFx0Ly92YXIgY3VycmVudHVybCA9IGFwcC5fdXJsKCk7XHJcblxyXG5cdFx0XHRcdFx0dmFyIHBhZ2VzID0gZ2V0Q3VycmVudFBhZ2VzKCk7IC8v6I635Y+W5Yqg6L2955qE6aG16Z2iXHJcblx0XHRcdFx0XHR2YXIgY3VycmVudFBhZ2UgPSBwYWdlc1twYWdlcy5sZW5ndGggLSAxXTsgLy/ojrflj5blvZPliY3pobXpnaLnmoTlr7nosaFcclxuXHRcdFx0XHRcdHZhciBjdXJyZW50dXJsID0gJy8nICsgKGN1cnJlbnRQYWdlLnJvdXRlID8gY3VycmVudFBhZ2Uucm91dGUgOiBjdXJyZW50UGFnZS5fX3JvdXRlX18pOyAvL+W9k+WJjemhtemdonVybCBcclxuXHRcdFx0XHRcdGlmIChhcHAuZ2xvYmFsRGF0YS5wbGF0Zm9ybSA9PSAnYmFpZHUnKSB7XHJcblx0XHRcdFx0XHRcdHZhciBvcHRzID0gY3VycmVudFBhZ2Uub3B0aW9ucztcclxuXHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdHZhciBvcHRzID0gY3VycmVudFBhZ2UuJHZtLm9wdDtcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdGlmKG9wdHMgJiYgb3B0cy5pZCAmJiBvcHRzLmJpZCAmJiBjdXJyZW50dXJsICE9ICcvcGFnZXNFeHQvYnVzaW5lc3MvaW5kZXgnKXtcclxuXHRcdFx0XHRcdFx0Y3VycmVudHVybCArPSAnP2lkPScgKyBvcHRzLmlkICsnJmJpZD0nICsgb3B0cy5iaWRcclxuXHRcdFx0XHRcdH1lbHNlIGlmIChvcHRzICYmIG9wdHMuaWQpIHtcclxuXHRcdFx0XHRcdFx0Y3VycmVudHVybCArPSAnP2lkPScgKyBvcHRzLmlkXHJcblx0XHRcdFx0XHR9IGVsc2UgaWYgKG9wdHMgJiYgb3B0cy5jaWQpIHtcclxuXHRcdFx0XHRcdFx0Y3VycmVudHVybCArPSAnP2NpZD0nICsgb3B0cy5jaWRcclxuXHRcdFx0XHRcdH0gZWxzZSBpZiAob3B0cyAmJiBvcHRzLmdpZCkge1xyXG5cdFx0XHRcdFx0XHRjdXJyZW50dXJsICs9ICc/Z2lkPScgKyBvcHRzLmdpZFxyXG5cdFx0XHRcdFx0fSBlbHNlIGlmIChvcHRzICYmIG9wdHMuYmlkKSB7XHJcblx0XHRcdFx0XHRcdGN1cnJlbnR1cmwgKz0gJz9iaWQ9JyArIG9wdHMuYmlkXHJcblx0XHRcdFx0XHR9IGVsc2UgaWYob3B0cyAmJiBvcHRzLnR5cGUgJiYgb3B0cy50eXBlID09ICdmaXJzdGJ1eScpe1xyXG5cdFx0XHRcdFx0XHQvL+mmlua2iOeVjOmdoiDlubPlj7Dlr7zoiKpcclxuXHRcdFx0XHRcdFx0Y3VycmVudHVybCArPSAnP3R5cGU9JyArIG9wdHMudHlwZVxyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0Y29uc29sZS5sb2coY3VycmVudHVybClcclxuXHRcdFx0XHRcdGlmKCF0aGF0Lm9wdC5kZWZhdWx0SW5kZXgpe1xyXG5cdFx0XHRcdFx0XHRpZih0aGF0Lm9wdC5yZWxvYWR0aGlzcGFnZSAmJiB0aGF0Lm9wdC5yZWxvYWR0aGlzcGFnZSA9PTEpe1xyXG5cdFx0XHRcdFx0XHRcdHZhciBjdXJyZW50SW5kZXggPSAwO1xyXG5cdFx0XHRcdFx0XHR9ZWxzZXtcclxuXHRcdFx0XHRcdFx0XHR2YXIgY3VycmVudEluZGV4ID0gLTE7XHJcblx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdH1lbHNle1xyXG5cdFx0XHRcdFx0XHR2YXIgY3VycmVudEluZGV4ID0gdGhhdC5vcHQuZGVmYXVsdEluZGV4O1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHJcblx0XHRcdFx0XHR2YXIgaGFzdGFiYmFyID0gZmFsc2U7XHJcblx0XHRcdFx0XHR2YXIgbWVudWRhdGEgPSBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KGFwcC5nbG9iYWxEYXRhLmluaXRkYXRhLm1lbnVkYXRhKSk7XHJcblx0XHRcdFx0XHR2YXIgdGFibGlzdCA9IG1lbnVkYXRhWydsaXN0J107XHJcblx0XHRcdFx0XHR2YXIgYmluZEJ1c2luZXNzID0gMDsgLy/nu5HlrprllYbmiLcg5ZWG5oi36buY6K6k5a+86IiqXHJcblx0XHRcdFx0XHRpZihhcHAuZ2xvYmFsRGF0YSAmJiBhcHAuZ2xvYmFsRGF0YS5pbml0ZGF0YSAmJiBhcHAuZ2xvYmFsRGF0YS5pbml0ZGF0YS5iaW5kX2J1c2luZXNzKXtcclxuXHRcdFx0XHRcdFx0YmluZEJ1c2luZXNzID0gYXBwLmdsb2JhbERhdGEuaW5pdGRhdGEuYmluZF9idXNpbmVzcztcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdGZvciAodmFyIGkgPSAwOyBpIDwgdGFibGlzdC5sZW5ndGg7IGkrKykge1xyXG5cdFx0XHRcdFx0XHRpZiAodGFibGlzdFtpXVsncGFnZVBhdGgnXSA9PSBjdXJyZW50dXJsICYmIGJpbmRCdXNpbmVzcyA9PSAwKSB7XHJcblx0XHRcdFx0XHRcdFx0Y3VycmVudEluZGV4ID0gaTtcclxuXHRcdFx0XHRcdFx0XHRoYXN0YWJiYXIgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHRcdG1lbnVkYXRhWydsaXN0J11baV0uY29sb3IgPSBtZW51ZGF0YVsnc2VsZWN0ZWRDb2xvciddXHJcblx0XHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdFx0bWVudWRhdGFbJ2xpc3QnXVtpXS5jb2xvciA9IG1lbnVkYXRhWydjb2xvciddXHJcblx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdGlmIChoYXN0YWJiYXIgPT0gZmFsc2UpIHtcclxuXHRcdFx0XHRcdFx0dmFyIG1lbnUyZGF0YSA9IEpTT04ucGFyc2UoSlNPTi5zdHJpbmdpZnkoYXBwLmdsb2JhbERhdGEuaW5pdGRhdGEubWVudTJkYXRhKSlcclxuXHRcdFx0XHRcdFx0aWYgKG1lbnUyZGF0YS5sZW5ndGggPiAwKSB7XHJcblx0XHRcdFx0XHRcdFx0Ly/pppbmtojnlYzpnaIg5ZWG5oi35a+86IiqXHJcblx0XHRcdFx0XHRcdFx0aWYob3B0cyAmJiBvcHRzLnR5cGUgPT0gJ2ZpcnN0YnV5JyAmJiBvcHRzLnR5cGViaWQpe1xyXG5cdFx0XHRcdFx0XHRcdFx0Y3VycmVudHVybCA9IGN1cnJlbnR1cmwuc3BsaXQoJz8nKVswXTtcclxuXHRcdFx0XHRcdFx0XHRcdGN1cnJlbnR1cmwgKz0gJz9pZD0nICsgb3B0cy50eXBlYmlkO1xyXG5cdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0XHQvL+e7keWumuWVhuaItyDllYbmiLfpu5jorqTlr7zoiKpcclxuXHRcdFx0XHRcdFx0XHRpZihiaW5kQnVzaW5lc3MgPiAwICYmIGN1cnJlbnR1cmwgPT0gJy9wYWdlcy9pbmRleC9pbmRleCcpe1xyXG5cdFx0XHRcdFx0XHRcdFx0Y3VycmVudHVybCA9ICcvcGFnZXNFeHQvYnVzaW5lc3MvaW5kZXg/aWQ9JytiaW5kQnVzaW5lc3M7XHJcblx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdGZvciAodmFyIGkgaW4gbWVudTJkYXRhKSB7XHJcblx0XHRcdFx0XHRcdFx0XHRpZiAob3B0cyAmJiBvcHRzLmJpZCl7XHJcblx0XHRcdFx0XHRcdFx0XHRcdG1lbnUyZGF0YVtpXS5pbmRleHVybCA9IChtZW51MmRhdGFbaV0uaW5kZXh1cmwpLnJlcGxhY2UoJ1tiaWRdJywgb3B0cy5iaWQpO1xyXG5cdFx0XHRcdFx0XHRcdFx0fWVsc2UgaWYob3B0cyAmJiBvcHRzLnR5cGUgPT0gJ2ZpcnN0YnV5JyAmJiBvcHRzLnR5cGViaWQpe1xyXG5cdFx0XHRcdFx0XHRcdFx0XHQvL+mmlua2iOeVjOmdoiDllYbmiLfpu5jorqTlr7zoiKpcclxuXHRcdFx0XHRcdFx0XHRcdFx0bWVudTJkYXRhW2ldLmluZGV4dXJsID0gKG1lbnUyZGF0YVtpXS5pbmRleHVybCkucmVwbGFjZSgnW2JpZF0nLCBvcHRzLnR5cGViaWQpO1xyXG5cdFx0XHRcdFx0XHRcdFx0fWVsc2UgaWYoYmluZEJ1c2luZXNzID4gMCl7XHJcblx0XHRcdFx0XHRcdFx0XHRcdC8v57uR5a6a5ZWG5oi3IOWVhuaIt+m7mOiupOWvvOiIqlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRtZW51MmRhdGFbaV0uaW5kZXh1cmwgPSAobWVudTJkYXRhW2ldLmluZGV4dXJsKS5yZXBsYWNlKCdbYmlkXScsIGJpbmRCdXNpbmVzcyk7XHJcblx0XHRcdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHRcdFx0XHRpZihtZW51MmRhdGFbaV0uaW5kZXh1cmwuc3BsaXQoJz8nKVswXSA9PSAnL3BhZ2VzQS9saXZlcGF5L21vYmlsZV9yZWNoYXJnZScgfHwgbWVudTJkYXRhW2ldLmluZGV4dXJsLnNwbGl0KCc/JylbMF0gPT0gJy9wYWdlc0EvbGl2ZXBheS9vcmRpbmFyeV9yZWNoYXJnZScgfHwgbWVudTJkYXRhW2ldLmluZGV4dXJsLnNwbGl0KCc/JylbMF0gPT0gJy9wYWdlc0EvbGl2ZXBheS9yZWNvcmRfcmVjaGFyZ2UnKXtcclxuXHRcdFx0XHRcdFx0XHRcdFx0bWVudTJkYXRhW2ldLmluZGV4dXJsID0gbWVudTJkYXRhW2ldLmluZGV4dXJsLnNwbGl0KCc/JylbMF07XHJcblx0XHRcdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHRcdFx0XHRpZiAobWVudTJkYXRhW2ldLmluZGV4dXJsID09IGN1cnJlbnR1cmwpIHtcclxuXHRcdFx0XHRcdFx0XHRcdFx0aGFzdGFiYmFyID0gdHJ1ZTtcclxuXHRcdFx0XHRcdFx0XHRcdFx0Y3VycmVudEluZGV4ID0gMTA7XHJcblx0XHRcdFx0XHRcdFx0XHRcdG1lbnVkYXRhID0gbWVudTJkYXRhW2ldXHJcblx0XHRcdFx0XHRcdFx0XHRcdGZvciAodmFyIGogaW4gbWVudWRhdGEubGlzdCkge1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGlmIChvcHRzICYmIG9wdHMuYmlkKXtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdG1lbnVkYXRhLmxpc3Rbal0ucGFnZVBhdGggPSAobWVudWRhdGEubGlzdFtqXS5wYWdlUGF0aCkucmVwbGFjZSgnW2JpZF0nLG9wdHMuYmlkKTtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHR9ZWxzZSBpZihvcHRzICYmIG9wdHMudHlwZSA9PSAnZmlyc3RidXknICYmIG9wdHMudHlwZWJpZCl7XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHQvL+mmlua2iOeVjOmdoiDllYbmiLfpu5jorqTlr7zoiKpcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdG1lbnVkYXRhLmxpc3Rbal0ucGFnZVBhdGggPSAobWVudWRhdGEubGlzdFtqXS5wYWdlUGF0aCkucmVwbGFjZSgnW2JpZF0nLG9wdHMudHlwZWJpZCk7XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0fWVsc2UgaWYoYmluZEJ1c2luZXNzID4gMCl7XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHQvL+e7keWumuWVhuaItyDllYbmiLfpu5jorqTlr7zoiKpcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdG1lbnVkYXRhLmxpc3Rbal0ucGFnZVBhdGggPSAobWVudWRhdGEubGlzdFtqXS5wYWdlUGF0aCkucmVwbGFjZSgnW2JpZF0nLGJpbmRCdXNpbmVzcyk7XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGlmIChtZW51ZGF0YS5saXN0W2pdLnBhZ2VQYXRoID09IGN1cnJlbnR1cmwgJiYgbWVudWRhdGFbJ3NlbGVjdGVkQ29sb3InXSkge1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0bWVudWRhdGFbJ2xpc3QnXVtqXS5jb2xvciA9IG1lbnVkYXRhWydzZWxlY3RlZENvbG9yJ107XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHRpZiAobWVudWRhdGFbJ2xpc3QnXVtqXVsnc2VsZWN0ZWRJY29uUGF0aCddKSB7XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdG1lbnVkYXRhWydsaXN0J11bal0uaWNvblBhdGggPSBtZW51ZGF0YVsnbGlzdCddW2pdWydzZWxlY3RlZEljb25QYXRoJ107XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0fSBlbHNlIGlmIChtZW51ZGF0YVsnY29sb3InXSkge1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0bWVudWRhdGFbJ2xpc3QnXVtqXS5jb2xvciA9IG1lbnVkYXRhWydjb2xvciddO1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdFx0XHRvcGVudHlwZSA9ICcnO1xyXG5cdFx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0dGhhdC5vcGVudHlwZSA9IG9wZW50eXBlXHJcblx0XHRcdFx0XHR0aGF0LmN1cnJlbnRJbmRleCA9IGN1cnJlbnRJbmRleFxyXG5cdFx0XHRcdFx0dGhhdC5tZW51ZGF0YSA9IG1lbnVkYXRhXHJcblx0XHRcdFx0XHQvL2FwcC5nbG9iYWxEYXRhLmN1cnJlbnRJbmRleCA9IGN1cnJlbnRJbmRleDtcclxuXHRcdFx0XHRcdGNvbnNvbGUubG9nKGN1cnJlbnRJbmRleCk7XHJcblx0XHRcdFx0XHR0aGF0LiRlbWl0KCdnZXRtZW51aW5kZXgnLCBjdXJyZW50SW5kZXgpXHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9LFxyXG5cdFx0fVxyXG5cdH1cclxuPC9zY3JpcHQ+XHJcbjxzdHlsZSBzY29wZWQ+XHJcblx0LmRwLXRhYmJhciB7XHJcblx0XHRoZWlnaHQ6IGF1dG87XHJcblx0XHRwb3NpdGlvbjogcmVsYXRpdmU7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItaWNvbiB7XHJcblx0XHR3aWR0aDogNTBycHg7XHJcblx0XHRoZWlnaHQ6IDUwcnB4O1xyXG5cdH1cclxuXHQuZHAtdGFiYmFyLWJhciB7XHJcblx0XHRwb3NpdGlvbjogZml4ZWQ7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcblx0XHR3aWR0aDogMTAwJTtcclxuXHRcdGhlaWdodDogMTEwcnB4O1xyXG5cdFx0Ym90dG9tOiAwO1xyXG5cdFx0YmFja2dyb3VuZDogI2ZmZjtcclxuXHRcdGZvbnQtc2l6ZTogMjRycHg7XHJcblx0XHRjb2xvcjogIzk5OTtcclxuXHRcdGJvcmRlci10b3A6IDFweCBzb2xpZCAjZWZlZmVmO1xyXG5cdFx0ei1pbmRleDogOTk5OTk5O1xyXG5cdFx0Ym94LXNpemluZzogY29udGVudC1ib3g7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItaXRlbSB7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0dGV4dC1hbGlnbjogY2VudGVyO1xyXG5cdFx0b3ZlcmZsb3c6IGhpZGRlbjtcclxuXHRcdGFsaWduLWl0ZW1zOiBjZW50ZXJcclxuXHR9XHJcblx0LmRwLXRhYmJhci1pbWFnZS1ib3gge1xyXG5cdFx0aGVpZ2h0OiA1NHJweDtcclxuXHRcdG1hcmdpbi1ib3R0b206IDRycHg7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItdGV4dCB7XHJcblx0XHRsaW5lLWhlaWdodDogMzBycHg7XHJcblx0XHRmb250LXNpemU6IDI0cnB4O1xyXG5cdH1cclxuXHQuZHAtdGFiYmFyLWJvdCB7XHJcblx0XHRoZWlnaHQ6IDExMHJweDtcclxuXHRcdHdpZHRoOiAxMDAlO1xyXG5cdFx0Ym94LXNpemluZzogY29udGVudC1ib3hcclxuXHR9XHJcblx0LmRwLXRhYmJhci1tb2R1bGUge1xyXG5cdFx0cG9zaXRpb246IGZpeGVkO1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblx0XHRmbGV4LWRpcmVjdGlvbjogcm93O1xyXG5cdFx0d2lkdGg6IDEwMCU7XHJcblx0XHRoZWlnaHQ6IDExMHJweDtcclxuXHRcdGJvdHRvbTogMDtcclxuXHRcdGZvbnQtc2l6ZTogMjRycHg7XHJcblx0XHRjb2xvcjogIzk5OTtcclxuXHRcdHotaW5kZXg6IDk5OTk5OTtcclxuXHRcdGJveC1zaXppbmc6IGNvbnRlbnQtYm94O1xyXG5cdH1cclxuXHQuZHAtdGFiYmFyLWN1dHtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdGhlaWdodDogNDAlO1xyXG5cdFx0d2lkdGg6IDEwMCU7XHJcblx0XHR0b3A6IDYwJTtcclxuXHRcdGJhY2tncm91bmQ6ICNmZmY7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItc2lkZUx7XHJcblx0XHRwb3NpdGlvbjogcmVsYXRpdmU7XHJcblx0XHRoZWlnaHQ6IDEwMCU7XHJcblx0XHRiYWNrZ3JvdW5kOiAjZmZmO1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdGRpc3BsYXk6IGZsZXg7XHJcblx0XHRhbGlnbi1pdGVtczogY2VudGVyO1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogMCAyOHJweCAwIDA7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItc2lkZUxQe1xyXG5cdFx0cGFkZGluZy1yaWdodDogNDBycHg7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItc2lkZVJ7XHJcblx0XHRwb3NpdGlvbjogcmVsYXRpdmU7XHJcblx0XHRoZWlnaHQ6IDEwMCU7XHJcblx0XHRiYWNrZ3JvdW5kOiAjZmZmO1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdGRpc3BsYXk6IGZsZXg7XHJcblx0XHRhbGlnbi1pdGVtczogY2VudGVyO1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogMjhycHggMCAwIDA7XHJcblx0fVxyXG5cdC5kcC10YWJiYXItc2lkZVJQe1xyXG5cdFx0cGFkZGluZy1sZWZ0OiA0MHJweDtcclxuXHR9XHJcblx0LmRwLXRhYmJhci1jZW50ZXJ7XHJcblx0XHRwb3NpdGlvbjogcmVsYXRpdmU7XHJcblx0XHR3aWR0aDogMTA0cnB4O1xyXG5cdFx0aGVpZ2h0OiAxMDAlO1xyXG5cdFx0bWFyZ2luOiAwIC0ycnB4O1xyXG5cdH1cclxuXHQuZHAtdGFiYmFyLWNlbnRlciBpbWFnZXtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHRvcDogLTQ1cnB4O1xyXG5cdFx0bGVmdDogMDtcclxuXHRcdHJpZ2h0OiAwO1xyXG5cdFx0bWFyZ2luOiAwIGF1dG87XHJcblx0XHRoZWlnaHQ6IDkwcnB4O1xyXG5cdFx0d2lkdGg6IDkwcnB4O1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogMTAwcnB4O1xyXG5cdH1cclxuXHQuZHAtdGFiYmFyLWNlbnRlciB2aWV3e1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0d2lkdGg6IDEwMCU7XHJcblx0XHRsaW5lLWhlaWdodDogMTtcclxuXHRcdHRvcDogNzJycHg7XHJcblx0XHR0ZXh0LWFsaWduOiBjZW50ZXI7XHJcblx0fVxyXG5cdEBzdXBwb3J0cyhib3R0b206IGVudihzYWZlLWFyZWEtaW5zZXQtYm90dG9tKSkge1xyXG5cdFx0LmRwLXRhYmJhci1ib3Qge1xyXG5cdFx0XHRwYWRkaW5nLWJvdHRvbTogZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pO1xyXG5cdFx0fVxyXG5cdFx0LmRwLXRhYmJhci1iYXIge1xyXG5cdFx0XHRwYWRkaW5nLWJvdHRvbTogZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pO1xyXG5cdFx0fVxyXG5cdFx0LmRwLXRhYmJhci1tb2R1bGUge1xyXG5cdFx0XHRwYWRkaW5nLWJvdHRvbTogZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pO1xyXG5cdFx0fVxyXG5cdH1cclxuPC9zdHlsZT5cbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///20\n");

/***/ }),
/* 21 */
/*!*********************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/format-log.js ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = formatLog;
exports.log = log;
function typof(v) {
  var s = Object.prototype.toString.call(v);
  return s.substring(8, s.length - 1);
}
function isDebugMode() {
  /* eslint-disable no-undef */
  return typeof __channelId__ === 'string' && __channelId__;
}
function jsonStringifyReplacer(k, p) {
  switch (typof(p)) {
    case 'Function':
      return 'function() { [native code] }';
    default:
      return p;
  }
}
function log(type) {
  for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    args[_key - 1] = arguments[_key];
  }
  console[type].apply(console, args);
}
function formatLog() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  var type = args.shift();
  if (isDebugMode()) {
    args.push(args.pop().replace('at ', 'uni-app:///'));
    return console[type].apply(console, args);
  }
  var msgs = args.map(function (v) {
    var type = Object.prototype.toString.call(v).toLowerCase();
    if (type === '[object object]' || type === '[object array]') {
      try {
        v = '---BEGIN:JSON---' + JSON.stringify(v, jsonStringifyReplacer) + '---END:JSON---';
      } catch (e) {
        v = type;
      }
    } else {
      if (v === null) {
        v = '---NULL---';
      } else if (v === undefined) {
        v = '---UNDEFINED---';
      } else {
        var vType = typof(v).toUpperCase();
        if (vType === 'NUMBER' || vType === 'BOOLEAN') {
          v = '---BEGIN:' + vType + '---' + v + '---END:' + vType + '---';
        } else {
          v = String(v);
        }
      }
    }
    return v;
  });
  var msg = '';
  if (msgs.length > 1) {
    var lastMsg = msgs.pop();
    msg = msgs.join('---COMMA---');
    if (lastMsg.indexOf(' at ') === 0) {
      msg += lastMsg;
    } else {
      msg += '---COMMA---' + lastMsg;
    }
  } else {
    msg = msgs[0];
  }
  console[type](msg);
}

/***/ }),
/* 22 */
/*!***************************************************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue?vue&type=style&index=0&id=bf0a1df8&scoped=true&lang=css& ***!
  \***************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_style_index_0_id_bf0a1df8_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--10-oneOf-0-2!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./dp-tabbar.vue?vue&type=style&index=0&id=bf0a1df8&scoped=true&lang=css& */ 23);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_style_index_0_id_bf0a1df8_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_style_index_0_id_bf0a1df8_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_style_index_0_id_bf0a1df8_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_style_index_0_id_bf0a1df8_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_dp_tabbar_vue_vue_type_style_index_0_id_bf0a1df8_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 23 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!./node_modules/postcss-loader/src??ref--10-oneOf-0-2!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/dp-tabbar/dp-tabbar.vue?vue&type=style&index=0&id=bf0a1df8&scoped=true&lang=css& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = {
  "dp-tabbar": {
    "position": "relative"
  },
  "dp-tabbar-icon": {
    "width": "50rpx",
    "height": "50rpx"
  },
  "dp-tabbar-bar": {
    "position": "fixed",
    "display": "flex",
    "alignItems": "center",
    "flexDirection": "row",
    "width": 100,
    "height": "110rpx",
    "bottom": 0,
    "backgroundColor": "#ffffff",
    "fontSize": "24rpx",
    "color": "#999999",
    "borderTopWidth": "1",
    "borderTopStyle": "solid",
    "borderTopColor": "#efefef",
    "zIndex": 999999,
    "boxSizing": "content-box"
  },
  "dp-tabbar-item": {
    "flex": 1,
    "textAlign": "center",
    "overflow": "hidden",
    "alignItems": "center"
  },
  "dp-tabbar-image-box": {
    "height": "54rpx",
    "marginBottom": "4rpx"
  },
  "dp-tabbar-text": {
    "lineHeight": "30rpx",
    "fontSize": "24rpx"
  },
  "dp-tabbar-bot": {
    "height": "110rpx",
    "width": 100,
    "boxSizing": "content-box"
  },
  "dp-tabbar-module": {
    "position": "fixed",
    "display": "flex",
    "alignItems": "center",
    "flexDirection": "row",
    "width": 100,
    "height": "110rpx",
    "bottom": 0,
    "fontSize": "24rpx",
    "color": "#999999",
    "zIndex": 999999,
    "boxSizing": "content-box"
  },
  "dp-tabbar-cut": {
    "position": "absolute",
    "height": 40,
    "width": 100,
    "top": 60,
    "backgroundColor": "#ffffff"
  },
  "dp-tabbar-sideL": {
    "position": "relative",
    "height": 100,
    "backgroundColor": "#ffffff",
    "flex": 1,
    "display": "flex",
    "alignItems": "center",
    "borderTopLeftRadius": 0,
    "borderTopRightRadius": "28rpx",
    "borderBottomRightRadius": 0,
    "borderBottomLeftRadius": 0
  },
  "dp-tabbar-sideLP": {
    "paddingRight": "40rpx"
  },
  "dp-tabbar-sideR": {
    "position": "relative",
    "height": 100,
    "backgroundColor": "#ffffff",
    "flex": 1,
    "display": "flex",
    "alignItems": "center",
    "borderTopLeftRadius": "28rpx",
    "borderTopRightRadius": 0,
    "borderBottomRightRadius": 0,
    "borderBottomLeftRadius": 0
  },
  "dp-tabbar-sideRP": {
    "paddingLeft": "40rpx"
  },
  "dp-tabbar-center": {
    "position": "relative",
    "width": "104rpx",
    "height": 100,
    "marginTop": 0,
    "marginRight": "-2rpx",
    "marginBottom": 0,
    "marginLeft": "-2rpx"
  },
  "@VERSION": 2
}

/***/ }),
/* 24 */
/*!************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./popmsg.vue?vue&type=template&id=39ec2e44& */ 25);\n/* harmony import */ var _popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./popmsg.vue?vue&type=script&lang=js& */ 27);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 15);\n\nvar renderjs\n\n\nfunction injectStyles (context) {\n  \n  if(!this.options.style){\n          this.options.style = {}\n      }\n      if(Vue.prototype.__merge_style && Vue.prototype.__$appStyle__){\n        Vue.prototype.__merge_style(Vue.prototype.__$appStyle__, this.options.style)\n      }\n      if(Vue.prototype.__merge_style){\n                Vue.prototype.__merge_style(__webpack_require__(/*! ./popmsg.vue?vue&type=style&index=0&lang=css& */ 29).default, this.options.style)\n            }else{\n                Object.assign(this.options.style,__webpack_require__(/*! ./popmsg.vue?vue&type=style&index=0&lang=css& */ 29).default)\n            }\n\n}\n\n/* normalize component */\n\nvar component = Object(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  \"3d2763d1\",\n  false,\n  _popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ninjectStyles.call(component)\ncomponent.options.__file = \"components/popmsg/popmsg.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBbUg7QUFDbkg7QUFDMEQ7QUFDTDtBQUNyRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRDQUE0QyxtQkFBTyxDQUFDLHVEQUErQztBQUNuRyxhQUFhO0FBQ2IsaURBQWlELG1CQUFPLENBQUMsdURBQStDO0FBQ3hHOztBQUVBOztBQUVBO0FBQ29MO0FBQ3BMLGdCQUFnQiwyTEFBVTtBQUMxQixFQUFFLDRFQUFNO0FBQ1IsRUFBRSxpRkFBTTtBQUNSLEVBQUUsMEZBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUscUZBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ0E7QUFDZSxnRiIsImZpbGUiOiIyNC5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzIH0gZnJvbSBcIi4vcG9wbXNnLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD0zOWVjMmU0NCZcIlxudmFyIHJlbmRlcmpzXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL3BvcG1zZy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCJcbmV4cG9ydCAqIGZyb20gXCIuL3BvcG1zZy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCJcbmZ1bmN0aW9uIGluamVjdFN0eWxlcyAoY29udGV4dCkge1xuICBcbiAgaWYoIXRoaXMub3B0aW9ucy5zdHlsZSl7XG4gICAgICAgICAgdGhpcy5vcHRpb25zLnN0eWxlID0ge31cbiAgICAgIH1cbiAgICAgIGlmKFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZSAmJiBWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18pe1xuICAgICAgICBWdWUucHJvdG90eXBlLl9fbWVyZ2Vfc3R5bGUoVnVlLnByb3RvdHlwZS5fXyRhcHBTdHlsZV9fLCB0aGlzLm9wdGlvbnMuc3R5bGUpXG4gICAgICB9XG4gICAgICBpZihWdWUucHJvdG90eXBlLl9fbWVyZ2Vfc3R5bGUpe1xuICAgICAgICAgICAgICAgIFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZShyZXF1aXJlKFwiLi9wb3Btc2cudnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmbGFuZz1jc3MmXCIpLmRlZmF1bHQsIHRoaXMub3B0aW9ucy5zdHlsZSlcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIE9iamVjdC5hc3NpZ24odGhpcy5vcHRpb25zLnN0eWxlLHJlcXVpcmUoXCIuL3BvcG1zZy52dWU/dnVlJnR5cGU9c3R5bGUmaW5kZXg9MCZsYW5nPWNzcyZcIikuZGVmYXVsdClcbiAgICAgICAgICAgIH1cblxufVxuXG4vKiBub3JtYWxpemUgY29tcG9uZW50ICovXG5pbXBvcnQgbm9ybWFsaXplciBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9ydW50aW1lL2NvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBudWxsLFxuICBcIjNkMjc2M2QxXCIsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5pbmplY3RTdHlsZXMuY2FsbChjb21wb25lbnQpXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcImNvbXBvbmVudHMvcG9wbXNnL3BvcG1zZy52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///24\n");

/***/ }),
/* 25 */
/*!*******************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue?vue&type=template&id=39ec2e44& ***!
  \*******************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./popmsg.vue?vue&type=template&id=39ec2e44& */ 26);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_template_id_39ec2e44___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 26 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue?vue&type=template&id=39ec2e44& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    {
      staticClass: ["popmsg"],
      class:
        _vm.popmsg == 1 ? "popmsg-show" : _vm.popmsg == 2 ? "popmsg-hide" : "",
      attrs: { dataUrl: _vm.tourl },
      on: { click: _vm.gotourl },
    },
    [
      _vm.logo
        ? _c("u-image", {
            staticClass: ["popmsg-pic", "flex0"],
            attrs: { src: _vm.logo },
          })
        : _vm._e(),
      _c("view", { staticClass: ["popmsg-content"] }, [
        _c("view", { staticClass: ["popmsg-content-title"] }, [
          _c("u-text", [_vm._v(_vm._s(_vm.title))]),
        ]),
        _vm.desc
          ? _c("view", { staticClass: ["popmsg-content-desc"] }, [
              _c("u-text", [_vm._v(_vm._s(_vm.desc))]),
            ])
          : _vm._e(),
      ]),
      _c(
        "view",
        { staticClass: ["popmsg-close"], on: { click: _vm.close } },
        [
          _c("u-image", {
            staticClass: ["popmsg-close-img"],
            attrs: { src: _vm.pre_url + "/static/img/close2.png" },
          }),
        ],
        1
      ),
    ],
    1
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 27 */
/*!*************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib??ref--5-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./popmsg.vue?vue&type=script&lang=js& */ 28);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQXdkLENBQWdCLG9mQUFHLEVBQUMiLCJmaWxlIjoiMjcuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbW9kIGZyb20gXCItIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/cmVmLS01LTAhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXIvaW5kZXguanM/P3JlZi0tNS0xIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vcG9wbXNnLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P3JlZi0tNS0wIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTUtMSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL3BvcG1zZy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///27\n");

/***/ }),
/* 28 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--5-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("/* WEBPACK VAR INJECTION */(function(__f__) {\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\nvar _default = {\n  props: {\n    //popmsg:{default:false},\n    //popdata:{default:{}},\n    //duration: {type: Number,default: 3000}\n  },\n  data: function data() {\n    return {\n      popmsg: 0,\n      logo: '',\n      title: '',\n      desc: '',\n      tourl: '',\n      duration: 0,\n      pre_url: getApp().globalData.pre_url\n    };\n  },\n  methods: {\n    open: function open(data) {\n      var _this = this;\n      __f__(\"log\", data, \" at components/popmsg/popmsg.vue:31\");\n      if (data.type == 'tokefu') {\n        this.logo = data.data.headimg;\n        this.title = data.data.nickname + ' 发来消息';\n        this.desc = data.data.content;\n        this.tourl = '/admin/kefu/message?mid=' + data.data.mid;\n      } else if (data.type == 'tokehu') {\n        this.logo = data.data.uheadimg;\n        this.title = data.data.unickname + ' 发来消息';\n        this.desc = data.data.content;\n        this.tourl = '/pages/kefu/index?bid=' + data.data.bid;\n      } else if (data.type == 'peisong') {\n        this.logo = '';\n        this.title = data.data.title;\n        this.desc = data.data.desc;\n        if (data.data.type == 1) {\n          this.tourl = '/activity/peisong/orderlist';\n        } else {\n          this.tourl = '/activity/peisong/dating';\n        }\n      } else {\n        this.logo = '';\n        this.title = data.data.title;\n        this.desc = data.data.desc;\n        this.tourl = data.data.url;\n      }\n      this.popmsg = 1;\n      var innerAudioContext = uni.createInnerAudioContext();\n      innerAudioContext.autoplay = true;\n      innerAudioContext.src = this.pre_url + '/static/chat/default.mp3';\n      innerAudioContext.onPlay(function () {\n        __f__(\"log\", '开始播放', \" at components/popmsg/popmsg.vue:62\");\n      });\n      if (this.duration === 0) return;\n      clearTimeout(this.popuptimer);\n      this.popuptimer = setTimeout(function () {\n        _this.close();\n      }, this.duration);\n    },\n    close: function close() {\n      this.popmsg = 2;\n      clearTimeout(this.popuptimer);\n    },\n    gotourl: function gotourl(e) {\n      this.close();\n      this.goto(e);\n    }\n  }\n};\nexports.default = _default;\n/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/format-log.js */ 21)[\"default\"]))//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tcG9uZW50cy9wb3Btc2cvcG9wbXNnLnZ1ZSJdLCJuYW1lcyI6WyJwcm9wcyIsImRhdGEiLCJwb3Btc2ciLCJsb2dvIiwidGl0bGUiLCJkZXNjIiwidG91cmwiLCJkdXJhdGlvbiIsInByZV91cmwiLCJtZXRob2RzIiwib3BlbiIsImlubmVyQXVkaW9Db250ZXh0IiwiY2xlYXJUaW1lb3V0IiwiY2xvc2UiLCJnb3RvdXJsIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O2VBV0E7RUFDQUE7SUFDQTtJQUNBO0lBQ0E7RUFBQSxDQUNBO0VBQ0FDO0lBQ0E7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7SUFDQTtFQUNBO0VBQ0FDO0lBQ0FDO01BQUE7TUFDQTtNQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7TUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO01BQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtVQUNBO1FBQ0E7VUFDQTtRQUNBO01BQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBQztNQUNBQTtNQUNBQTtRQUNBO01BQ0E7TUFHQTtNQUNBQztNQUNBO1FBQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQUQ7SUFDQTtJQUNBRTtNQUNBO01BQ0E7SUFDQTtFQUNBO0FBQ0E7QUFBQSwyQiIsImZpbGUiOiIyOC5qcyIsInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cclxuXHQ8dmlldyBjbGFzcz1cInBvcG1zZ1wiIDpjbGFzcz1cInBvcG1zZz09MT8ncG9wbXNnLXNob3cnOihwb3Btc2c9PTI/J3BvcG1zZy1oaWRlJzonJylcIiBAdGFwPVwiZ290b3VybFwiIDpkYXRhLXVybD1cInRvdXJsXCI+XHJcblx0XHQ8aW1hZ2UgY2xhc3M9XCJwb3Btc2ctcGljIGZsZXgwXCIgOnNyYz1cImxvZ29cIiB2LWlmPVwibG9nb1wiLz5cclxuXHRcdDx2aWV3IGNsYXNzPVwicG9wbXNnLWNvbnRlbnRcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJwb3Btc2ctY29udGVudC10aXRsZVwiPnt7dGl0bGV9fTwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJwb3Btc2ctY29udGVudC1kZXNjXCIgdi1pZj1cImRlc2NcIj57e2Rlc2N9fTwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHRcdDx2aWV3IGNsYXNzPVwicG9wbXNnLWNsb3NlXCIgQHRhcC5zdG9wPVwiY2xvc2VcIj48aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL2Nsb3NlMi5wbmcnXCIgY2xhc3M9XCJwb3Btc2ctY2xvc2UtaW1nXCIvPjwvdmlldz5cclxuXHQ8L3ZpZXc+XHJcbjwvdGVtcGxhdGU+XHJcbjxzY3JpcHQ+XHJcblx0ZXhwb3J0IGRlZmF1bHQge1xyXG5cdFx0cHJvcHM6IHtcclxuXHRcdFx0Ly9wb3Btc2c6e2RlZmF1bHQ6ZmFsc2V9LFxyXG5cdFx0XHQvL3BvcGRhdGE6e2RlZmF1bHQ6e319LFxyXG5cdFx0XHQvL2R1cmF0aW9uOiB7dHlwZTogTnVtYmVyLGRlZmF1bHQ6IDMwMDB9XHJcblx0XHR9LFxyXG5cdFx0ZGF0YSgpIHtcclxuXHRcdFx0cmV0dXJuIHtcclxuXHRcdFx0XHRwb3Btc2c6MCxcclxuXHRcdFx0XHRsb2dvOicnLFxyXG5cdFx0XHRcdHRpdGxlOicnLFxyXG5cdFx0XHRcdGRlc2M6JycsXHJcblx0XHRcdFx0dG91cmw6JycsXHJcblx0XHRcdFx0ZHVyYXRpb246MCxcclxuXHRcdFx0XHRwcmVfdXJsOmdldEFwcCgpLmdsb2JhbERhdGEucHJlX3VybFxyXG5cdFx0XHR9XHJcblx0XHR9LFxyXG5cdFx0bWV0aG9kczoge1xyXG5cdFx0XHRvcGVuKGRhdGEpIHtcclxuXHRcdFx0XHRjb25zb2xlLmxvZyhkYXRhKTtcclxuXHRcdFx0XHRpZihkYXRhLnR5cGU9PSd0b2tlZnUnKXtcclxuXHRcdFx0XHRcdHRoaXMubG9nbyA9IGRhdGEuZGF0YS5oZWFkaW1nO1xyXG5cdFx0XHRcdFx0dGhpcy50aXRsZSA9IGRhdGEuZGF0YS5uaWNrbmFtZSsnIOWPkeadpea2iOaBryc7XHJcblx0XHRcdFx0XHR0aGlzLmRlc2MgPSBkYXRhLmRhdGEuY29udGVudDtcclxuXHRcdFx0XHRcdHRoaXMudG91cmwgPSAnL2FkbWluL2tlZnUvbWVzc2FnZT9taWQ9JytkYXRhLmRhdGEubWlkO1xyXG5cdFx0XHRcdH1lbHNlIGlmKGRhdGEudHlwZT09J3Rva2VodScpe1xyXG5cdFx0XHRcdFx0dGhpcy5sb2dvID0gZGF0YS5kYXRhLnVoZWFkaW1nO1xyXG5cdFx0XHRcdFx0dGhpcy50aXRsZSA9IGRhdGEuZGF0YS51bmlja25hbWUrJyDlj5HmnaXmtojmga8nO1xyXG5cdFx0XHRcdFx0dGhpcy5kZXNjID0gZGF0YS5kYXRhLmNvbnRlbnQ7XHJcblx0XHRcdFx0XHR0aGlzLnRvdXJsID0gJy9wYWdlcy9rZWZ1L2luZGV4P2JpZD0nK2RhdGEuZGF0YS5iaWQ7XHJcblx0XHRcdFx0fWVsc2UgaWYoZGF0YS50eXBlPT0ncGVpc29uZycpe1xyXG5cdFx0XHRcdFx0dGhpcy5sb2dvID0gJyc7XHJcblx0XHRcdFx0XHR0aGlzLnRpdGxlID0gZGF0YS5kYXRhLnRpdGxlO1xyXG5cdFx0XHRcdFx0dGhpcy5kZXNjID0gZGF0YS5kYXRhLmRlc2M7XHJcblx0XHRcdFx0XHRpZihkYXRhLmRhdGEudHlwZT09MSl7XHJcblx0XHRcdFx0XHRcdHRoaXMudG91cmwgPSAnL2FjdGl2aXR5L3BlaXNvbmcvb3JkZXJsaXN0JztcclxuXHRcdFx0XHRcdH1lbHNle1xyXG5cdFx0XHRcdFx0XHR0aGlzLnRvdXJsID0gJy9hY3Rpdml0eS9wZWlzb25nL2RhdGluZyc7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fWVsc2V7XHJcblx0XHRcdFx0XHR0aGlzLmxvZ28gPSAnJztcclxuXHRcdFx0XHRcdHRoaXMudGl0bGUgPSBkYXRhLmRhdGEudGl0bGU7XHJcblx0XHRcdFx0XHR0aGlzLmRlc2MgPSBkYXRhLmRhdGEuZGVzYztcclxuXHRcdFx0XHRcdHRoaXMudG91cmwgPSBkYXRhLmRhdGEudXJsO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHR0aGlzLnBvcG1zZyA9IDE7XHJcblx0XHRcdFx0Y29uc3QgaW5uZXJBdWRpb0NvbnRleHQgPSB1bmkuY3JlYXRlSW5uZXJBdWRpb0NvbnRleHQoKTtcclxuXHRcdFx0XHRpbm5lckF1ZGlvQ29udGV4dC5hdXRvcGxheSA9IHRydWU7XHJcblx0XHRcdFx0aW5uZXJBdWRpb0NvbnRleHQuc3JjID0gdGhpcy5wcmVfdXJsICsgJy9zdGF0aWMvY2hhdC9kZWZhdWx0Lm1wMyc7XHJcblx0XHRcdFx0aW5uZXJBdWRpb0NvbnRleHQub25QbGF5KCgpID0+IHtcclxuXHRcdFx0XHRcdGNvbnNvbGUubG9nKCflvIDlp4vmkq3mlL4nKTtcclxuXHRcdFx0XHR9KTtcclxuXHJcblxyXG5cdFx0XHRcdGlmICh0aGlzLmR1cmF0aW9uID09PSAwKSByZXR1cm5cclxuXHRcdFx0XHRjbGVhclRpbWVvdXQodGhpcy5wb3B1cHRpbWVyKVxyXG5cdFx0XHRcdHRoaXMucG9wdXB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xyXG5cdFx0XHRcdFx0dGhpcy5jbG9zZSgpO1xyXG5cdFx0XHRcdH0sIHRoaXMuZHVyYXRpb24pO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRjbG9zZSgpIHtcclxuXHRcdFx0XHR0aGlzLnBvcG1zZyA9IDI7XHJcblx0XHRcdFx0Y2xlYXJUaW1lb3V0KHRoaXMucG9wdXB0aW1lcilcclxuXHRcdFx0fSxcclxuXHRcdFx0Z290b3VybChlKXtcclxuXHRcdFx0XHR0aGlzLmNsb3NlKCk7XHJcblx0XHRcdFx0dGhpcy5nb3RvKGUpO1xyXG5cdFx0XHR9XHJcblx0XHR9XHJcblx0fVxyXG48L3NjcmlwdD5cclxuPHN0eWxlPlxyXG4ucG9wbXNne3dpZHRoOiAxMDAlO2hlaWdodDoxMDBycHg7YmFja2dyb3VuZDpyZ2JhKDAsMCwwLDAuNyk7cG9zaXRpb246IGZpeGVkO3otaW5kZXg6OTk5O2NvbG9yOiNmZmY7Zm9udC1zaXplOjI4cnB4O3RvcDotMTAwcnB4O3RleHQtYWxpZ246IGxlZnQ7cGFkZGluZzoxNXJweCAyMHJweDtvdmVyZmxvdzpoaWRkZW47ZGlzcGxheTpub25lfVxyXG4ucG9wbXNnLXNob3d7ZGlzcGxheTpmbGV4O3RvcDogMHJweDthbmltYXRpb246IHBvcG1zZy1zaG93IDAuMnM7YW5pbWF0aW9uLXRpbWluZy1mdW5jdGlvbjplYXNlO31cclxuQGtleWZyYW1lcyBwb3Btc2ctc2hvd3tmcm9tIHt0b3A6LTEwMHJweDt9dG8ge3RvcDowcnB4O319XHJcbi5wb3Btc2ctaGlkZXt0b3A6IC0xMDBycHg7YW5pbWF0aW9uOiBwb3Btc2ctaGlkZSAwLjJzO2FuaW1hdGlvbi10aW1pbmctZnVuY3Rpb246ZWFzZTt9XHJcbkBrZXlmcmFtZXMgcG9wbXNnLWhpZGV7ZnJvbSB7dG9wOjBycHg7fXRvIHt0b3A6LTEwMHJweDt9fVxyXG5cclxuLnBvcG1zZy1waWN7d2lkdGg6NzBycHg7aGVpZ2h0OjcwcnB4O2JvcmRlci1yYWRpdXM6OHJweDttYXJnaW4tcmlnaHQ6MTBycHg7fVxyXG4ucG9wbXNnLWNvbnRlbnR7ZmxleDoxO2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47anVzdGlmeS1jb250ZW50OmNlbnRlcjtvdmVyZmxvdzpoaWRkZW59XHJcbi5wb3Btc2ctY29udGVudC10aXRsZXtoZWlnaHQ6NDBycHg7bGluZS1oZWlnaHQ6NDBycHg7Zm9udC13ZWlnaHQ6Ym9sZDtkaXNwbGF5Oi13ZWJraXQtYm94Oy13ZWJraXQtYm94LW9yaWVudDp2ZXJ0aWNhbDstd2Via2l0LWxpbmUtY2xhbXA6MTtvdmVyZmxvdzpoaWRkZW47fVxyXG4ucG9wbXNnLWNvbnRlbnQtZGVzY3tjb2xvcjojZWVlO2hlaWdodDozMHJweDtsaW5lLWhlaWdodDozMHJweDtmb250LXNpemU6MjBycHg7ZGlzcGxheTotd2Via2l0LWJveDstd2Via2l0LWJveC1vcmllbnQ6dmVydGljYWw7LXdlYmtpdC1saW5lLWNsYW1wOjE7b3ZlcmZsb3c6aGlkZGVuO31cclxuLnBvcG1zZy1jbG9zZXttYXJnaW4tdG9wOjZycHg7d2lkdGg6NTBycHg7aGVpZ2h0OjUwcnB4O2JvcmRlci1yYWRpdXM6NTAlO2JvcmRlcjoxcHggc29saWQgI2FhYTtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7b3BhY2l0eTowLjd9XHJcbi5wb3Btc2ctY2xvc2UtaW1ne3dpZHRoOjIycnB4O2hlaWdodDoyMnJweH1cclxuPC9zdHlsZT4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///28\n");

/***/ }),
/* 29 */
/*!*********************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue?vue&type=style&index=0&lang=css& ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--10-oneOf-0-2!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./popmsg.vue?vue&type=style&index=0&lang=css& */ 30);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_popmsg_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 30 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!./node_modules/postcss-loader/src??ref--10-oneOf-0-2!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/popmsg/popmsg.vue?vue&type=style&index=0&lang=css& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = {
  "popmsg": {
    "width": 100,
    "height": "100rpx",
    "backgroundColor": "rgba(0,0,0,0.7)",
    "position": "fixed",
    "zIndex": 999,
    "color": "#ffffff",
    "fontSize": "28rpx",
    "top": "-100rpx",
    "textAlign": "left",
    "paddingTop": "15rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "15rpx",
    "paddingLeft": "20rpx",
    "overflow": "hidden"
  },
  "popmsg-show": {
    "display": "flex",
    "top": "0rpx",
    "animation": "popmsg-show 0.2s",
    "animationTimingFunction": "ease"
  },
  "popmsg-hide": {
    "top": "-100rpx",
    "animation": "popmsg-hide 0.2s",
    "animationTimingFunction": "ease"
  },
  "popmsg-pic": {
    "width": "70rpx",
    "height": "70rpx",
    "borderRadius": "8rpx",
    "marginRight": "10rpx"
  },
  "popmsg-content": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "justifyContent": "center",
    "overflow": "hidden"
  },
  "popmsg-content-title": {
    "height": "40rpx",
    "lineHeight": "40rpx",
    "fontWeight": "bold",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 1,
    "overflow": "hidden"
  },
  "popmsg-content-desc": {
    "color": "#eeeeee",
    "height": "30rpx",
    "lineHeight": "30rpx",
    "fontSize": "20rpx",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 1,
    "overflow": "hidden"
  },
  "popmsg-close": {
    "marginTop": "6rpx",
    "width": "50rpx",
    "height": "50rpx",
    "borderRadius": 50,
    "borderWidth": "1",
    "borderStyle": "solid",
    "borderColor": "#aaaaaa",
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center",
    "opacity": 0.7
  },
  "popmsg-close-img": {
    "width": "22rpx",
    "height": "22rpx"
  },
  "@VERSION": 2
}

/***/ }),
/* 31 */
/*!************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/wxface/wxface.vue ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./wxface.vue?vue&type=template&id=e8df02f8& */ 32);\n/* harmony import */ var _wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./wxface.vue?vue&type=script&lang=js& */ 34);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 15);\n\nvar renderjs\n\n\nfunction injectStyles (context) {\n  \n  if(!this.options.style){\n          this.options.style = {}\n      }\n      if(Vue.prototype.__merge_style && Vue.prototype.__$appStyle__){\n        Vue.prototype.__merge_style(Vue.prototype.__$appStyle__, this.options.style)\n      }\n      if(Vue.prototype.__merge_style){\n                Vue.prototype.__merge_style(__webpack_require__(/*! ./wxface.vue?vue&type=style&index=0&lang=css& */ 36).default, this.options.style)\n            }else{\n                Object.assign(this.options.style,__webpack_require__(/*! ./wxface.vue?vue&type=style&index=0&lang=css& */ 36).default)\n            }\n\n}\n\n/* normalize component */\n\nvar component = Object(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(\n  _wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  _wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__[\"render\"],\n  _wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__[\"staticRenderFns\"],\n  false,\n  null,\n  null,\n  \"e26897de\",\n  false,\n  _wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__[\"components\"],\n  renderjs\n)\n\ninjectStyles.call(component)\ncomponent.options.__file = \"components/wxface/wxface.vue\"\n/* harmony default export */ __webpack_exports__[\"default\"] = (component.exports);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBbUg7QUFDbkg7QUFDMEQ7QUFDTDtBQUNyRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRDQUE0QyxtQkFBTyxDQUFDLHVEQUErQztBQUNuRyxhQUFhO0FBQ2IsaURBQWlELG1CQUFPLENBQUMsdURBQStDO0FBQ3hHOztBQUVBOztBQUVBO0FBQ29MO0FBQ3BMLGdCQUFnQiwyTEFBVTtBQUMxQixFQUFFLDRFQUFNO0FBQ1IsRUFBRSxpRkFBTTtBQUNSLEVBQUUsMEZBQWU7QUFDakI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUscUZBQVU7QUFDWjtBQUNBOztBQUVBO0FBQ0E7QUFDZSxnRiIsImZpbGUiOiIzMS5qcyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHJlbmRlciwgc3RhdGljUmVuZGVyRm5zLCByZWN5Y2xhYmxlUmVuZGVyLCBjb21wb25lbnRzIH0gZnJvbSBcIi4vd3hmYWNlLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1lOGRmMDJmOCZcIlxudmFyIHJlbmRlcmpzXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL3d4ZmFjZS52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCJcbmV4cG9ydCAqIGZyb20gXCIuL3d4ZmFjZS52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCJcbmZ1bmN0aW9uIGluamVjdFN0eWxlcyAoY29udGV4dCkge1xuICBcbiAgaWYoIXRoaXMub3B0aW9ucy5zdHlsZSl7XG4gICAgICAgICAgdGhpcy5vcHRpb25zLnN0eWxlID0ge31cbiAgICAgIH1cbiAgICAgIGlmKFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZSAmJiBWdWUucHJvdG90eXBlLl9fJGFwcFN0eWxlX18pe1xuICAgICAgICBWdWUucHJvdG90eXBlLl9fbWVyZ2Vfc3R5bGUoVnVlLnByb3RvdHlwZS5fXyRhcHBTdHlsZV9fLCB0aGlzLm9wdGlvbnMuc3R5bGUpXG4gICAgICB9XG4gICAgICBpZihWdWUucHJvdG90eXBlLl9fbWVyZ2Vfc3R5bGUpe1xuICAgICAgICAgICAgICAgIFZ1ZS5wcm90b3R5cGUuX19tZXJnZV9zdHlsZShyZXF1aXJlKFwiLi93eGZhY2UudnVlP3Z1ZSZ0eXBlPXN0eWxlJmluZGV4PTAmbGFuZz1jc3MmXCIpLmRlZmF1bHQsIHRoaXMub3B0aW9ucy5zdHlsZSlcbiAgICAgICAgICAgIH1lbHNle1xuICAgICAgICAgICAgICAgIE9iamVjdC5hc3NpZ24odGhpcy5vcHRpb25zLnN0eWxlLHJlcXVpcmUoXCIuL3d4ZmFjZS52dWU/dnVlJnR5cGU9c3R5bGUmaW5kZXg9MCZsYW5nPWNzcyZcIikuZGVmYXVsdClcbiAgICAgICAgICAgIH1cblxufVxuXG4vKiBub3JtYWxpemUgY29tcG9uZW50ICovXG5pbXBvcnQgbm9ybWFsaXplciBmcm9tIFwiIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9ydW50aW1lL2NvbXBvbmVudE5vcm1hbGl6ZXIuanNcIlxudmFyIGNvbXBvbmVudCA9IG5vcm1hbGl6ZXIoXG4gIHNjcmlwdCxcbiAgcmVuZGVyLFxuICBzdGF0aWNSZW5kZXJGbnMsXG4gIGZhbHNlLFxuICBudWxsLFxuICBudWxsLFxuICBcImUyNjg5N2RlXCIsXG4gIGZhbHNlLFxuICBjb21wb25lbnRzLFxuICByZW5kZXJqc1xuKVxuXG5pbmplY3RTdHlsZXMuY2FsbChjb21wb25lbnQpXG5jb21wb25lbnQub3B0aW9ucy5fX2ZpbGUgPSBcImNvbXBvbmVudHMvd3hmYWNlL3d4ZmFjZS52dWVcIlxuZXhwb3J0IGRlZmF1bHQgY29tcG9uZW50LmV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///31\n");

/***/ }),
/* 32 */
/*!*******************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/wxface/wxface.vue?vue&type=template&id=e8df02f8& ***!
  \*******************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./wxface.vue?vue&type=template&id=e8df02f8& */ 33);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_template_recycle_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_template_id_e8df02f8___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),
/* 33 */
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/template.recycle.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/wxface/wxface.vue?vue&type=template&id=e8df02f8& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "scroll-view",
    {
      staticClass: ["wxface-dialog"],
      attrs: { id: "facedialog", scrollY: "true" },
    },
    _vm._l(_vm.facelist, function (item, index) {
      return index != 24 && index != 35
        ? _c(
            "view",
            {
              staticClass: ["wxface-face-item"],
              attrs: { dataFace: item },
              on: { click: _vm.selectface },
            },
            [
              _c("u-image", {
                staticClass: ["wxface-face-image"],
                attrs: {
                  src: _vm.pre_url + "/static/chat/wxface/" + index + ".png",
                },
              }),
            ],
            1
          )
        : _vm._e()
    }),
    0
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),
/* 34 */
/*!*************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/wxface/wxface.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib??ref--5-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./wxface.vue?vue&type=script&lang=js& */ 35);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQXdkLENBQWdCLG9mQUFHLEVBQUMiLCJmaWxlIjoiMzQuanMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbW9kIGZyb20gXCItIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/cmVmLS01LTAhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3dlYnBhY2stcHJlcHJvY2Vzcy1sb2FkZXIvaW5kZXguanM/P3JlZi0tNS0xIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy92dWUtbG9hZGVyL2xpYi9pbmRleC5qcz8/dnVlLWxvYWRlci1vcHRpb25zIS4vd3hmYWNlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZcIjsgZXhwb3J0IGRlZmF1bHQgbW9kOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P3JlZi0tNS0wIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTUtMSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL3d4ZmFjZS52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anMmXCIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///34\n");

/***/ }),
/* 35 */
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--5-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/wxface/wxface.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("\n\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\n//\n//\n//\n//\n\nvar app = getApp();\nvar _default = {\n  data: function data() {\n    return {\n      pre_url: app.globalData.pre_url,\n      facelist: ['[微笑]', '[撇嘴]', '[色]', '[发呆]', '[得意]', '[流泪]', '[害羞]', '[闭嘴]', '[睡]', '[大哭]', '[尴尬]', '[发怒]', '[调皮]', '[呲牙]', '[惊讶]', '[难过]', '[酷]', '[囧]', '[抓狂]', '[吐]', '[偷笑]', '[愉快]', '[白眼]', '[傲慢]', '[吃饭]', '[困]', '[惊恐]', '[流汗]', '[憨笑]', '[悠闲]', '[奋斗]', '[咒骂]', '[疑问]', '[嘘]', '[晕]', '[折磨]', '[衰]', '[骷髅]', '[敲打]', '[再见]', '[擦汗]', '[抠鼻]', '[鼓掌]', '[糗大了]', '[坏笑]', '[左哼哼]', '[右哼哼]', '[哈欠]', '[鄙视]', '[委屈]', '[快哭了]', '[阴险]', '[亲亲]', '[吓]', '[可怜]', '[菜刀]', '[西瓜]', '[啤酒]', '[篮球]', '[乒乓]', '[咖啡]', '[饭]', '[猪头]', '[玫瑰]', '[凋谢]', '[嘴唇]', '[爱心]', '[心碎]', '[蛋糕]', '[闪电]', '[炸弹]', '[刀]', '[足球]', '[瓢虫]', '[便便]', '[月亮]', '[太阳]', '[礼物]', '[拥抱]', '[强]', '[弱]', '[握手]', '[胜利]', '[抱拳]', '[勾引]', '[拳头]', '[差劲]', '[爱你]', '[NO]', '[OK]', '[跳跳]', '[发抖]', '[怄火]', '[转圈]']\n    };\n  },\n  props: {\n    params: {},\n    data: {}\n  },\n  methods: {\n    selectface: function selectface(e) {\n      var face = e.currentTarget.dataset.face;\n      this.$emit('selectface', face);\n    }\n  }\n};\nexports.default = _default;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vY29tcG9uZW50cy93eGZhY2Uvd3hmYWNlLnZ1ZSJdLCJuYW1lcyI6WyJkYXRhIiwicHJlX3VybCIsImZhY2VsaXN0IiwicHJvcHMiLCJwYXJhbXMiLCJtZXRob2RzIiwic2VsZWN0ZmFjZSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFLQTtBQUFBLGVBQ0E7RUFDQUE7SUFDQTtNQUNBQztNQUNBQztJQUNBO0VBQ0E7RUFDQUM7SUFDQUM7SUFDQUo7RUFDQTtFQUNBSztJQUNBQztNQUNBO01BQ0E7SUFDQTtFQUNBO0FBQ0E7QUFBQSIsImZpbGUiOiIzNS5qcyIsInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cclxuPHNjcm9sbC12aWV3IGNsYXNzPVwid3hmYWNlLWRpYWxvZ1wiIGlkPVwiZmFjZWRpYWxvZ1wiIHNjcm9sbC15PVwidHJ1ZVwiPlxyXG48dmlldyBjbGFzcz1cInd4ZmFjZS1mYWNlLWl0ZW1cIiBAdGFwPVwic2VsZWN0ZmFjZVwiIDpkYXRhLWZhY2U9XCJpdGVtXCIgdi1mb3I9XCIoaXRlbSxpbmRleCkgaW4gZmFjZWxpc3RcIiB2LWlmPVwiaW5kZXghPTI0ICYmIGluZGV4IT0zNVwiPjxpbWFnZSBjbGFzcz1cInd4ZmFjZS1mYWNlLWltYWdlXCIgOnNyYz1cInByZV91cmwgKyAnL3N0YXRpYy9jaGF0L3d4ZmFjZS8nK2luZGV4KycucG5nJ1wiPjwvaW1hZ2U+PC92aWV3Pjwvc2Nyb2xsLXZpZXc+XHJcbjwvdGVtcGxhdGU+XHJcbjxzY3JpcHQ+XHJcblx0dmFyIGFwcCA9IGdldEFwcCgpO1xyXG5cdGV4cG9ydCBkZWZhdWx0IHtcclxuXHRcdGRhdGEoKXtcclxuXHRcdFx0cmV0dXJuIHtcclxuXHRcdFx0XHRwcmVfdXJsOmFwcC5nbG9iYWxEYXRhLnByZV91cmwsXHJcblx0XHRcdFx0ZmFjZWxpc3Q6Wydb5b6u56yRXScsJ1vmkoflmLRdJywnW+iJsl0nLCdb5Y+R5ZGGXScsJ1vlvpfmhI9dJywnW+a1geazql0nLCdb5a6z576eXScsJ1vpl63lmLRdJywnW+edoV0nLCdb5aSn5ZOtXScsJ1vlsLTlsKxdJywnW+WPkeaAkl0nLCdb6LCD55quXScsJ1vlkbLniZldJywnW+aDiuiutl0nLCdb6Zq+6L+HXScsJ1vphbddJywnW+Wbp10nLCdb5oqT54uCXScsJ1vlkJBdJywnW+WBt+eskV0nLCdb5oSJ5b+rXScsJ1vnmb3nnLxdJywnW+WCsuaFol0nLCdb5ZCD6aWtXScsJ1vlm7BdJywnW+aDiuaBkF0nLCdb5rWB5rGXXScsJ1vmhqjnrJFdJywnW+aCoOmXsl0nLCdb5aWL5paXXScsJ1vlkpLpqoJdJywnW+eWkemXrl0nLCdb5ZiYXScsJ1vmmZVdJywnW+aKmOejqF0nLCdb6KGwXScsJ1vpqrfpq4VdJywnW+aVsuaJk10nLCdb5YaN6KeBXScsJ1vmk6bmsZddJywnW+aKoOm8u10nLCdb6byT5o6MXScsJ1vns5flpKfkuoZdJywnW+Wdj+eskV0nLCdb5bem5ZO85ZO8XScsJ1vlj7Plk7zlk7xdJywnW+WTiOasoF0nLCdb6YSZ6KeGXScsJ1vlp5TlsYhdJywnW+W/q+WTreS6hl0nLCdb6Zi06ZmpXScsJ1vkurLkurJdJywnW+WQk10nLCdb5Y+v5oCcXScsJ1voj5zliIBdJywnW+ilv+eTnF0nLCdb5ZWk6YWSXScsJ1vnr67nkINdJywnW+S5kuS5k10nLCdb5ZKW5ZWhXScsJ1vppa1dJywnW+eMquWktF0nLCdb546r55GwXScsJ1vlh4vosKJdJywnW+WYtOWUh10nLCdb54ix5b+DXScsJ1vlv4Pnoo5dJywnW+ibi+ezlV0nLCdb6Zeq55S1XScsJ1vngrjlvLldJywnW+WIgF0nLCdb6Laz55CDXScsJ1vnk6LomatdJywnW+S+v+S+v10nLCdb5pyI5LquXScsJ1vlpKrpmLNdJywnW+ekvOeJqV0nLCdb5oul5oqxXScsJ1vlvLpdJywnW+W8sV0nLCdb5o+h5omLXScsJ1vog5zliKldJywnW+aKseaLs10nLCdb5Yu+5byVXScsJ1vmi7PlpLRdJywnW+W3ruWKsl0nLCdb54ix5L2gXScsJ1tOT10nLCdbT0tdJywnW+i3s+i3s10nLCdb5Y+R5oqWXScsJ1vmgITngatdJywnW+i9rOWciF0nXVxyXG5cdFx0XHR9XHJcblx0XHR9LFxyXG5cdFx0cHJvcHM6IHtcclxuXHRcdFx0cGFyYW1zOnt9LFxyXG5cdFx0XHRkYXRhOnt9XHJcblx0XHR9LFxyXG5cdFx0bWV0aG9kczp7XHJcblx0XHRcdHNlbGVjdGZhY2U6ZnVuY3Rpb24oZSl7XHJcblx0XHRcdFx0dmFyIGZhY2UgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5mYWNlXHJcblx0XHRcdFx0dGhpcy4kZW1pdCgnc2VsZWN0ZmFjZScsZmFjZSk7XHJcblx0XHRcdH1cclxuXHRcdH1cclxuXHR9XHJcbjwvc2NyaXB0PlxyXG48c3R5bGU+XHJcblxyXG4ud3hmYWNlLWRpYWxvZ3t3aWR0aDo3MDBycHg7cG9zaXRpb246IGZpeGVkOyBib3R0b206IGNhbGMoZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pICsgMTIwcnB4KTsgbGVmdDoyMHJweDsgcmlnaHQ6IDIwcnB4OyBtYXJnaW46IDAgYXV0bztiYWNrZ3JvdW5kOiNmZmY7ei1pbmRleDo5O2hlaWdodDo0MDBycHg7cGFkZGluZzogMjBycHg7Ym94LXNoYWRvdzogNHJweCA4cnB4IDE2cnB4IDEwcnB4IHJnYmEoMCwwLDAsMC4xKTtib3JkZXItcmFkaXVzOiAxMHJweDt9XHJcbi53eGZhY2UtZmFjZXt3aWR0aDo3MDBycHg7cG9zaXRpb246cmVsYXRpdmU7IG1heC1oZWlnaHQ6NDAwcnB4OyBvdmVyZmxvdzogYXV0bzsgcGFkZGluZzogMjBycHg7IGZvbnQtc2l6ZTogMDtkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246cm93O2ZsZXgtd3JhcDp3cmFwfVxyXG4ud3hmYWNlLWZhY2UtaXRlbXtjdXJzb3I6IHBvaW50ZXI7IGRpc3BsYXk6IGlubGluZS1ibG9jazsgdmVydGljYWwtYWxpZ246IGJvdHRvbTsgcGFkZGluZzoxMHJweCA0cnB4OyB0ZXh0LWFsaWduOiBjZW50ZXI7IHdpZHRoOjEwJTsgLXdlYmtpdC1ib3gtc2l6aW5nOiBib3JkZXItYm94ICFpbXBvcnRhbnQ7IC1tb3otYm94LXNpemluZzogYm9yZGVyLWJveCAhaW1wb3J0YW50OyBib3gtc2l6aW5nOiBib3JkZXItYm94ICFpbXBvcnRhbnQ7fVxyXG4ud3hmYWNlLWZhY2UtaW1hZ2V7d2lkdGg6NDRycHg7IGhlaWdodDogNDRycHg7fVxyXG5cclxuPC9zdHlsZT4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///35\n");

/***/ }),
/* 36 */
/*!*********************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/components/wxface/wxface.vue?vue&type=style&index=0&lang=css& ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--10-oneOf-0-2!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./wxface.vue?vue&type=style&index=0&lang=css& */ 37);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_wxface_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 37 */
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!./node_modules/postcss-loader/src??ref--10-oneOf-0-2!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/components/wxface/wxface.vue?vue&type=style&index=0&lang=css& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = {
  "wxface-dialog": {
    "width": "700rpx",
    "position": "fixed",
    "left": "20rpx",
    "right": "20rpx",
    "marginTop": 0,
    "marginBottom": 0,
    "backgroundColor": "#ffffff",
    "zIndex": 9,
    "height": "400rpx",
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "boxShadow": "4rpx 8rpx 16rpx 10rpx rgba(0,0,0,0.1)",
    "borderRadius": "10rpx"
  },
  "wxface-face": {
    "width": "700rpx",
    "position": "relative",
    "maxHeight": "400rpx",
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "fontSize": 0,
    "display": "flex",
    "flexDirection": "row",
    "flexWrap": "wrap"
  },
  "wxface-face-item": {
    "cursor": "pointer",
    "verticalAlign": "bottom",
    "paddingTop": "10rpx",
    "paddingRight": "4rpx",
    "paddingBottom": "10rpx",
    "paddingLeft": "4rpx",
    "textAlign": "center",
    "width": 10,
    "WebkitBoxSizing": "border-box",
    "MozBoxSizing": "border-box",
    "boxSizing": "border-box"
  },
  "wxface-face-image": {
    "width": "44rpx",
    "height": "44rpx"
  },
  "@VERSION": 2
}

/***/ }),
/* 38 */
/*!***************************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?vue&type=script&lang=js&mpType=page ***!
  \***************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib??ref--5-0!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./detail.nvue?vue&type=script&lang=js&mpType=page */ 39);\n/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if([\"default\"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));\n /* harmony default export */ __webpack_exports__[\"default\"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_ref_5_0_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_5_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_script_lang_js_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbbnVsbF0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQW9lLENBQWdCLGdnQkFBRyxFQUFDIiwiZmlsZSI6IjM4LmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IG1vZCBmcm9tIFwiLSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P3JlZi0tNS0wIS4uLy4uLy4uLy4uLy4uL1Byb2dyYW0gRmlsZXMvSEJ1aWxkZXJYL3BsdWdpbnMvdW5pYXBwLWNsaS9ub2RlX21vZHVsZXMvQGRjbG91ZGlvL3Z1ZS1jbGktcGx1Z2luLXVuaS9wYWNrYWdlcy93ZWJwYWNrLXByZXByb2Nlc3MtbG9hZGVyL2luZGV4LmpzPz9yZWYtLTUtMSEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvdnVlLWxvYWRlci9saWIvaW5kZXguanM/P3Z1ZS1sb2FkZXItb3B0aW9ucyEuL2RldGFpbC5udnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzJm1wVHlwZT1wYWdlXCI7IGV4cG9ydCBkZWZhdWx0IG1vZDsgZXhwb3J0ICogZnJvbSBcIi0hLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9yZWYtLTUtMCEuLi8uLi8uLi8uLi8uLi9Qcm9ncmFtIEZpbGVzL0hCdWlsZGVyWC9wbHVnaW5zL3VuaWFwcC1jbGkvbm9kZV9tb2R1bGVzL0BkY2xvdWRpby92dWUtY2xpLXBsdWdpbi11bmkvcGFja2FnZXMvd2VicGFjay1wcmVwcm9jZXNzLWxvYWRlci9pbmRleC5qcz8/cmVmLS01LTEhLi4vLi4vLi4vLi4vLi4vUHJvZ3JhbSBGaWxlcy9IQnVpbGRlclgvcGx1Z2lucy91bmlhcHAtY2xpL25vZGVfbW9kdWxlcy9AZGNsb3VkaW8vdnVlLWNsaS1wbHVnaW4tdW5pL3BhY2thZ2VzL3Z1ZS1sb2FkZXIvbGliL2luZGV4LmpzPz92dWUtbG9hZGVyLW9wdGlvbnMhLi9kZXRhaWwubnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qcyZtcFR5cGU9cGFnZVwiIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///38\n");

/***/ }),
/* 39 */
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--5-0!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--5-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?vue&type=script&lang=js&mpType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
eval("/* WEBPACK VAR INJECTION */(function(__f__) {\n\nvar _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 40);\nObject.defineProperty(exports, \"__esModule\", {\n  value: true\n});\nexports.default = void 0;\nvar _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 41));\nvar _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 44));\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n//\n\nvar app = getApp();\nvar interval = null;\nvar _default = {\n  data: function data() {\n    return {\n      opt: {},\n      loading: false,\n      isload: false,\n      menuindex: -1,\n      nomore: false,\n      nodata: false,\n      platform: app.globalData.platform,\n      pre_url: app.globalData.pre_url,\n      gobacktopHeight: 40,\n      only_show: 0,\n      playst: true,\n      circular: true,\n      videoList: [{\n        id: \"video0\",\n        src: \"\",\n        img: \"\"\n      }, {\n        id: \"video1\",\n        src: \"\",\n        img: \"\"\n      }, {\n        id: \"video2\",\n        src: \"\",\n        img: \"\"\n      }],\n      _videoDataIndex: 0,\n      videoDataList: [],\n      prodialogshow: true,\n      sharetypevisible: false,\n      showposter: false,\n      posterpic: \"\",\n      showcomment: false,\n      commentlist: [],\n      pagenum: 1,\n      message: \"\",\n      trimMessage: \"\",\n      faceshow: false,\n      hfid: 0,\n      messageholder: '发表评论',\n      showproduct: false,\n      prolist: [],\n      isplay: false,\n      isplayst: true,\n      isalipay: false,\n      pageHeight: \"\",\n      bottomshare_status: 0,\n      //底部分享信息\n      islooklog: false,\n      //是否记录\n      currentTime: 0,\n      //当前进度\n      duration: '',\n      // 总进度\n      playJd: 0,\n      nowtime: '',\n      jindu: '',\n      //当前视频进度\n      shareinfor: '',\n      binfo: '',\n      pageshow: true,\n      currentValue: 0,\n      inactiveColor: '#ececec',\n      countdownGetType: false,\n      countTextShow: true,\n      djsmin: '00',\n      djssec: '00',\n      countTimeShow: false,\n      awardMsgShow: false,\n      awardMsgTxt: '',\n      awardMsgTxtShow: false,\n      hasMoreStatus: false,\n      hasMoreStatusH5: true,\n      countMmainStatus: false,\n      popupShow: false,\n      give_reward_list: [],\n      default_award_list: [],\n      tispTextReward: '观看完整视频获得以下奖励',\n      videoGesture: true,\n      // 视频快进手势\n      shortvideoStyle: false,\n      commentScrollTop: 0,\n      watchedVideos: {},\n      // 记录已观看过的视频\n      watchedSeconds: 0,\n      // 当前视频已观看的秒数\n      rewardGiven: false,\n      // 是否已经给予奖励\n      timer: null // 计时器\n    };\n  },\n\n  onLoad: function onLoad(opt) {\n    var that = this;\n    var opt = app.getopts(opt);\n    that.opt = opt;\n  },\n  onReady: function onReady() {\n    this.init();\n    this.getdata();\n    var sysinfo = uni.getSystemInfoSync();\n    this.pageHeight = sysinfo.windowHeight;\n    if (sysinfo && sysinfo.statusBarHeight) {\n      this.gobacktopHeight = sysinfo.statusBarHeight;\n    }\n    if (uni.getSystemInfoSync().uniPlatform == 'mp-alipay' || uni.getSystemInfoSync().uniPlatform == 'mp-baidu') {\n      this.isalipay = true;\n    }\n  },\n  onShareAppMessage: function onShareAppMessage() {\n    this.getshareNum();\n    return this._sharewx({\n      title: this.videoDataList[this._videoDataIndex].name,\n      pic: this.videoDataList[this._videoDataIndex].coverimg,\n      link: \"/activity/shortvideo/detail?id=\".concat(this.videoDataList[this._videoDataIndex].id)\n    });\n  },\n  onShareTimeline: function onShareTimeline() {\n    this.getshareNum();\n    var sharewxdata = this._sharewx({\n      title: this.videoDataList[this._videoDataIndex].name,\n      pic: this.videoDataList[this._videoDataIndex].coverimg\n    });\n    var query = sharewxdata.path.split('?')[1] + '&seetype=circle';\n    return {\n      title: sharewxdata.title,\n      imageUrl: sharewxdata.imageUrl,\n      query: query\n    };\n  },\n  onUnload: function onUnload() {\n    clearInterval(interval);\n    if (this.islooklog) {\n      this.upjindu(); //更新进度\n    }\n  },\n\n  methods: {\n    gobackhome: function gobackhome() {\n      uni.reLaunch({\n        url: \"/pages/index/index\"\n      });\n    },\n    changeBid: function changeBid(e) {\n      // 清除计时器\n      if (this.timer) {\n        clearInterval(this.timer);\n      }\n      this.$set(this.videoDataList[this._videoDataIndex], 'bid', 1);\n    },\n    // 页面卸载时清除计时器\n    beforeDestroy: function beforeDestroy() {\n      if (this.timer) {\n        clearInterval(this.timer);\n      }\n    },\n    openPopupShow: function openPopupShow() {\n      this.give_reward_list = this.default_award_list;\n      this.only_show = 1;\n      this.tispTextReward = \"观看完整视频获得以下奖励\";\n      this.popupShow = true;\n    },\n    give_coupon_close: function give_coupon_close() {\n      this.popupShow = false;\n    },\n    convertSecondsToHMS: function convertSecondsToHMS(seconds) {\n      var minutes = Math.floor(seconds % 3600 / 60);\n      var remainingSeconds = seconds % 60;\n      this.djsmin = (minutes < 10 ? '0' : '') + minutes;\n      this.djssec = (remainingSeconds < 10 ? '0' : '') + remainingSeconds;\n      this.countTimeShow = true;\n    },\n    reset: function reset() {\n      var that = this;\n      app.post('ApiShortvideo/playEndAward', {\n        video_id: this.videoDataList[this._videoDataIndex].id\n      }, function (res) {\n        that.default_award_list = res.data;\n        if (res.data.length > 0) {\n          that.tispTextReward = '观看完整视频获得以下奖励';\n          that.countMmainStatus = true;\n          that.currentValue = 0;\n          that.countTextShow = true;\n          that.countTimeShow = false;\n          that.awardMsgShow = false;\n          that.awardMsgTxtShow = false;\n          that.hasMoreStatus = false;\n          that.hasMoreStatusH5 = true;\n        }\n      });\n    },\n    init: function init() {\n      this._videoIndex = 0;\n      this._videoContextList = [];\n      for (var i = 0; i < this.videoList.length; i++) {\n        this._videoContextList.push(uni.createVideoContext('video' + i, this));\n      }\n      this._videoDataIndex = 0;\n    },\n    getdata: function getdata(e) {\n      var that = this;\n      that.nomore = false;\n      that.loading = true;\n      app.post('ApiShortvideo/detail', {\n        id: that.opt.id,\n        cid: that.opt.cid\n      }, function (res) {\n        that.loading = false;\n        that.videoDataList = res.videoList;\n        if (res.shortvideo_style) {\n          that.shortvideoStyle = true;\n          that.getcommentlist();\n          that.getprolist();\n        }\n        if (res.video_gesture == 1) {\n          that.videoGesture = true;\n        } else {\n          that.videoGesture = false;\n        }\n        if (res.binfo) {\n          that.binfo = res.binfo;\n        }\n        if (res.bottomshare_status) {\n          that.bottomshare_status = res.bottomshare_status;\n          if (that.opt && that.opt.pid) {\n            that.getshare();\n          }\n        }\n        if (res.islooklog) {\n          that.islooklog = res.islooklog;\n          interval = setInterval(function () {\n            //更新进度\n            that.upjindu();\n          }, 7000);\n        }\n        that.isload = true;\n        setTimeout(function () {\n          that.updateVideo(true);\n        }, 200);\n      });\n    },\n    onSwiperChange: function onSwiperChange(e) {\n      var _this = this;\n      var currentIndex = e.detail.current;\n      if (currentIndex === this._videoIndex) {\n        return;\n      }\n      var isNext = false;\n      if (currentIndex === 0 && this._videoIndex === this.videoList.length - 1) {\n        isNext = true;\n      } else if (currentIndex === this.videoList.length - 1 && this._videoIndex === 0) {\n        isNext = false;\n      } else if (currentIndex > this._videoIndex) {\n        isNext = true;\n      }\n      var that = this;\n      if (that.islooklog) {\n        clearInterval(interval);\n        interval = setInterval(function () {\n          //更新进度\n          that.upjindu();\n        }, 7000);\n      }\n      var oldid = this.videoDataList[this._videoDataIndex].id; //之前的视频id\n      var oldjindu = this.jindu; //之前视频进度\n      this.jindu = 0; //重置\n\n      if (isNext) {\n        this._videoDataIndex++;\n      } else {\n        this._videoDataIndex--;\n      }\n      if (this._videoDataIndex < 0) {\n        this._videoDataIndex = this.videoDataList.length - 1;\n      } else if (this._videoDataIndex >= this.videoDataList.length) {\n        this._videoDataIndex = 0;\n      }\n      this.circular = this._videoDataIndex != 0;\n      if (this._videoIndex >= 0) {\n        uni.createVideoContext(\"video\" + this._videoIndex).pause();\n        uni.createVideoContext(\"video\" + this._videoIndex).seek(0);\n      }\n      this._videoIndex = currentIndex;\n      setTimeout(function () {\n        _this.updateVideo(isNext);\n      }, 200);\n      this.showcomment = false;\n      this.prodialogshow = true;\n      app.post('ApiShortvideo/updateviewnum', {\n        id: this.videoDataList[this._videoDataIndex].id,\n        oldid: oldid,\n        oldjindu: oldjindu\n      }, function () {});\n    },\n    getNextIndex: function getNextIndex(isNext) {\n      var index = this._videoIndex + (isNext ? 1 : -1);\n      if (index < 0) {\n        return this.videoList.length - 1;\n      } else if (index >= this.videoList.length) {\n        return 0;\n      }\n      return index;\n    },\n    getNextDataIndex: function getNextDataIndex(isNext) {\n      var index = this._videoDataIndex + (isNext ? 1 : -1);\n      if (index < 0) {\n        return this.videoDataList.length - 1;\n      } else if (index >= this.videoDataList.length) {\n        return 0;\n      }\n      return index;\n    },\n    onplay: function onplay() {\n      this.isplay = true;\n      this.isplayst = true;\n      this.rewardGiven = false;\n      this.watchedSeconds = 0;\n      var videoId = this.videoDataList[this._videoDataIndex].id;\n      this.giveRewardTime(videoId);\n    },\n    playClick: function playClick() {\n      uni.createVideoContext(\"video\" + this._videoIndex).play();\n      this.isplayst = true;\n      var videoId = this.videoDataList[this._videoDataIndex].id;\n      this.giveRewardTime(videoId);\n    },\n    playpause: function playpause() {\n      if (this.playst) {\n        uni.createVideoContext(\"video\" + this._videoIndex).pause();\n        if (this.timer) {\n          clearInterval(this.timer);\n        }\n      } else {\n        uni.createVideoContext(\"video\" + this._videoIndex).play();\n        var videoId = this.videoDataList[this._videoDataIndex].id;\n        this.giveRewardTime(videoId);\n      }\n      this.playst = !this.playst;\n    },\n    // 奖励计时\n    giveRewardTime: function giveRewardTime(videoId) {\n      var _this2 = this;\n      this.rewardGiven = false;\n      this.watchedSeconds = 0;\n\n      // 清除旧的计时器\n      if (this.timer) {\n        clearInterval(this.timer);\n      }\n      // 设置新的计时器\n      this.timer = setInterval(function () {\n        _this2.watchedSeconds++;\n\n        // 检查是否观看满10秒且未给予奖励\n        var shareplay_time = _this2.videoDataList[_this2._videoDataIndex].shareplay_time || 0;\n        if (_this2.watchedSeconds >= shareplay_time && !_this2.rewardGiven) {\n          _this2.giveReward(videoId);\n        }\n      }, 1000);\n    },\n    // 给予奖励\n    giveReward: function giveReward(videoId) {\n      // 检查是否已经给过这个视频的奖励\n      if (this.watchedVideos[videoId]) {\n        return;\n      }\n\n      // 标记为已给予奖励\n      this.rewardGiven = true;\n      this.watchedVideos[videoId] = true;\n\n      // 清除计时器\n      if (this.timer) {\n        clearInterval(this.timer);\n      }\n\n      // 调用API给予奖励\n      var that = this;\n      app.post('ApiShortvideo/getAward', {\n        id: videoId,\n        pid: app.globalData.pid\n      }, function (res) {\n        if (res.status == 1) {\n          // app.success('奖励发放')\n        }\n      });\n    },\n    updateVideo: function updateVideo(isNext) {\n      var _this3 = this;\n      if (this.videoDataList.length == 1) {\n        this.videoList.length = 1;\n        this.$set(this.videoList[0], 'src', this.videoDataList[0].src);\n      } else {\n        this.$set(this.videoList[this._videoIndex], 'src', this.videoDataList[this._videoDataIndex].src);\n        this.$set(this.videoList[this.getNextIndex(isNext)], 'src', this.videoDataList[this.getNextDataIndex(isNext)].src);\n      }\n      this.isplay = false;\n      this.isplayst = true;\n      setTimeout(function () {\n        uni.createVideoContext(\"video\" + _this3._videoIndex).play();\n        _this3.countdownGetType = true;\n      }, 200);\n      setTimeout(function () {\n        if (_this3.isplay == false) _this3.isplayst = false;\n      }, 400);\n      __f__(\"log\", \"v:\" + this._videoIndex + \" d:\" + this._videoDataIndex + \"; next v:\" + this.getNextIndex(isNext) + \" next d:\" + this.getNextDataIndex(isNext), \" at activity/shortvideo/detail.nvue:840\");\n    },\n    prodialogClose: function prodialogClose() {\n      this.prodialogshow = false;\n    },\n    dozan: function dozan() {\n      var that = this;\n      app.post('ApiShortvideo/zan', {\n        id: this.videoDataList[this._videoDataIndex].id\n      }, function (res) {\n        that.videoDataList[that._videoDataIndex].iszan = res.iszan;\n        that.videoDataList[that._videoDataIndex].zan_num = res.zan_num;\n      });\n    },\n    // 全部商品列表关闭\n    proboxClickClose: function proboxClickClose() {\n      this.showproduct = !this.showproduct;\n      if (this.showproduct) {\n        this.getprolist();\n      }\n    },\n    proboxClick: function proboxClick() {\n      var that = this;\n      // 单个商品打开商品详情 多个打开商品列表\n      if (that.prolist.length == 1) {\n        uni.navigateTo({\n          url: '/pagesZ/shop/product?id=' + that.prolist[0].id\n        });\n      } else {\n        this.showproduct = !this.showproduct;\n        if (this.showproduct) {\n          this.getprolist();\n        }\n      }\n    },\n    playend: function playend(e) {\n      // 清除计时器\n      if (this.timer) {\n        clearInterval(this.timer);\n      }\n      __f__(\"log\", 'playend', \" at activity/shortvideo/detail.nvue:881\");\n      var that = this;\n      that.currentValue = 100;\n      app.post('ApiShortvideo/playEnd', {\n        id: this.videoDataList[this._videoDataIndex].id\n      }, function (res) {\n        if (!res.award_data.length) return;\n        if (res.status == 1) {\n          that.countTextShow = false;\n          that.only_show = 0;\n          that.give_reward_list = res.award_data;\n          that.popupShow = true;\n          that.tispTextReward = '获得以下奖励';\n          that.coupon_top_url = that.coupon_top;\n          if (res.award_msg) {\n            that.awardMsgShow = true;\n            that.awardMsgTxt = res.award_msg;\n            setTimeout(function () {\n              that.awardMsgTxtShow = true;\n            }, 400);\n          }\n          if (res.has_more == 1) {\n            that.hasMoreStatus = true;\n            that.hasMoreStatusH5 = true;\n            setTimeout(function () {\n              that.awardMsgShow = false;\n              that.awardMsgTxt = '';\n              that.awardMsgTxtShow = false;\n              that.countTextShow = true;\n            }, 2000);\n          } else {\n            that.hasMoreStatusH5 = false;\n            that.hasMoreStatus = false;\n          }\n        }\n        __f__(\"log\", res, \" at activity/shortvideo/detail.nvue:917\");\n      });\n    },\n    getprolist: function getprolist(loadmore) {\n      var that = this;\n      if (!loadmore) {\n        this.pagenum = 1;\n        this.prolist = [];\n      }\n      that.nodata = false;\n      that.nomore = false;\n      app.post('ApiShortvideo/getprolist', {\n        id: this.videoDataList[this._videoDataIndex].id,\n        pagenum: this.pagenum\n      }, function (res) {\n        var data = res.data;\n        if (that.pagenum == 1) {\n          that.prolist = data;\n          if (data.length == 0) {\n            that.nodata = true;\n          }\n        } else {\n          if (data.length == 0) {\n            that.nomore = true;\n          } else {\n            var prolist = that.prolist;\n            var newdata = prolist.concat(data);\n            that.prolist = newdata;\n          }\n        }\n      });\n    },\n    gotourl: function gotourl(e) {\n      getApp().goto(e.currentTarget.dataset.url, e.currentTarget.dataset.opentype);\n    },\n    getmoreprolist: function getmoreprolist() {\n      this.pagenum = this.pagenum + 1;\n      if (!this.nomore && !this.nodata) {\n        this.getprolist(true);\n      }\n    },\n    commentClick: function commentClick() {\n      var that = this;\n      this.showcomment = !this.showcomment;\n      if (this.showcomment) {\n        this.getcommentlist();\n      }\n    },\n    getcommentlist: function getcommentlist(loadmore) {\n      var that = this;\n      if (!loadmore) {\n        this.pagenum = 1;\n        this.commentlist = [];\n      }\n      that.nodata = false;\n      that.nomore = false;\n      app.post('ApiShortvideo/getcommentlist', {\n        id: this.videoDataList[this._videoDataIndex].id,\n        pagenum: this.pagenum\n      }, function (res) {\n        var data = res.data;\n        if (that.pagenum == 1) {\n          that.commentlist = data;\n          if (data.length == 0) {\n            that.nodata = true;\n          }\n        } else {\n          if (data.length == 0) {\n            that.nomore = true;\n          } else {\n            var commentlist = that.commentlist;\n            var newdata = commentlist.concat(data);\n            that.commentlist = newdata;\n          }\n        }\n      });\n    },\n    commentScrolltoupper: function commentScrolltoupper() {\n      this.commentScrollTop = 0;\n    },\n    commentScroll: function commentScroll(e) {\n      this.commentScrollTop = e.detail.scrollTop;\n    },\n    getmorecomment: function getmorecomment() {\n      this.pagenum = this.pagenum + 1;\n      if (!this.nomore && !this.nodata) {\n        this.getcommentlist(true);\n      }\n    },\n    replyClick: function replyClick(e) {\n      var id = e.currentTarget.dataset.id;\n      this.message = '';\n      this.hfid = e.currentTarget.dataset.id;\n      this.messageholder = '回复 ' + e.currentTarget.dataset.nickname + '：';\n    },\n    replyshadowClick: function replyshadowClick() {\n      this.hfid = 0;\n      this.message = '';\n      this.messageholder = '发表评论';\n    },\n    sendcomment: function sendcomment() {\n      var that = this;\n      var message = this.message;\n      var hfid = this.hfid;\n      app.showLoading('提交中');\n      app.post('ApiShortvideo/subpinglun', {\n        id: this.videoDataList[this._videoDataIndex].id,\n        hfid: hfid,\n        content: message\n      }, function (res) {\n        app.showLoading(false);\n        if (res.status == 0) {\n          app.error(res.msg);\n        } else {\n          app.error(res.msg);\n          that.videoDataList[that._videoDataIndex].commentnum = res.commentnum;\n          that.getcommentlist();\n          that.message = '';\n          that.hfid = 0;\n          that.messageholder = '发表评论';\n          that.faceshow = false;\n        }\n      });\n    },\n    pzan: function pzan(e) {\n      var that = this;\n      var id = e.currentTarget.dataset.id;\n      var index = e.currentTarget.dataset.index;\n      var commentlist = that.commentlist;\n      app.post(\"ApiShortvideo/pzan\", {\n        id: id\n      }, function (res) {\n        if (res.type == 0) {\n          //取消点赞\n          var iszan = 0;\n        } else {\n          var iszan = 1;\n        }\n        commentlist[index].iszan = iszan;\n        commentlist[index].zan = res.zancount;\n        that.commentlist = commentlist;\n      });\n    },\n    shareClick: function shareClick() {\n      this.sharetypevisible = !this.sharetypevisible;\n    },\n    handleClickMask: function handleClickMask() {\n      this.sharetypevisible = false;\n    },\n    showPoster: function showPoster() {\n      var that = this;\n      that.showposter = true;\n      that.sharetypevisible = false;\n      app.showLoading('生成海报中');\n      app.post('ApiShortvideo/getposter', {\n        id: this.videoDataList[this._videoDataIndex].id\n      }, function (data) {\n        app.showLoading(false);\n        if (data.status == 0) {\n          app.alert(data.msg);\n        } else {\n          that.posterpic = data.poster;\n          that.videoDataList[that._videoDataIndex].share_num = that.videoDataList[that._videoDataIndex].share_num + 1;\n        }\n      });\n    },\n    posterDialogClose: function posterDialogClose() {\n      this.showposter = false;\n    },\n    toggleFaceBox: function toggleFaceBox() {\n      this.faceshow = !this.faceshow;\n    },\n    onInputFocus: function onInputFocus(e) {\n      this.faceshow = false;\n    },\n    messageChange: function messageChange(e) {\n      this.message = e.detail.value;\n      this.trimMessage = e.detail.value.trim();\n    },\n    transformMsgHtml: function transformMsgHtml(msgtype, content) {\n      if (msgtype == 'miniprogrampage') {\n        var contentdata = JSON.parse(content);\n        content = '<div style=\"font-size:16px;font-weight:bold;height:25px;line-height:25px\">' + contentdata.Title + '</div><img src=\"' + contentdata.ThumbUrl + '\" width=\"200\"/>';\n      }\n      if (msgtype == 'image') {\n        content = '<img src=\"' + content + '\" width=\"200\"/>';\n      }\n      return content;\n    },\n    selectface: function selectface(face) {\n      this.message = \"\" + this.message + face;\n      this.trimMessage = this.message.trim();\n    },\n    goback: function goback() {\n      var that = this;\n      if (that.islooklog) {\n        clearInterval(interval);\n        that.upjindu(); //更新进度\n      }\n\n      getApp().goback();\n    },\n    getshareNum: function getshareNum() {\n      var that = this;\n      app.post('ApiShortvideo/addsharenum', {\n        id: that.videoDataList[that._videoDataIndex].id\n      }, function (e) {\n        if (e.status == 1) {\n          that.videoDataList[that._videoDataIndex].share_num = that.videoDataList[that._videoDataIndex].share_num + 1;\n        }\n      });\n    },\n    sharemp: function sharemp() {\n      app.error('点击右上角发送给好友或分享到朋友圈');\n      this.sharetypevisible = false;\n    },\n    shareapp: function shareapp() {\n      var that = this;\n      var videoinfo = that.videoDataList[that._videoDataIndex];\n      uni.showActionSheet({\n        itemList: ['发送给微信好友', '分享到微信朋友圈'],\n        success: function success(res) {\n          this.getshareNum();\n          if (res.tapIndex >= 0) {\n            var scene = 'WXSceneSession';\n            if (res.tapIndex == 1) {\n              scene = 'WXSenceTimeline';\n            }\n            var sharedata = {};\n            sharedata.provider = 'weixin';\n            sharedata.type = 0;\n            sharedata.scene = scene;\n            sharedata.title = videoinfo.name;\n            sharedata.summary = videoinfo.description;\n            sharedata.href = app.globalData.pre_url + '/h5/' + app.globalData.aid + '.html#/activity/shortvideo/detail?scene=id_' + videoinfo.id + '-pid_' + app.globalData.mid;\n            sharedata.imageUrl = videoinfo.coverimg;\n            var sharelist = app.globalData.initdata.sharelist;\n            if (sharelist) {\n              for (var i = 0; i < sharelist.length; i++) {\n                if (sharelist[i]['indexurl'] == '/activity/shortvideo/detail') {\n                  sharedata.title = sharelist[i].title;\n                  sharedata.summary = sharelist[i].desc;\n                  sharedata.imageUrl = sharelist[i].pic;\n                  if (sharelist[i].url) {\n                    var sharelink = sharelist[i].url;\n                    if (sharelink.indexOf('/') === 0) {\n                      sharelink = app.globalData.pre_url + '/h5/' + app.globalData.aid + '.html#' + sharelink;\n                    }\n                    if (app.globalData.mid > 0) {\n                      sharelink += (sharelink.indexOf('?') === -1 ? '?' : '&') + 'pid=' + app.globalData.mid;\n                    }\n                    sharedata.href = sharelink;\n                  }\n                }\n              }\n            }\n            uni.share(sharedata);\n          }\n        }\n      });\n    },\n    // 倒计时组件圆环进度\n    updateValueW: function updateValueW(timestamp) {\n      var _this4 = this;\n      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {\n        return _regenerator.default.wrap(function _callee$(_context) {\n          while (1) {\n            switch (_context.prev = _context.next) {\n              case 0:\n                if (!(timestamp >= 99 && _this4.hasMoreStatusH5)) {\n                  _context.next = 2;\n                  break;\n                }\n                return _context.abrupt(\"return\");\n              case 2:\n                ;\n                _this4.currentValue = timestamp;\n              case 4:\n              case \"end\":\n                return _context.stop();\n            }\n          }\n        }, _callee);\n      }))();\n    },\n    timeupdate: function timeupdate(e) {\n      //跳转到指定播放位置 initial-time 时间为秒\n      var that = this;\n      //播放的总时长\n      var duration = e.detail.duration;\n      if (isNaN(duration)) {\n        return;\n      }\n      // that.videoDataList[that._videoDataIndex].award_show && \n      // 视频播放 倒计时重置\n      if (that.countdownGetType) {\n        that.reset();\n        that.countdownGetType = false;\n      }\n      if (that.currentValue < 100 || that.hasMoreStatus) {\n        that.updateValueW(e.detail.currentTime / e.detail.duration * 100);\n        that.convertSecondsToHMS(Math.round(e.detail.duration - e.detail.currentTime));\n      }\n      //实时播放进度 秒数\n      var currentTime = e.detail.currentTime;\n      //当前视频进度\n      that.currentTime = currentTime; //实时播放进度\n      var min = Math.floor(currentTime / 60);\n      var second = currentTime % 60;\n      that.nowtime = (min >= 10 ? min : '0' + min) + ':' + (second >= 10 ? second : '0' + second);\n      //计算进度\n      if (that.playJd < 100) {\n        that.playJd = (that.currentTime / (duration - 1)).toFixed(2) * 100;\n        if (that.playJd > 100) that.playJd = 100;\n      }\n      var jindu = that.playJd.toFixed(1);\n      var oldjindu = that.jindu;\n      that.jindu = jindu;\n      if (that.islooklog && jindu == 100 && jindu > oldjindu) {\n        //更新进度\n        that.upjindu();\n      }\n    },\n    upjindu: function upjindu() {\n      var that = this;\n      if (!that.islooklog) {\n        return;\n      }\n      var id = that.videoDataList[that._videoDataIndex].id; //之前的视频id\n      var jindu = that.jindu; //之前视频进度\n      app.post('ApiShortvideo/addlook', {\n        id: id,\n        jindu: jindu\n      }, function (res) {});\n    },\n    getshare: function getshare() {\n      var that = this;\n      app.post('ApiShortvideo/getshareinfor', {\n        id: that.opt.id,\n        pid: that.opt.pid\n      }, function (res) {\n        if (res.status == 1) {\n          that.bottomshare_status = 2;\n          that.shareinfor = res.data.shareinfor;\n        }\n      });\n    },\n    openLocation: function openLocation(e) {\n      //console.log(e)\n      var latitude = parseFloat(e.currentTarget.dataset.latitude);\n      var longitude = parseFloat(e.currentTarget.dataset.longitude);\n      var address = e.currentTarget.dataset.address;\n      uni.openLocation({\n        latitude: latitude,\n        longitude: longitude,\n        name: address,\n        scale: 13\n      });\n    },\n    onprogress: function onprogress(e) {\n      var that = this;\n      if (e && e.detail && e.detail.buffered) {\n        var jindu = e.detail.buffered;\n        var oldjindu = that.jindu;\n        if (isNaN(jindu)) {\n          return;\n        }\n        that.jindu = jindu;\n        if (that.islooklog && jindu == 100 && jindu > oldjindu) {\n          //更新进度\n          that.upjindu();\n        }\n      }\n    }\n  }\n};\nexports.default = _default;\n/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/lib/format-log.js */ 21)[\"default\"]))//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVuaS1hcHA6Ly8vYWN0aXZpdHkvc2hvcnR2aWRlby9kZXRhaWwubnZ1ZSJdLCJuYW1lcyI6WyJkYXRhIiwib3B0IiwibG9hZGluZyIsImlzbG9hZCIsIm1lbnVpbmRleCIsIm5vbW9yZSIsIm5vZGF0YSIsInBsYXRmb3JtIiwicHJlX3VybCIsImdvYmFja3RvcEhlaWdodCIsIm9ubHlfc2hvdyIsInBsYXlzdCIsImNpcmN1bGFyIiwidmlkZW9MaXN0IiwiaWQiLCJzcmMiLCJpbWciLCJfdmlkZW9EYXRhSW5kZXgiLCJ2aWRlb0RhdGFMaXN0IiwicHJvZGlhbG9nc2hvdyIsInNoYXJldHlwZXZpc2libGUiLCJzaG93cG9zdGVyIiwicG9zdGVycGljIiwic2hvd2NvbW1lbnQiLCJjb21tZW50bGlzdCIsInBhZ2VudW0iLCJtZXNzYWdlIiwidHJpbU1lc3NhZ2UiLCJmYWNlc2hvdyIsImhmaWQiLCJtZXNzYWdlaG9sZGVyIiwic2hvd3Byb2R1Y3QiLCJwcm9saXN0IiwiaXNwbGF5IiwiaXNwbGF5c3QiLCJpc2FsaXBheSIsInBhZ2VIZWlnaHQiLCJib3R0b21zaGFyZV9zdGF0dXMiLCJpc2xvb2tsb2ciLCJjdXJyZW50VGltZSIsImR1cmF0aW9uIiwicGxheUpkIiwibm93dGltZSIsImppbmR1Iiwic2hhcmVpbmZvciIsImJpbmZvIiwicGFnZXNob3ciLCJjdXJyZW50VmFsdWUiLCJpbmFjdGl2ZUNvbG9yIiwiY291bnRkb3duR2V0VHlwZSIsImNvdW50VGV4dFNob3ciLCJkanNtaW4iLCJkanNzZWMiLCJjb3VudFRpbWVTaG93IiwiYXdhcmRNc2dTaG93IiwiYXdhcmRNc2dUeHQiLCJhd2FyZE1zZ1R4dFNob3ciLCJoYXNNb3JlU3RhdHVzIiwiaGFzTW9yZVN0YXR1c0g1IiwiY291bnRNbWFpblN0YXR1cyIsInBvcHVwU2hvdyIsImdpdmVfcmV3YXJkX2xpc3QiLCJkZWZhdWx0X2F3YXJkX2xpc3QiLCJ0aXNwVGV4dFJld2FyZCIsInZpZGVvR2VzdHVyZSIsInNob3J0dmlkZW9TdHlsZSIsImNvbW1lbnRTY3JvbGxUb3AiLCJ3YXRjaGVkVmlkZW9zIiwid2F0Y2hlZFNlY29uZHMiLCJyZXdhcmRHaXZlbiIsInRpbWVyIiwib25Mb2FkIiwidGhhdCIsIm9uUmVhZHkiLCJvblNoYXJlQXBwTWVzc2FnZSIsInRpdGxlIiwicGljIiwibGluayIsIm9uU2hhcmVUaW1lbGluZSIsImltYWdlVXJsIiwicXVlcnkiLCJvblVubG9hZCIsImNsZWFySW50ZXJ2YWwiLCJtZXRob2RzIiwiZ29iYWNraG9tZSIsInVuaSIsInVybCIsImNoYW5nZUJpZCIsImJlZm9yZURlc3Ryb3kiLCJvcGVuUG9wdXBTaG93IiwiZ2l2ZV9jb3Vwb25fY2xvc2UiLCJjb252ZXJ0U2Vjb25kc1RvSE1TIiwicmVzZXQiLCJhcHAiLCJ2aWRlb19pZCIsImluaXQiLCJnZXRkYXRhIiwiY2lkIiwiaW50ZXJ2YWwiLCJzZXRUaW1lb3V0Iiwib25Td2lwZXJDaGFuZ2UiLCJpc05leHQiLCJvbGRpZCIsIm9sZGppbmR1IiwiZ2V0TmV4dEluZGV4IiwiZ2V0TmV4dERhdGFJbmRleCIsIm9ucGxheSIsInBsYXlDbGljayIsInBsYXlwYXVzZSIsImdpdmVSZXdhcmRUaW1lIiwiZ2l2ZVJld2FyZCIsInBpZCIsInVwZGF0ZVZpZGVvIiwicHJvZGlhbG9nQ2xvc2UiLCJkb3phbiIsInByb2JveENsaWNrQ2xvc2UiLCJwcm9ib3hDbGljayIsInBsYXllbmQiLCJnZXRwcm9saXN0IiwiZ290b3VybCIsImdldEFwcCIsImdldG1vcmVwcm9saXN0IiwiY29tbWVudENsaWNrIiwiZ2V0Y29tbWVudGxpc3QiLCJjb21tZW50U2Nyb2xsdG91cHBlciIsImNvbW1lbnRTY3JvbGwiLCJnZXRtb3JlY29tbWVudCIsInJlcGx5Q2xpY2siLCJyZXBseXNoYWRvd0NsaWNrIiwic2VuZGNvbW1lbnQiLCJjb250ZW50IiwicHphbiIsInNoYXJlQ2xpY2siLCJoYW5kbGVDbGlja01hc2siLCJzaG93UG9zdGVyIiwicG9zdGVyRGlhbG9nQ2xvc2UiLCJ0b2dnbGVGYWNlQm94Iiwib25JbnB1dEZvY3VzIiwibWVzc2FnZUNoYW5nZSIsInRyYW5zZm9ybU1zZ0h0bWwiLCJjb250ZW50ZGF0YSIsInNlbGVjdGZhY2UiLCJnb2JhY2siLCJnZXRzaGFyZU51bSIsInNoYXJlbXAiLCJzaGFyZWFwcCIsIml0ZW1MaXN0Iiwic3VjY2VzcyIsInNjZW5lIiwic2hhcmVkYXRhIiwic2hhcmVsaW5rIiwiZ2xvYmFsRGF0YSIsInVwZGF0ZVZhbHVlVyIsInRpbWVzdGFtcCIsInRpbWV1cGRhdGUiLCJ1cGppbmR1IiwiZ2V0c2hhcmUiLCJvcGVuTG9jYXRpb24iLCJsYXRpdHVkZSIsImxvbmdpdHVkZSIsIm5hbWUiLCJzY2FsZSIsIm9ucHJvZ3Jlc3MiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBNlpBO0FBQ0E7QUFBQSxlQUNBO0VBQ0FBO0lBQ0E7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7UUFDQUM7UUFDQUM7UUFDQUM7TUFDQTtRQUNBRjtRQUNBQztRQUNBQztNQUNBO1FBQ0FGO1FBQ0FDO1FBQ0FDO01BQ0E7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFDQUM7TUFBQTtNQUNBQztNQUFBO01BQ0FDO01BQUE7TUFDQUM7TUFBQTtNQUNBQztNQUNBQztNQUNBQztNQUFBO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQ0FDO01BQUE7TUFDQUM7TUFDQUM7TUFDQUM7TUFBQTtNQUNBQztNQUFBO01BQ0FDO01BQUE7TUFDQUM7SUFDQTtFQUNBOztFQUNBQztJQUNBO0lBQ0E7SUFDQUM7RUFDQTtFQUNBQztJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7TUFDQTtJQUNBO0lBSUE7TUFDQTtJQUNBO0VBQ0E7RUFDQUM7SUFDQTtJQUNBO01BQ0FDO01BQ0FDO01BQ0FDO0lBQ0E7RUFDQTtFQUNBQztJQUNBO0lBQ0E7TUFDQUg7TUFDQUM7SUFDQTtJQUNBO0lBQ0E7TUFDQUQ7TUFDQUk7TUFDQUM7SUFDQTtFQUNBO0VBQ0FDO0lBQ0FDO0lBQ0E7TUFDQTtJQUNBO0VBQ0E7O0VBQ0FDO0lBQ0FDO01BQ0FDO1FBQ0FDO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7UUFDQUw7TUFDQTtNQUNBO0lBQ0E7SUFDQTtJQUNBTTtNQUNBO1FBQ0FOO01BQ0E7SUFDQTtJQUNBTztNQUNBO01BQ0E7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQUM7UUFBQUM7TUFBQSxHQUNBO1FBQ0F0QjtRQUNBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1FBQ0E7TUFDQTtJQUNBO0lBQ0F1QjtNQUNBO01BQ0E7TUFDQTtRQUNBO01BQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQXhCO01BQ0FBO01BQ0FxQjtRQUNBL0U7UUFDQW1GO01BQ0E7UUFDQXpCO1FBQ0FBO1FBQ0E7VUFDQUE7VUFDQUE7VUFDQUE7UUFDQTtRQUNBO1VBQ0FBO1FBQ0E7VUFDQUE7UUFDQTtRQUNBO1VBQ0FBO1FBQ0E7UUFDQTtVQUNBQTtVQUNBO1lBQ0FBO1VBQ0E7UUFDQTtRQUNBO1VBQ0FBO1VBQ0EwQjtZQUNBO1lBQ0ExQjtVQUNBO1FBQ0E7UUFDQUE7UUFTQTJCO1VBQ0EzQjtRQUNBO01BQ0E7SUFDQTtJQUNBNEI7TUFBQTtNQUNBO01BQ0E7UUFDQTtNQUNBO01BQ0E7TUFDQTtRQUNBQztNQUNBO1FBQ0FBO01BQ0E7UUFDQUE7TUFDQTtNQUdBO01BQ0E7UUFDQW5CO1FBQ0FnQjtVQUNBO1VBQ0ExQjtRQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7O01BRUE7UUFDQTtNQUNBO1FBQ0E7TUFDQTtNQUVBO1FBQ0E7TUFDQTtRQUNBO01BQ0E7TUFFQTtNQUVBO1FBQ0FhO1FBQ0FBO01BQ0E7TUFFQTtNQUNBYztRQUNBO01BQ0E7TUFFQTtNQUNBO01BQ0FOO1FBQ0EvRTtRQUNBd0Y7UUFDQUM7TUFDQTtJQVNBO0lBQ0FDO01BQ0E7TUFDQTtRQUNBO01BQ0E7UUFDQTtNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7UUFDQTtNQUNBO1FBQ0E7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBdEI7TUFDQTtNQUVBO01BQ0E7SUFFQTtJQUNBdUI7TUFFQTtRQUNBdkI7UUFDQTtVQUNBSDtRQUNBO01BQ0E7UUFDQUc7UUFFQTtRQUNBO01BQ0E7TUFDQTtJQUVBO0lBQ0E7SUFDQXdCO01BQUE7TUFDQTtNQUNBOztNQUVBO01BQ0E7UUFDQTNCO01BQ0E7TUFDQTtNQUNBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1VBQ0E7UUFDQTtNQUNBO0lBQ0E7SUFDQTtJQUNBNEI7TUFFQTtNQUNBO1FBQ0E7TUFDQTs7TUFFQTtNQUNBO01BQ0E7O01BRUE7TUFDQTtRQUNBNUI7TUFDQTs7TUFFQTtNQUNBO01BQ0FXO1FBQ0EvRTtRQUFBaUc7TUFDQTtRQUNBO1VBQ0E7UUFBQTtNQUVBO0lBQ0E7SUFFQUM7TUFBQTtNQUNBO1FBQ0E7UUFDQTtNQUNBO1FBQ0E7UUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBYjtRQUNBZDtRQUNBO01BQ0E7TUFDQWM7UUFDQTtNQUNBO01BQ0Esc0dBQ0FFO0lBQ0E7SUFDQVk7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQXJCO1FBQ0EvRTtNQUNBO1FBQ0EwRDtRQUNBQTtNQUNBO0lBQ0E7SUFDQTtJQUNBMkM7TUFDQTtNQUNBO1FBQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO1FBQ0EvQjtVQUNBQztRQUNBO01BQ0E7UUFDQTtRQUNBO1VBQ0E7UUFDQTtNQUNBO0lBQ0E7SUFDQStCO01BQ0E7TUFDQTtRQUNBbkM7TUFDQTtNQUNBO01BQ0E7TUFDQVY7TUFDQXFCO1FBQ0EvRTtNQUNBO1FBQ0E7UUFDQTtVQUNBMEQ7VUFDQUE7VUFDQUE7VUFDQUE7VUFDQUE7VUFDQUE7VUFDQTtZQUNBQTtZQUNBQTtZQUNBMkI7Y0FDQTNCO1lBQ0E7VUFDQTtVQUNBO1lBQ0FBO1lBQ0FBO1lBQ0EyQjtjQUNBM0I7Y0FDQUE7Y0FDQUE7Y0FDQUE7WUFDQTtVQUNBO1lBQ0FBO1lBQ0FBO1VBQ0E7UUFFQTtRQUNBO01BQ0E7SUFDQTtJQUNBOEM7TUFDQTtNQUNBO1FBQ0E7UUFDQTtNQUNBO01BQ0E5QztNQUNBQTtNQUNBcUI7UUFDQS9FO1FBQ0FXO01BQ0E7UUFDQTtRQUNBO1VBQ0ErQztVQUNBO1lBQ0FBO1VBQ0E7UUFDQTtVQUNBO1lBQ0FBO1VBQ0E7WUFDQTtZQUNBO1lBQ0FBO1VBQ0E7UUFDQTtNQUNBO0lBQ0E7SUFDQStDO01BQ0FDO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO1FBQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO1FBQ0E7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtRQUNBO1FBQ0E7TUFDQTtNQUNBbkQ7TUFDQUE7TUFDQXFCO1FBQ0EvRTtRQUNBVztNQUNBO1FBQ0E7UUFDQTtVQUNBK0M7VUFDQTtZQUNBQTtVQUNBO1FBQ0E7VUFDQTtZQUNBQTtVQUNBO1lBQ0E7WUFDQTtZQUNBQTtVQUNBO1FBQ0E7TUFDQTtJQUNBO0lBQ0FvRDtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtRQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7TUFDQTtNQUNBcEM7TUFDQUE7UUFDQS9FO1FBQ0FlO1FBQ0FxRztNQUNBO1FBQ0FyQztRQUNBO1VBQ0FBO1FBQ0E7VUFDQUE7VUFDQXJCO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1VBQ0FBO1FBQ0E7TUFDQTtJQUVBO0lBQ0EyRDtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0F0QztRQUNBL0U7TUFDQTtRQUNBO1VBQ0E7VUFDQTtRQUNBO1VBQ0E7UUFDQTtRQUNBVTtRQUNBQTtRQUNBZ0Q7TUFDQTtJQUNBO0lBQ0E0RDtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTlEO01BQ0FBO01BQ0FxQjtNQUNBQTtRQUNBL0U7TUFDQTtRQUNBK0U7UUFDQTtVQUNBQTtRQUNBO1VBQ0FyQjtVQUNBQTtRQUNBO01BQ0E7SUFDQTtJQUNBK0Q7TUFDQTtJQUNBO0lBQ0FDO01BQ0E7SUFDQTtJQUNBQztNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtRQUNBO1FBQ0FULHlGQUNBVTtNQUNBO01BQ0E7UUFDQVY7TUFDQTtNQUNBO0lBQ0E7SUFDQVc7TUFDQTtNQUNBO0lBQ0E7SUFDQUM7TUFDQTtNQUNBO1FBQ0E1RDtRQUNBVjtNQUNBOztNQUNBZ0Q7SUFDQTtJQUNBdUI7TUFDQTtNQUNBbEQ7UUFBQS9FO01BQUE7UUFDQTtVQUNBMEQ7UUFDQTtNQUNBO0lBQ0E7SUFDQXdFO01BQ0FuRDtNQUNBO0lBQ0E7SUFDQW9EO01BQ0E7TUFDQTtNQUNBNUQ7UUFDQTZEO1FBQ0FDO1VBQ0E7VUFDQTtZQUNBO1lBQ0E7Y0FDQUM7WUFDQTtZQUNBO1lBQ0FDO1lBQ0FBO1lBQ0FBO1lBQ0FBO1lBQ0FBO1lBQ0FBLHdFQUNBLHlFQUNBeEQ7WUFDQXdEO1lBQ0E7WUFDQTtjQUNBO2dCQUNBO2tCQUNBQTtrQkFDQUE7a0JBQ0FBO2tCQUNBO29CQUNBO29CQUNBO3NCQUNBQyxrREFDQUM7b0JBQ0E7b0JBQ0E7c0JBQ0FELDJEQUNBO29CQUNBO29CQUNBRDtrQkFDQTtnQkFDQTtjQUNBO1lBQ0E7WUFDQWhFO1VBQ0E7UUFDQTtNQUNBO0lBQ0E7SUFDQTtJQUNBbUU7TUFBQTtNQUFBO1FBQUE7VUFBQTtZQUFBO2NBQUE7Z0JBQUEsTUFDQUM7a0JBQUE7a0JBQUE7Z0JBQUE7Z0JBQUE7Y0FBQTtnQkFLQTtnQkFDQTtjQUFBO2NBQUE7Z0JBQUE7WUFBQTtVQUFBO1FBQUE7TUFBQTtJQUNBO0lBQ0FDO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtRQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7UUFDQWxGO1FBQ0FBO01BQ0E7TUFDQTtRQUNBQTtRQUNBQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0FBO01BQ0E7TUFDQTtNQUNBQTtNQUNBO01BQ0E7UUFDQUE7UUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBQTtNQUNBO1FBQ0E7UUFDQUE7TUFDQTtJQUNBO0lBQ0FtRjtNQUNBO01BQ0E7UUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBOUQ7UUFBQS9FO1FBQUE2QjtNQUFBO0lBQ0E7SUFDQWlIO01BQ0E7TUFDQS9EO1FBQ0EvRTtRQUNBaUc7TUFDQTtRQUNBO1VBQ0F2QztVQUNBQTtRQUNBO01BQ0E7SUFDQTtJQUNBcUY7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBeEU7UUFDQXlFO1FBQ0FDO1FBQ0FDO1FBQ0FDO01BQ0E7SUFDQTtJQUNBQztNQUNBO01BQ0E7UUFDQTtRQUNBO1FBQ0E7VUFDQTtRQUNBO1FBQ0ExRjtRQUNBO1VBQ0E7VUFDQUE7UUFDQTtNQUNBO0lBQ0E7RUFDQTtBQUNBO0FBQUEsMkIiLCJmaWxlIjoiMzkuanMiLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XHJcblx0PHZpZXcgY2xhc3M9XCJwYWdlXCIgdi1pZj1cImlzbG9hZFwiIDpzdHlsZT1cIntoZWlnaHQ6cGFnZUhlaWdodCsncHgnfVwiPlxyXG5cdFx0PHN3aXBlciBjbGFzcz1cInN3aXBlclwiIDpzdHlsZT1cIntoZWlnaHQ6cGFnZUhlaWdodCsncHgnfVwiIDpjaXJjdWxhcj1cImNpcmN1bGFyXCIgOnZlcnRpY2FsPVwidHJ1ZVwiIEBjaGFuZ2U9XCJvblN3aXBlckNoYW5nZVwiPlxyXG5cdFx0XHQ8c3dpcGVyLWl0ZW0gdi1mb3I9XCJpdGVtIGluIHZpZGVvTGlzdFwiIDprZXk9XCJpdGVtLmlkXCI+XHJcblx0XHRcdFx0PHZpZGVvIGNsYXNzPVwidmlkZW9cIiA6c3R5bGU9XCJ7aGVpZ2h0OnBhZ2VIZWlnaHQrJ3B4J31cIiA6aWQ9XCJpdGVtLmlkXCIgOnJlZj1cIml0ZW0uaWRcIiA6c3JjPVwiaXRlbS5zcmNcIiA6Y29udHJvbHM9XCJmYWxzZVwiIDpsb29wPVwidHJ1ZVwiXHJcblx0XHRcdFx0XHQ6c2hvdy1jZW50ZXItcGxheS1idG49XCJmYWxzZVwiIEB0YXA9XCJwbGF5cGF1c2VcIiBAcGxheT1cIm9ucGxheVwiIEBlbmRlZD1cInBsYXllbmRcIiBAdGltZXVwZGF0ZT1cInRpbWV1cGRhdGVcIiBAZXJyb3I9XCJjaGFuZ2VCaWRcIiA6ZW5hYmxlLXByb2dyZXNzLWdlc3R1cmU9J3ZpZGVvR2VzdHVyZSc+PC92aWRlbz5cclxuXHRcdFx0PC9zd2lwZXItaXRlbT5cclxuXHRcdDwvc3dpcGVyPlxyXG5cdFx0PHZpZXcgdi1pZj1cIiFpc2FsaXBheVwiIGNsYXNzPVwiZ29iYWNrXCIgQHRhcD1cImdvYmFja1wiIDpzdHlsZT1cInt0b3A6Z29iYWNrdG9wSGVpZ2h0KydweCd9XCI+XHJcblx0XHRcdDxpbWFnZSBjbGFzcz1cImdvYmFjay1pbWdcIiA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvZ29iYWNrLnBuZydcIiAvPlxyXG5cdFx0PC92aWV3PlxyXG5cdFx0PHZpZXcgdi1pZj1cIiFpc3BsYXlzdFwiIGNsYXNzPVwicGxheWJveFwiIEB0YXAuc3RvcD1cInBsYXlDbGlja1wiPlxyXG5cdFx0XHQ8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3Nob3J0dmlkZW9fcGxheW51bS5wbmcnXCIgY2xhc3M9XCJwbGF5Ym94LWltZ1wiIC8+XHJcblx0XHQ8L3ZpZXc+XHJcblx0XHQ8YmxvY2sgdi1pZj1cIiFzaG9ydHZpZGVvU3R5bGVcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJ2aWRlby1yaWdodC1wb3MgZmxleFwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwibG9nb1wiIEB0YXA9XCJnb3RvdXJsXCJcclxuXHRcdFx0XHRcdDpkYXRhLXVybD1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5iaWQ9PTA/Jy9wYWdlcy9pbmRleC9pbmRleCc6Jy9wYWdlcy9idXNpbmVzcy9pbmRleD9pZD0nK3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5iaWRcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmxvZ29cIiBjbGFzcz1cImxvZ28taW1nXCIgLz5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ2aWRlby1yaWdodC1wb3Mtb3B0aW9uc1wiID5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlb192aWV3LnBuZydcIiBjbGFzcz1cInZpZXdudW0taW1nXCIgLz48dGV4dFx0Y2xhc3M9XCJ2aWV3bnVtLXR4dFwiPnt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnZpZXdfbnVtfX08L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwidmlkZW8tcmlnaHQtcG9zLW9wdGlvbnNcIiBAdGFwPVwiZG96YW5cIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmlzemFuID8gcHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlb19saWtlMi5wbmcnOnByZV91cmwrJy9zdGF0aWMvaW1nL3Nob3J0dmlkZW9fbGlrZS5wbmcnXCJcclxuXHRcdFx0XHRcdFx0Y2xhc3M9XCJsaWtlbnVtLWltZ1wiIC8+PHRleHQgY2xhc3M9XCJsaWtlbnVtLXR4dFwiPnt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnphbl9udW19fTwvdGV4dD5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ2aWRlby1yaWdodC1wb3Mtb3B0aW9uc1wiIEB0YXA9XCJjb21tZW50Q2xpY2tcIiB2LWlmPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmNvbW1lbnQ9PTFcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlb19jb21tZW50LnBuZydcIiBjbGFzcz1cImNvbW1lbnRudW0taW1nXCIgLz48dGV4dFxyXG5cdFx0XHRcdFx0XHRjbGFzcz1cImNvbW1lbnRudW0tdHh0XCI+e3t2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0uY29tbWVudG51bX19PC90ZXh0PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cInZpZGVvLXJpZ2h0LXBvcy1vcHRpb25zXCIgQHRhcD1cInNoYXJlQ2xpY2tcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlb19zaGFyZS5wbmcnXCIgY2xhc3M9XCJzaGFyZW51bS1pbWdcIiAvPlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0PC9ibG9jaz5cclxuXHRcdDxibG9jayB2LWlmPVwic2hvcnR2aWRlb1N0eWxlXCI+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwidmlkZW8tcmlnaHQtcG9zIGZsZXhcIj5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImxvZ29cIiBAdGFwPVwiZ290b3VybFwiXHJcblx0XHRcdFx0XHQ6ZGF0YS11cmw9XCJ2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0uYmlkPT0wPycvcGFnZXMvaW5kZXgvaW5kZXgnOicvcGFnZXMvYnVzaW5lc3MvaW5kZXg/aWQ9Jyt2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0uYmlkXCI+XHJcblx0XHRcdFx0XHQ8aW1hZ2UgOnNyYz1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5sb2dvXCIgY2xhc3M9XCJsb2dvLWltZ1wiIC8+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwidmlkZW8tcmlnaHQtcG9zLW9wdGlvbnNcIiBAdGFwPVwiZG96YW5cIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmlzemFuID8gYCR7cHJlX3VybH0vc3RhdGljL2ltZy9zaG9ydHZpZGVvL2RpYW56YW5hY3RpdmUucG5nYDpgJHtwcmVfdXJsfS9zdGF0aWMvaW1nL3Nob3J0dmlkZW8vZGlhbnphbi5wbmdgXCJcdGNsYXNzPVwibGlrZW51bS1pbWdcIiAvPlxyXG5cdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJsaWtlbnVtLXR4dFwiPnt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnphbl9udW19fTwvdGV4dD5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ2aWRlby1yaWdodC1wb3Mtb3B0aW9uc1wiIEB0YXA9XCJjb21tZW50Q2xpY2tcIiB2LWlmPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmNvbW1lbnQ9PTFcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlby9waW5nbHVuLnBuZydcIiBjbGFzcz1cImNvbW1lbnRudW0taW1nXCIgLz5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwiY29tbWVudG51bS10eHRcIj57e3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5jb21tZW50bnVtfX08L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwidmlkZW8tcmlnaHQtcG9zLW9wdGlvbnNcIiBAdGFwPVwic2hhcmVDbGlja1wiPlxyXG5cdFx0XHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9zaG9ydHZpZGVvX3NoYXJlLnBuZydcIiBjbGFzcz1cInNoYXJlbnVtLWltZ1wiIC8+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cInNoYXJlbnVtLXR4dFwiPnt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnNoYXJlX251bX19PC90ZXh0PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0PC9ibG9jaz5cclxuXHRcdDx2aWV3IGNsYXNzPVwibGlua3VybFwiIEB0YXA9XCJnb3RvdXJsXCIgOmRhdGEtdXJsPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmxpbmt1cmxcIlxyXG5cdFx0XHR2LWlmPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLmxpbmt1cmwgJiYgIXNob3J0dmlkZW9TdHlsZVwiPlxyXG5cdFx0XHQ8dGV4dCBjbGFzcz1cImxpbmt1cmwtdHh0XCI+e3t2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ubGlua25hbWV9fTwvdGV4dD5cclxuXHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9zaG9ydHZpZGVvX2Fycm93cmlnaHQucG5nJ1wiIGNsYXNzPVwibGlua3VybC1pbWdcIiAvPlxyXG5cdFx0PC92aWV3PlxyXG5cdFx0PCEtLSA8dmlldyBjbGFzcz1cImJvdHRvbXNoYWRvd1wiIDpzdHlsZT1cIm1lbnVpbmRleCA+IC0xID8gJ2JvdHRvbToxMTBycHgnOicnXCI+PC92aWV3PiAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY2FydFwiIDpzdHlsZT1cIm1lbnVpbmRleCA+IC0xIHx8IGJvdHRvbXNoYXJlX3N0YXR1cyA9PSAyID8gJ2JvdHRvbToxNTBycHgnOicnXCIgdi1pZj1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9udW0gPiAwICYmICFzaG9ydHZpZGVvU3R5bGVcIlxyXG5cdFx0XHRAdGFwPVwicHJvYm94Q2xpY2tcIj5cclxuXHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9zaG9ydHZpZGVvX2NhcnQucG5nJ1wiIGNsYXNzPVwiY2FydC1pbWdcIiAvPjx0ZXh0XHJcblx0XHRcdFx0Y2xhc3M9XCJjYXJ0LXR4dFwiPnt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnByb251bX19PC90ZXh0PlxyXG5cdFx0PC92aWV3PlxyXG5cdFx0PCEtLSDllYblk4Hkv6Hmga/moYYgLS0+XHJcblx0XHQ8dmlldyBjbGFzcz1cInByb2RpYWxvZ1wiIDpzdHlsZT1cIm1lbnVpbmRleCA+IC0xIHx8IGJvdHRvbXNoYXJlX3N0YXR1cyA9PSAyID8gJ2JvdHRvbToyMzBycHgnOicnXCJcclxuXHRcdFx0di1pZj1cIiF2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ubGlua3VybCAmJiBwcm9kaWFsb2dzaG93ICYmIHZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9pZCA+IDBcIj5cclxuICAgICAgPHZpZXcgdi1pZj1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm90eXBlID09ICdzaG9wJ1wiIEB0YXA9XCJnb3RvdXJsXCIgOmRhdGEtdXJsPVwiJy9wYWdlcy9zaG9wL3Byb2R1Y3Q/aWQ9Jyt2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ucHJvaWRcIj5cclxuICAgICAgICA8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3Nob3J0dmlkZW9fcHJvYmcucG5nJ1wiIGNsYXNzPVwicHJvZGlhbG9nLWJnaW1nXCIgLz5cclxuICAgICAgICA8dmlldyBjbGFzcz1cInByb2RpYWxvZy1jb250ZW50XCI+XHJcbiAgICAgICAgICA8aW1hZ2UgOnNyYz1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9waWNcIiBjbGFzcz1cInByb2RpYWxvZy1jb250ZW50LWltZ1wiIC8+XHJcbiAgICAgICAgICA8dmlldyBjbGFzcz1cInByb2RpYWxvZy1jb250ZW50LWluZm9cIj5cclxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJwcm9kaWFsb2ctY29udGVudC1uYW1lXCI+e3t2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ucHJvbmFtZX19PC90ZXh0PlxyXG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cInByb2RpYWxvZy1jb250ZW50LXNhbGVzXCI+e3t2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ucHJvc2FsZXN9feS6uui0reS5sDwvdGV4dD5cclxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJwcm9kaWFsb2ctY29udGVudC1wcmljZVwiPu+/pXt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnByb3NlbGxfcHJpY2V9fTwvdGV4dD5cclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICA8L3ZpZXc+XHJcbiAgICAgICAgPGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9jbG9zZS5wbmcnXCIgY2xhc3M9XCJwcm9kaWFsb2ctY2xvc2VcIiBAdGFwLnN0b3A9XCJwcm9kaWFsb2dDbG9zZVwiIC8+XHJcbiAgICAgIDwvdmlldz5cclxuICAgICAgPHZpZXcgdi1pZj1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm90eXBlID09ICdnaWZ0X2JhZydcIiBAdGFwPVwiZ290b3VybFwiIDpkYXRhLXVybD1cIicvcGFnZXNBL2dpZnRiYWcvbGlzdD9nYmlkPScgKyB2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ucHJvaWQrJyZiaWQ9Jyt2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ucHJvYmlkXCIgPlxyXG4gICAgICAgIDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlb19wcm9iZy5wbmcnXCIgY2xhc3M9XCJwcm9kaWFsb2ctYmdpbWdcIiAvPlxyXG4gICAgICAgIDx2aWV3IGNsYXNzPVwicHJvZGlhbG9nLWNvbnRlbnRcIj5cclxuICAgICAgICAgIDxpbWFnZSA6c3JjPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnByb3BpY1wiIGNsYXNzPVwicHJvZGlhbG9nLWNvbnRlbnQtaW1nXCIgLz5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwicHJvZGlhbG9nLWNvbnRlbnQtaW5mb1wiPlxyXG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cInByb2RpYWxvZy1jb250ZW50LW5hbWVcIj57e3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9uYW1lfX08L3RleHQ+XHJcbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicHJvZGlhbG9nLWNvbnRlbnQtc2FsZXNcIj48L3RleHQ+XHJcbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicHJvZGlhbG9nLWNvbnRlbnQtcHJpY2VcIj7vv6V7e3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9zZWxsX3ByaWNlfX08L3RleHQ+XHJcbiAgICAgICAgICA8L3ZpZXc+XHJcbiAgICAgICAgPC92aWV3PlxyXG4gICAgICAgIDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvY2xvc2UucG5nJ1wiIGNsYXNzPVwicHJvZGlhbG9nLWNsb3NlXCIgQHRhcC5zdG9wPVwicHJvZGlhbG9nQ2xvc2VcIiAvPlxyXG4gICAgICA8L3ZpZXc+XHJcblx0XHQ8L3ZpZXc+XHJcblxyXG5cdFx0PHZpZXcgY2xhc3M9XCJ0aXRsZVwiIDpzdHlsZT1cIm1lbnVpbmRleCA+IC0xIHx8IGJvdHRvbXNoYXJlX3N0YXR1cyA9PSAyID8gJ2JvdHRvbTozMDBycHgnOicnXCIgdi1pZj0nIXNob3J0dmlkZW9TdHlsZSc+PHRleHRcclxuXHRcdFx0XHRjbGFzcz1cInRpdGxlLXR4dFwiPnt7dmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLm5hbWV9fTwvdGV4dD48L3ZpZXc+XHJcblx0XHQ8dmlldyBjbGFzcz1cImRlc2NyaXB0aW9uXCIgOnN0eWxlPVwibWVudWluZGV4ID4gLTEgIHx8IGJvdHRvbXNoYXJlX3N0YXR1cyA9PSAyPyAnYm90dG9tOjIwMHJweCc6JydcIj48dGV4dFxyXG5cdFx0XHRcdGNsYXNzPVwiZGVzY3JpcHRpb24tdHh0XCI+e3t2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0uZGVzY3JpcHRpb259fTwvdGV4dD48L3ZpZXc+XHJcbiAgICAgICAgXHJcbiAgICA8dmlldyB2LWlmPVwiYm90dG9tc2hhcmVfc3RhdHVzID09IDJcIiBjbGFzcz1cImJvdHRvbXNoYXJlXCI+XHJcbiAgICAgIDx2aWV3IHN0eWxlPVwid2lkdGg6IDcyMHJweDttYXJnaW46IDAgYXV0bztkaXNwbGF5OiBmbGV4O2ZsZXgtZGlyZWN0aW9uOiB1bnNldDtcIj5cclxuICAgICAgICA8dmlldyB2LWlmPVwic2hhcmVpbmZvclwiIGNsYXNzPVwibm9jc3MgYm90dG9tc2hhcmVfaXRlbSBcIj5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwibm9jc3NcIiBzdHlsZT1cImp1c3RpZnktY29udGVudDogY2VudGVyO1wiPlxyXG4gICAgICAgICAgICA8aW1hZ2UgOnNyYz1cInNoYXJlaW5mb3IuaGVhZGltZ1wiIGNsYXNzPVwiYm90dG9tc2hhcmVfaGVhZGltZ1wiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjojY2NjXCI+PC9pbWFnZT5cclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwibm9jc3MgYm90dG9tc2hhcmVfdGl0bGVcIj5cclxuICAgICAgICAgICAge3tzaGFyZWluZm9yLm5pY2tuYW1lfX1cclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICA8L3ZpZXc+XHJcbiAgICAgICAgPHZpZXcgY2xhc3M9XCJub2NzcyBib3R0b21zaGFyZV9pdGVtXCIgQHRhcD1cInNoYXJlQ2xpY2tcIj5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwibm9jc3NcIiBzdHlsZT1cImp1c3RpZnktY29udGVudDogY2VudGVyO1wiPlxyXG4gICAgICAgICAgICA8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3Nob3J0dmlkZW9fc2hhcmUucG5nJ1wiIGNsYXNzPVwiYm90dG9tc2hhcmVfaGVhZGltZ1wiIHN0eWxlPVwiYm9yZGVyLXJhZGl1czogMDtib3JkZXI6IDA7XCI+PC9pbWFnZT5cclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwibm9jc3MgYm90dG9tc2hhcmVfdGl0bGVcIj5cclxuICAgICAgICAgICDliIbkuqtcclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICA8L3ZpZXc+XHJcbiAgICAgICAgPHZpZXcgIHYtaWY9XCJ2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ucHJvbnVtID4gMFwiIEB0YXA9XCJwcm9ib3hDbGlja1wiIGNsYXNzPVwibm9jc3MgYm90dG9tc2hhcmVfaXRlbVwiPlxyXG4gICAgICAgICAgPHZpZXcgY2xhc3M9XCJub2Nzc1wiIHN0eWxlPVwianVzdGlmeS1jb250ZW50OiBjZW50ZXI7XCI+XHJcbiAgICAgICAgICAgIDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvY2FydF82NC5wbmcnXCIgY2xhc3M9XCJib3R0b21zaGFyZV9oZWFkaW1nXCIgc3R5bGU9XCJib3JkZXItcmFkaXVzOiAwO2JvcmRlcjogMDtcIj48L2ltYWdlPlxyXG4gICAgICAgICAgPC92aWV3PlxyXG4gICAgICAgICAgPHZpZXcgY2xhc3M9XCJub2NzcyBib3R0b21zaGFyZV90aXRsZVwiPlxyXG4gICAgICAgICAgIDx0ZXh0ICB2LWlmPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnByb3R5cGUgPT0gJ3Nob3AnXCI+56uL5Y2z6LSt5LmwPC90ZXh0PlxyXG4gICAgICAgICAgIDx0ZXh0ICB2LWlmPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnByb3R5cGUgPT0gJ2dpZnRfYmFnJ1wiPueri+WNs+mihuWPljwvdGV4dD5cclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICAgIFxyXG4gICAgICAgIDwvdmlldz5cclxuICAgICAgICA8dmlldyB2LWlmPVwiYmluZm8gJiYgYmluZm8uYmlkPjBcIiBAdGFwPVwib3BlbkxvY2F0aW9uXCIgOmRhdGEtbGF0aXR1ZGU9XCJiaW5mby5sYXRpdHVkZVwiIDpkYXRhLWxvbmdpdHVkZT1cImJpbmZvLmxvbmdpdHVkZVwiIDpkYXRhLWNvbXBhbnk9XCJiaW5mby5uYW1lXCIgOmRhdGEtYWRkcmVzcz1cImJpbmZvLmFkZHJlc3NcIiBjbGFzcz1cIm5vY3NzIGJvdHRvbXNoYXJlX2l0ZW1cIj5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwibm9jc3NcIiBzdHlsZT1cImp1c3RpZnktY29udGVudDogY2VudGVyO1wiPlxyXG4gICAgICAgICAgICA8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL2Rhb2hhbmcucG5nJ1wiIGNsYXNzPVwiYm90dG9tc2hhcmVfaGVhZGltZ1wiIHN0eWxlPVwiYm9yZGVyLXJhZGl1czogMDtib3JkZXI6IDA7XCI+PC9pbWFnZT5cclxuICAgICAgICAgIDwvdmlldz5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwibm9jc3MgYm90dG9tc2hhcmVfdGl0bGVcIj5cclxuICAgICAgICAgICB7e2JpbmZvLm5hbWV9fVxyXG4gICAgICAgICAgPC92aWV3PlxyXG4gICAgICAgIDwvdmlldz5cclxuICAgICAgPC92aWV3PlxyXG4gICAgPC92aWV3PlxyXG5cdFx0PGxvYWRpbmcgdi1pZj1cImxvYWRpbmdcIj48L2xvYWRpbmc+XHJcblx0XHQ8ZHAtdGFiYmFyIDpvcHQ9XCJvcHRcIiBAZ2V0bWVudWluZGV4PVwiZ2V0bWVudWluZGV4XCI+PC9kcC10YWJiYXI+XHJcblx0XHQ8cG9wbXNnIHJlZj1cInBvcG1zZ1wiPjwvcG9wbXNnPlxyXG5cclxuXHRcdDx2aWV3IGNsYXNzPVwicG9wdXBzaGFyZV9fY29udGVudFwiIHYtaWY9XCJzaGFyZXR5cGV2aXNpYmxlXCIgOnN0eWxlPVwibWVudWluZGV4ID4gLTEgPyAnYm90dG9tOjExMHJweCc6JydcIj5cclxuXHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9jbG9zZS5wbmcnXCIgY2xhc3M9XCJwb3B1cHNoYXJlX19jbG9zZTJcIiBAdGFwLnN0b3A9XCJoYW5kbGVDbGlja01hc2tcIiAvPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnRcIj5cclxuXHRcdFx0XHQ8IS0tICNpZmRlZiBBUFAgLS0+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJzaGFyZXR5cGVjb250ZW50LWYxXCIgQHRhcD1cInNoYXJlYXBwXCIgdi1pZj1cInBsYXRmb3JtID09ICdhcHAnXCI+XHJcblx0XHRcdFx0XHQ8aW1hZ2UgY2xhc3M9XCJzaGFyZXR5cGVjb250ZW50LWYxLWltZ1wiIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9zaGFyZWZyaWVuZHMucG5nJ1wiIC8+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnQtZjEtdDFcIj7liIbkuqvnu5nlpb3lj4s8L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDwhLS0gI2VuZGlmIC0tPlxyXG5cdFx0XHRcdDwhLS0gI2lmZGVmIEg1IC0tPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwic2hhcmV0eXBlY29udGVudC1mMVwiIEB0YXA9XCJzaGFyZW1wXCIgdi1pZj1cInBsYXRmb3JtID09ICdtcCdcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnQtZjEtaW1nXCIgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3NoYXJlZnJpZW5kcy5wbmcnXCIgLz5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwic2hhcmV0eXBlY29udGVudC1mMS10MVwiPuWIhuS6q+e7meWlveWPizwvdGV4dD5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PCEtLSAjZW5kaWYgLS0+XHJcblx0XHRcdFx0PGJ1dHRvbiBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnQtZjFcIiBvcGVuLXR5cGU9XCJzaGFyZVwiIHYtaWY9XCJwbGF0Zm9ybSAhPSAnaDUnICYmIHBsYXRmb3JtICE9ICdtcCdcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnQtZjEtaW1nXCIgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3NoYXJlZnJpZW5kcy5wbmcnXCIgLz5cclxuXHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwic2hhcmV0eXBlY29udGVudC1mMS10MVwiPuWIhuS6q+e7meWlveWPizwvdGV4dD5cclxuXHRcdFx0XHQ8L2J1dHRvbj5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnQtZjJcIiBAdGFwPVwic2hvd1Bvc3RlclwiPlxyXG5cdFx0XHRcdFx0PGltYWdlIGNsYXNzPVwic2hhcmV0eXBlY29udGVudC1mMi1pbWdcIiA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hhcmVwaWMucG5nJ1wiIC8+XHJcblx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cInNoYXJldHlwZWNvbnRlbnQtZjItdDFcIj7nlJ/miJDliIbkuqvlm77niYc8L3RleHQ+XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHQ8L3ZpZXc+XHJcblx0XHQ8dmlldyBjbGFzcz1cInBvc3RlckRpYWxvZ1wiIHYtaWY9XCJzaG93cG9zdGVyXCI+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwicG9zdGVyRGlhbG9nLW1haW5cIj5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cInBvc3RlckRpYWxvZy1jbG9zZVwiIEB0YXA9XCJwb3N0ZXJEaWFsb2dDbG9zZVwiPlxyXG5cdFx0XHRcdFx0PGltYWdlIGNsYXNzPVwicG9zdGVyRGlhbG9nLWltZ1wiIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9jbG9zZS5wbmcnXCIgLz5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJwb3N0ZXJEaWFsb2ctY29udGVudFwiPlxyXG5cdFx0XHRcdFx0PGltYWdlIGNsYXNzPVwicG9zdGVyRGlhbG9nLWNvbnRlbnQtaW1nXCIgOnNyYz1cInBvc3RlcnBpY1wiIG1vZGU9XCJhc3BlY3RGaXRcIiBAdGFwPVwicHJldmlld0ltYWdlXCJcclxuXHRcdFx0XHRcdFx0OmRhdGEtdXJsPVwicG9zdGVycGljXCI+PC9pbWFnZT5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHJcblx0XHQ8IS0t6K+E6K66LS0+XHJcblx0XHQ8dmlldyBjbGFzcz1cInBsYm94XCIgdi1pZj1cInNob3djb21tZW50XCIgOnN0eWxlPVwibWVudWluZGV4ID4gLTEgPyAnYm90dG9tOjExMHJweCc6J2JvdHRvbTowcnB4J1wiPlxyXG5cdFx0XHQ8dmlldyA6Y2xhc3M9XCJbY29tbWVudFNjcm9sbFRvcCA+IDEgPyAncGxib3hfdGl0bGVUb3AnOicnLCdwbGJveF90aXRsZSddXCI+PHRleHQgY2xhc3M9XCJwbGJveF90aXRsZS10MVwiPuivhOiuujwvdGV4dD48dGV4dFxyXG5cdFx0XHRcdFx0Y2xhc3M9XCJwbGJveF90aXRsZS10MlwiPih7e3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5jb21tZW50bnVtfX0pPC90ZXh0Pjwvdmlldz5cclxuXHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9jbG9zZS5wbmcnXCIgY2xhc3M9XCJwbGJveC1jbG9zZVwiIEB0YXAuc3RvcD1cImNvbW1lbnRDbGlja1wiIC8+XHJcblx0XHRcdDxzY3JvbGwtdmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnRcIiBzY3JvbGwteT1cInRydWVcIiBAc2Nyb2xsdG9sb3dlcj1cImdldG1vcmVjb21tZW50XCIgQHNjcm9sbD0nY29tbWVudFNjcm9sbCcgQHNjcm9sbHRvdXBwZXI9J2NvbW1lbnRTY3JvbGx0b3VwcGVyJz5cclxuXHRcdFx0XHQ8YmxvY2sgdi1mb3I9XCIoaXRlbSwgaWR4KSBpbiBjb21tZW50bGlzdFwiIDprZXk9XCJpdGVtLmlkXCI+XHJcblx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtaXRlbVwiPlxyXG5cdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtaXRlbS1mMSBmbGV4MFwiPlxyXG5cdFx0XHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwiaXRlbS5oZWFkaW1nXCIgY2xhc3M9XCJwbGJveF9jb250ZW50LWl0ZW0tZjEtaW1nXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtaXRlbS1mMiBmbGV4LWNvbFwiPlxyXG5cdFx0XHRcdFx0XHRcdDx0ZXh0IGNsYXNzPVwicGxib3hfY29udGVudC1pdGVtLWYyLXQxXCI+e3tpdGVtLm5pY2tuYW1lfX08L3RleHQ+XHJcblx0XHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJwbGJveF9jb250ZW50LWl0ZW0tZjItdDIgcGxib3hfY29udGVudC1wbGNvbnRlbnRcIj5cclxuXHRcdFx0XHRcdFx0XHRcdDxibG9jayB2LWZvcj1cImNvbiBpbiBpdGVtLmNvbnRlbnRcIj5cclxuXHRcdFx0XHRcdFx0XHRcdFx0PHRleHQgdi1pZj1cImNvbi50eXBlPT0ndGV4dCdcIlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwicGxib3hfY29udGVudC1wbGNvbnRlbnQtdGV4dFwiPnt7Y29uLmNvbnRlbnR9fTwvdGV4dD5cclxuXHRcdFx0XHRcdFx0XHRcdFx0PGltYWdlIHYtaWY9XCJjb24udHlwZT09J2ltYWdlJ1wiIDpzcmM9XCJjb24uY29udGVudFwiXHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0Y2xhc3M9XCJwbGJveF9jb250ZW50LXBsY29udGVudC1pbWFnZVwiPjwvaW1hZ2U+XHJcblx0XHRcdFx0XHRcdFx0XHQ8L2Jsb2NrPlxyXG5cdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHQ8YmxvY2sgdi1pZj1cIml0ZW0ucmVwbHlsaXN0Lmxlbmd0aD4wXCI+XHJcblx0XHRcdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtcmVsaXN0XCI+XHJcblx0XHRcdFx0XHRcdFx0XHRcdDxibG9jayB2LWZvcj1cIihoZml0ZW0sIGluZGV4KSBpbiBpdGVtLnJlcGx5bGlzdFwiIDprZXk9XCJpbmRleFwiPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwicGxib3hfY29udGVudC1yZWxpc3QtaXRlbTJcIj5cclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiZmxleC1yb3cgZmxleC15LWNlbnRlclwiPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHQ8aW1hZ2UgOnNyYz1cImhmaXRlbS5oZWFkaW1nXCIgY2xhc3M9XCJwbGJveF9jb250ZW50LXJlbGlzdC1oZWFkaW1nXCIgLz5cclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJwbGJveF9jb250ZW50LXJlbGlzdC1uaWNrbmFtZVwiPnt7aGZpdGVtLm5pY2tuYW1lfX08L3RleHQ+XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtcmVsaXN0LWYyIHBsYm94X2NvbnRlbnQtcGxjb250ZW50XCI+XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdDxibG9jayB2LWZvcj1cImNvbiBpbiBoZml0ZW0uY29udGVudFwiPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdDx0ZXh0IHYtaWY9XCJjb24udHlwZT09J3RleHQnXCJcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwicGxib3hfY29udGVudC1wbGNvbnRlbnQtdGV4dFwiPnt7Y29uLmNvbnRlbnR9fTwvdGV4dD5cclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHQ8aW1hZ2Ugdi1pZj1cImNvbi50eXBlPT0naW1hZ2UnXCIgOnNyYz1cImNvbi5jb250ZW50XCJcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwicGxib3hfY29udGVudC1wbGNvbnRlbnQtaW1hZ2VcIj48L2ltYWdlPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHQ8L2Jsb2NrPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHRcdFx0PC9ibG9jaz5cclxuXHRcdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHQ8L2Jsb2NrPlxyXG5cdFx0XHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwicGxib3hfY29udGVudC1pdGVtLWYyLXQzXCI+XHJcblx0XHRcdFx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cInBsYm94X2NvbnRlbnQtaXRlbS1mMi10My14MVwiPnt7aXRlbS5jcmVhdGV0aW1lfX08L3RleHQ+XHJcblx0XHRcdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtaXRlbS1mMi10My14MlwiPjx0ZXh0IGNsYXNzPVwicGxib3hfY29udGVudC1pdGVtLWYyLXBodWlmdVwiXHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0QHRhcD1cInJlcGx5Q2xpY2tcIiA6ZGF0YS1pZD1cIml0ZW0uaWRcIiA6ZGF0YS1uaWNrbmFtZT1cIml0ZW0ubmlja25hbWVcIj7lm57lpI08L3RleHQ+XHJcblx0XHRcdFx0XHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94X2NvbnRlbnQtaXRlbS1mMi1wemFuXCIgQHRhcD1cInB6YW5cIiA6ZGF0YS1pZD1cIml0ZW0uaWRcIlxyXG5cdFx0XHRcdFx0XHRcdFx0XHQ6ZGF0YS1pbmRleD1cImlkeFwiPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHQ8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3phbi0nICsgKGl0ZW0uaXN6YW49PTE/JzInOicxJykgKyAnLnBuZydcIlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwicGxib3hfY29udGVudC1pdGVtLWYyLXB6YW4taW1nXCIgLz48dGV4dFxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdGNsYXNzPVwicGxib3hfY29udGVudC1pdGVtLWYyLXB6YW4tdHh0XCI+e3tpdGVtLnphbn19PC90ZXh0PlxyXG5cdFx0XHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDwvYmxvY2s+XHJcblx0XHRcdFx0PHZpZXcgdi1pZj1cIm5vbW9yZVwiPjx0ZXh0IGNsYXNzPVwiY29tbWVudC1ub21vcmVcIj7msqHmnInmm7TlpJrmlbDmja7kuoY8L3RleHQ+PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IHYtaWY9XCJub2RhdGFcIiBjbGFzcz1cImZsZXggZmxleC14LWNlbnRlciBmbGV4LXktY2VudGVyXCIgc3R5bGU9XCJ3aWR0aDogMTAwJTtoZWlnaHQ6IDEwMCU7XCI+PHRleHQgY2xhc3M9XCJjb21tZW50LW5vZGF0YVwiPuaaguaXoOivhOiuuiE8L3RleHQ+PC92aWV3PlxyXG5cdFx0XHQ8L3Njcm9sbC12aWV3PlxyXG5cdFx0XHQ8bG9hZGluZyB2LWlmPVwibG9hZGluZ1wiPjwvbG9hZGluZz5cclxuXHRcdFx0PHZpZXcgc3R5bGU9XCJoZWlnaHQ6MTYwcnB4XCI+PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cInBsYm94LXJlcGx5c2hhZG93XCIgdi1pZj1cImhmaWQhPTBcIiBAdGFwLnN0b3A9XCJyZXBseXNoYWRvd0NsaWNrXCI+PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cInBpbmdsdW5cIj5cclxuXHRcdFx0XHQ8aW1hZ2UgQHRhcD1cInRvZ2dsZUZhY2VCb3hcIiBjbGFzcz1cInBpbmdsdW4tZmFjZWljb25cIiA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvZmFjZS1pY29uLnBuZydcIj48L2ltYWdlPlxyXG5cdFx0XHRcdDxpbnB1dCBAY29uZmlybT1cInNlbmRNZXNzYWdlXCIgQGZvY3VzPVwib25JbnB1dEZvY3VzXCIgQGlucHV0PVwibWVzc2FnZUNoYW5nZVwiIGNsYXNzPVwicGluZ2x1bi1pbnB1dFwiXHJcblx0XHRcdFx0XHRjb25maXJtSG9sZD1cInRydWVcIiBjb25maXJtVHlwZT1cInNlbmRcIiBjdXJzb3JTcGFjaW5nPVwiMjBcIiB0eXBlPVwidGV4dFwiIDp2YWx1ZT1cIm1lc3NhZ2VcIlxyXG5cdFx0XHRcdFx0OnBsYWNlaG9sZGVyPVwibWVzc2FnZWhvbGRlclwiIC8+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJwaW5nbHVuLWJ1eWJ0blwiIEB0YXA9XCJzZW5kY29tbWVudFwiPjx0ZXh0IGNsYXNzPVwicGluZ2x1bi1idXlidG4tdHh0XCI+5Y+R6KGoPC90ZXh0Pjwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8d3hmYWNlIHYtaWY9XCJmYWNlc2hvd1wiIEBzZWxlY3RmYWNlPVwic2VsZWN0ZmFjZVwiPjwvd3hmYWNlPlxyXG5cdFx0PC92aWV3PlxyXG5cclxuXHRcdDwhLS3llYblk4EtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwicHJvYm94XCIgdi1pZj1cInNob3dwcm9kdWN0XCIgOnN0eWxlPVwibWVudWluZGV4ID4gLTEgPyAnYm90dG9tOjExMHJweCc6J2JvdHRvbTowcnB4J1wiPlxyXG4gICAgICA8YmxvY2sgdi1pZj1cInByb2xpc3QgJiYgcHJvbGlzdFswXSAmJiBwcm9saXN0WzBdWyd0eXBlJ10gPT0gJ2dpZnRfYmFnJ1wiPlxyXG4gICAgICAgIDx2aWV3IGNsYXNzPVwicHJvYm94X3RpdGxlXCI+XHJcbiAgICAgICAgICA8dGV4dCBjbGFzcz1cInByb2JveF90aXRsZS10MVwiPuekvOWMheivpuaDhTwvdGV4dD5cclxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicGxib3hfdGl0bGUtdDJcIj4oe3twcm9saXN0Lmxlbmd0aH19KTwvdGV4dD5cclxuICAgICAgICA8L3ZpZXc+XHJcbiAgICAgIDwvYmxvY2s+XHJcbiAgICAgIDxibG9jayB2LWVsc2U+XHJcbiAgICAgICAgPHZpZXcgY2xhc3M9XCJwcm9ib3hfdGl0bGVcIj5cclxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicHJvYm94X3RpdGxlLXQxXCI+5YWo6YOo5ZWG5ZOBPC90ZXh0PlxyXG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJwbGJveF90aXRsZS10MlwiPih7e3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9udW19fSk8L3RleHQ+XHJcbiAgICAgICAgPC92aWV3PlxyXG4gICAgICA8L2Jsb2NrPlxyXG5cdFx0XHQ8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL2Nsb3NlLnBuZydcIiBjbGFzcz1cInBsYm94LWNsb3NlXCIgQHRhcC5zdG9wPVwicHJvYm94Q2xpY2tDbG9zZVwiIC8+XHJcblx0XHRcdDxzY3JvbGwtdmlldyBjbGFzcz1cInByb2JveF9jb250ZW50XCIgc2Nyb2xsLXk9XCJ0cnVlXCI+XHJcblx0XHRcdFx0PGJsb2NrIHYtZm9yPVwiKGl0ZW0sIGlkeCkgaW4gcHJvbGlzdFwiIDprZXk9XCJpdGVtLmlkXCI+XHJcblx0XHRcdFx0XHQ8dmlldyB2LWlmPVwiaXRlbS50eXBlID09ICdzaG9wJ1wiIGNsYXNzPVwicHJvYm94X2NvbnRlbnQtaXRlbVwiIEB0YXA9XCJnb3RvdXJsXCIgOmRhdGEtdXJsPVwiJy9wYWdlcy9zaG9wL3Byb2R1Y3Q/aWQ9JytpdGVtLmlkXCI+XHJcblx0XHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwiaXRlbS5waWNcIiBjbGFzcz1cInByb2JveF9jb250ZW50LWl0ZW0taW1nXCIgLz5cclxuXHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJwcm9ib3hfY29udGVudC1pdGVtLWluZm9cIj5cclxuXHRcdFx0XHRcdFx0XHQ8dGV4dCBjbGFzcz1cInByb2JveF9jb250ZW50LWl0ZW0tbmFtZVwiPnt7aXRlbS5uYW1lfX08L3RleHQ+XHJcblx0XHRcdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJwcm9ib3hfY29udGVudC1pdGVtLXNhbGVzXCI+e3tpdGVtLnNhbGVzfX3kurrotK3kubA8L3RleHQ+XHJcblx0XHRcdFx0XHRcdFx0PHRleHQgY2xhc3M9XCJwcm9ib3hfY29udGVudC1pdGVtLXByaWNlXCI+77+le3tpdGVtLnNlbGxfcHJpY2V9fTwvdGV4dD5cclxuXHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInByb2JveF9jb250ZW50LWl0ZW0tYnRuXCI+PHRleHQgY2xhc3M9XCJwcm9ib3hfY29udGVudC1pdGVtLWJ0bi10eHRcIj7nq4vljbPmiqLotK08L3RleHQ+XHJcblx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuICAgICAgICAgIDx2aWV3IHYtaWY9XCJpdGVtLnR5cGUgPT0gJ2dpZnRfYmFnJ1wiIGNsYXNzPVwicHJvYm94X2NvbnRlbnQtaXRlbVwiIEB0YXAuc3RvcD1cImdvdG91cmxcIiA6ZGF0YS11cmw9XCInL3BhZ2VzQS9naWZ0YmFnL2RldGFpbD9pZD0nICsgaXRlbS5pZCsnJmdiaWQ9JyArIGl0ZW0uZ2JpZCsnJmJpZD0nK2l0ZW0uYmlkXCI+XHJcbiAgICAgICAgICBcdDxpbWFnZSA6c3JjPVwiaXRlbS5waWNcIiBjbGFzcz1cInByb2JveF9jb250ZW50LWl0ZW0taW1nXCIgLz5cclxuICAgICAgICAgIFx0PHZpZXcgY2xhc3M9XCJwcm9ib3hfY29udGVudC1pdGVtLWluZm9cIiBzdHlsZT1cIm92ZXJmbG93OiBoaWRkZW47ZGlzcGxheTogYmxvY2s7XCI+XHJcbiAgICAgICAgICBcdFx0PHRleHQgY2xhc3M9XCJwcm9ib3hfY29udGVudC1pdGVtLW5hbWVcIj57e2lkeCsxfX3jgIEge3tpdGVtLm5hbWV9fTwvdGV4dD5cclxuICAgICAgICAgIFx0XHQ8dmlldyBjbGFzcz1cInByb2JveF9jb250ZW50LWl0ZW0tcHJpY2VcIiBzdHlsZT1cImZsZXgtZGlyZWN0aW9uOiB1bnNldDtkaXNwbGF5OmJsb2NrO2xpbmUtaGVpZ2h0OiA2MHJweDtoZWlnaHQ6IDYwcnB4O292ZXJmbG93OiBoaWRkZW47XCI+XHJcbiAgICAgICAgICAgICAgICDvv6V7e2l0ZW0uc2VsbF9wcmljZX19XHJcbiAgICAgICAgICAgICAgICA8dmlldyBjbGFzcz1cImdiZGVzY1wiPuivpuaDhTwvdmlldz5cclxuICAgICAgICAgICAgICA8L3ZpZXc+XHJcbiAgICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJnYnNob3J0ZGVzY1wiIHYtaWY9XCJpdGVtLnNob3J0ZGVzY1wiID57e2l0ZW0uc2hvcnRkZXNjfX08L3RleHQ+XHJcbiAgICAgICAgICBcdDwvdmlldz5cclxuICAgICAgICAgIDwvdmlldz5cclxuXHRcdFx0XHQ8L2Jsb2NrPlxyXG4gICAgICAgIDxibG9jayB2LWlmPVwicHJvbGlzdCAmJiBwcm9saXN0WzBdICYmIHByb2xpc3RbMF1bJ3R5cGUnXSA9PSAnZ2lmdF9iYWcnXCI+XHJcbiAgICAgICAgICA8dmlldyBzdHlsZT1cIndpZHRoOjEwMCU7aGVpZ2h0OjExMHJweDtib3gtc2l6aW5nOmNvbnRlbnQtYm94XCIgY2xhc3M9XCJub3RhYmJhcmJvdFwiPjwvdmlldz5cclxuICAgICAgICAgIDx2aWV3IGNsYXNzPVwiYm90dG9tYmFyIGZsZXgtcm93XCIgOmNsYXNzPVwibWVudWluZGV4Pi0xPyd0YWJiYXJib3QnOidub3RhYmJhcmJvdCdcIj5cclxuICAgICAgICAgIFx0PHZpZXcgc3R5bGU9XCJ0ZXh0LWFsaWduOiBjZW50ZXI7bGluZS1oZWlnaHQ6IDEwMCU7d2lkdGg6IDUwJTtcIj5cclxuICAgICAgICAgICAgICA8dGV4dCB2LWlmPVwicHJvbGlzdFswXVsncGlyY2UnXT4wXCI+5Lu35qC877ya77+le3twcm9saXN0WzBdWydwaXJjZSddfX08L3RleHQ+XHJcbiAgICAgICAgICAgICAgPHRleHQgdi1lbHNlPuS7t+agvO+8muWFjei0uTwvdGV4dD5cclxuICAgICAgICAgICAgPC92aWV3PlxyXG4gICAgICAgICAgXHQ8dmlldyBjbGFzcz1cInRvYnV5XCIgOnN0eWxlPVwie21hcmdpbjonMCBhdXRvJ31cIiBAdGFwLnN0b3A9XCJnb3RvXCIgOmRhdGEtdXJsPVwiJy9wYWdlc0EvZ2lmdGJhZy9idXk/Z2JpZD0nICsgcHJvbGlzdFswXVsnZ2JpZCddICsgJyZudW09MSZiaWQ9Jytwcm9saXN0WzBdWydiaWQnXVwiID48dGV4dD7nq4vljbPpooblj5Y8L3RleHQ+PC92aWV3PlxyXG4gICAgICAgICAgPC92aWV3PlxyXG4gICAgICAgIDwvYmxvY2s+XHJcblx0XHRcdDwvc2Nyb2xsLXZpZXc+XHJcblx0XHQ8L3ZpZXc+XHJcblx0XHQ8IS0tIOWAkuiuoeaXtiAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY291bnQtbWFpblwiIHYtaWY9XCJjb3VudE1tYWluU3RhdHVzXCIgQGNsaWNrPVwib3BlblBvcHVwU2hvd1wiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cInBvc3Rpb25zLXZpZXdcIj5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImNsYXNzMVwiIDpzdHlsZT1cInsgYmFja2dyb3VuZDogYGNvbmljLWdyYWRpZW50KCNmMDZlMzQgJHtjdXJyZW50VmFsdWV9JSwgJHtpbmFjdGl2ZUNvbG9yfSAke2N1cnJlbnRWYWx1ZX0lIDEwMCUpYCB9XCI+PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiY2lyY2xlXCI+XHJcblx0XHRcdFx0XHQ8YmxvY2sgdi1pZj1cImNvdW50VGltZVNob3dcIj5cclxuXHRcdFx0XHRcdFx0PHZpZXcgdi1pZj1cImNvdW50VGV4dFNob3dcIiBjbGFzcz1cInRpbWUtbnVtLXZpZXdcIj5cclxuXHRcdFx0XHRcdFx0XHQ8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL2dpZnQucG5nJ1wiIHN0eWxlPVwid2lkdGg6IDc2cnB4OyBoZWlnaHQ6IDc2cnB4O1wiPjwvaW1hZ2U+XHJcblx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ0ZXh0LXRpcHNcIiB2LWVsc2U+XHJcblx0XHRcdFx0XHRcdFx0PHZpZXc+5aWW5YqxPC92aWV3PlxyXG5cdFx0XHRcdFx0XHRcdDx2aWV3PuW3suiOt+W+lzwvdmlldz5cclxuXHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0PC9ibG9jaz5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcbjwhLS0gXHRcdFx0XHQ8dmlldyBjbGFzcz1cInJld2FyZC10ZXh0XCIgOnN0eWxlPVwie3dpZHRoOiAgYXdhcmRNc2dTaG93ID8gJzI2MCUnOicxMDAlJ31cIj5cclxuXHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwidGV4dC12aWV3XCIgdi1pZj1cImF3YXJkTXNnVHh0U2hvd1wiPnt7YXdhcmRNc2dUeHR9fTwvdmlldz5cclxuXHRcdFx0XHQ8L3ZpZXc+IC0tPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiY2lyY2xlMVwiIDpzdHlsZT1cIntiYWNrZ3JvdW5kOnQoJ2NvbG9yMScpfVwiPjwvdmlldz5cclxuXHRcdFx0XHQ8dmlldyBjbGFzcz1cImNpcmNsZTJcIiA6c3R5bGU9XCJ7IHRyYW5zZm9ybTogYHRyYW5zbGF0ZVgoLTUwJSkgcm90YXRlKCR7Y3VycmVudFZhbHVlICogMy42fWRlZylgfVwiPlxyXG5cdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJjaXJjbGUyLXJcIiA6c3R5bGU9XCJ7YmFja2dyb3VuZDp0KCdjb2xvcjEnKSB9XCI+PC92aWV3PlxyXG5cdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0PC92aWV3PlxyXG5cdFx0PCEtLSDojrflvpflpZblirEgLS0+XHJcblx0XHQ8YmxvY2sgdi1pZj1cInBvcHVwU2hvd1wiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImdpdmUtY291cG9uIGZsZXgteC1jZW50ZXIgZmxleC15LWNlbnRlclwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPSdjb3Vwb24tYmxvY2snPlxyXG5cdFx0XHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKyhvbmx5X3Nob3c9PTE/Jy9zdGF0aWMvaW1nL2NvdXBvbi10b3AyLnBuZyc6Jy9zdGF0aWMvaW1nL2NvdXBvbi10b3AucG5nJylcIiBzdHlsZT1cIndpZHRoOjYzMHJweDtoZWlnaHQ6MzMwcnB4O1wiPjwvaW1hZ2U+XHJcblx0XHRcdFx0XHQ8dmlldyBAdGFwPVwiZ2l2ZV9jb3Vwb25fY2xvc2VcIiA6ZGF0YS11cmw9XCJnaXZlX2NvdXBvbl9jbG9zZV91cmxcIiBjbGFzcz1cImNvdXBvbi1kZWwgZmxleC14LWNlbnRlciBmbGV4LXktY2VudGVyXCI+XHJcblx0XHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvY291cG9uLWRlbC5wbmcnXCI+PC9pbWFnZT5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiZmxleCBmbGV4LXgtY2VudGVyIGZsZXgteS1jZW50ZXJcIj5cclxuXHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJjb3Vwb24taW5mb1wiPlxyXG5cdFx0XHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiZmxleC14LWNlbnRlciBjb3Vwb24tZ2V0XCIgc3R5bGU9XCJ0ZXh0LWFsaWduOiBjZW50ZXI7XCI+XHJcblx0XHRcdFx0XHRcdFx0XHR7e3Rpc3BUZXh0UmV3YXJkfX1cclxuXHRcdFx0XHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0XHRcdFx0PHZpZXcgc3R5bGU9XCJiYWNrZ3JvdW5kOiNmNWY1ZjU7cGFkZGluZzoxMHJweCAwOyBtYXgtaGVpZ2h0OiA2MDBycHg7IG92ZXJmbG93LXk6IHNjcm9sbDtcIj5cclxuXHRcdFx0XHRcdFx0XHQ8YmxvY2sgdi1mb3I9XCIoaXRlbSxpbmRleCkgaW4gZ2l2ZV9yZXdhcmRfbGlzdFwiIDprZXk9XCJpdGVtLmlkXCI+XHJcblx0XHRcdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cImNvdXBvbi1jb3Vwb25cIj5cclxuXHRcdFx0XHRcdFx0XHRcdFx0PHZpZXcgOmNsYXNzPVwiaXRlbS50eXBlPT0xPydwdF9pbWcxJzoncHRfaW1nMidcIj48L3ZpZXc+XHJcblx0XHRcdFx0XHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwicHRfbGVmdFwiIDpjbGFzcz1cIml0ZW0udHlwZT09MT8nJzonYmcyJ1wiPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiZjFcIj57e2l0ZW0udmFsdWV9fTwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cInB0X3JpZ2h0XCI+XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJmMVwiPlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ0MVwiPnt7aXRlbS50aXRsZX19PC92aWV3PlxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0PHZpZXcgY2xhc3M9XCJ0MlwiIHYtaWY9XCJpdGVtLnNlY190aXRsZVwiPnt7aXRlbS5zZWNfdGl0bGV9fTwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHQ8L2Jsb2NrPlxyXG5cdFx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdFx0XHQ8dmlldyB2LWlmPVwib25seV9zaG93PT0wXCIgQHRhcD1cImdvdG9cIiBkYXRhLXVybD1cIi9wYWdlcy9teS91c2VyY2VudGVyXCIgc3R5bGU9XCJ0ZXh0LWFsaWduOiBjZW50ZXI7XCIgY2xhc3M9XCJmbGV4LXgtY2VudGVyIGNvdXBvbi1idG5cIj7liY3lvoDmn6XnnIs8L3ZpZXc+XHJcblx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvYmxvY2s+XHJcblx0XHQ8IS0tIOS/oeaBryAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY291bnQtbWFpbi1pbmZvIGZsZXggZmxleC15LWNlbnRlciBmbGV4LXJvd1wiIDpzdHlsZT1cInt0b3A6Z29iYWNrdG9wSGVpZ2h0KzM4KydweCd9XCIgdi1pZj1cInNob3J0dmlkZW9TdHlsZVwiXHJcblx0XHRAdGFwPVwiZ290b3VybFwiIDpkYXRhLXVybD1cInZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5iaWQ9PTA/Jy9wYWdlcy9pbmRleC9pbmRleCc6Jy9wYWdlcy9idXNpbmVzcy9pbmRleD9pZD0nK3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5iaWRcIj5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJoZWFkLXBvcnRyYWl0XCI+XHJcblx0XHRcdFx0PGltYWdlIDpzcmM9XCJ2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0ubG9nb1wiPjwvaW1hZ2U+XHJcblx0XHRcdDwvdmlldz5cclxuXHRcdFx0PHZpZXcgY2xhc3M9XCJpbmZvLXZpZXcgZmxleCBmbGV4LWNvbFwiPlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiaW5mby12aWV3LXRpdGxlXCI+e3tiaW5mby5uYW1lfX08L3ZpZXc+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJpbmZvLXZpZXctemFuXCI+e3t2aWRlb0RhdGFMaXN0W192aWRlb0RhdGFJbmRleF0uemFuX251bX195Lq654K56LWePC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHQ8L3ZpZXc+XHJcblx0XHQ8IS0tIOivhOiuuui9ruaSrSAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwiY29tbWVudC1yb3RhdGlvbi12aWV3XCIgdi1pZj1cInNob3J0dmlkZW9TdHlsZVwiPlxyXG5cdFx0XHQ8c3dpcGVyIDphdXRvcGxheT1cInRydWVcIiA6aW50ZXJ2YWw9XCI1MDAwXCIgOnZlcnRpY2FsPVwidHJ1ZVwiIDpkaXNwbGF5LW11bHRpcGxlLWl0ZW1zPScyJyBjaXJjdWxhciBzdHlsZT1cImhlaWdodDogMTIwcnB4O1wiPlxyXG5cdFx0XHRcdDxzd2lwZXItaXRlbSB2LWZvcj1cIihpdGVtLGluZGV4KSBpbiBjb21tZW50bGlzdFwiIGNsYXNzPVwiY29tbWVudC1zd2lwZXItaXRlbVwiIEB0YXA9XCJjb21tZW50Q2xpY2tcIj5cclxuXHRcdFx0XHRcdDx2aWV3IGNsYXNzPVwiY29tbWVudC1vcHRpb25zIGZsZXggZmxleC15LWNlbnRlciBmbGV4LXJvd1wiPlxyXG5cdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cIm5pY2stdGV4dFwiPnt7aXRlbS5uaWNrbmFtZS5yZXBsYWNlKC9eLnsyfS8sICcqKionKX1977yaPC92aWV3PlxyXG5cdFx0XHRcdFx0XHQ8dmlldyBjbGFzcz1cImNvbW1lbnQtdGV4dFwiPlxyXG5cdFx0XHRcdFx0XHRcdDxibG9jayB2LWZvcj1cImNvbiBpbiBpdGVtLmNvbnRlbnRcIj5cclxuXHRcdFx0XHRcdFx0XHRcdDx2aWV3IHYtaWY9XCJjb24udHlwZT09J3RleHQnXCJcdGNsYXNzPVwiY29tbWVudC10ZXh0LXZpZXdcIj57e2Nvbi5jb250ZW50fX08L3ZpZXc+XHJcblx0XHRcdFx0XHRcdFx0XHQ8aW1hZ2Ugdi1pZj1cImNvbi50eXBlPT0naW1hZ2UnXCIgOnNyYz1cImNvbi5jb250ZW50XCIgY2xhc3M9XCJwbGNvbnRlbnQtaW1hZ2VcIj48L2ltYWdlPlxyXG5cdFx0XHRcdFx0XHRcdDwvYmxvY2s+XHJcblx0XHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHRcdDwvdmlldz5cclxuXHRcdFx0XHQ8L3N3aXBlci1pdGVtPlxyXG5cdFx0XHQ8L3N3aXBlcj5cclxuXHRcdDwvdmlldz5cclxuXHRcdDwhLS0g5bqV6YOo5oyJ6ZKu77yM56uL5Y2z5oqi6LStLemCgOivt+WlveWPiyAtLT5cclxuXHRcdDx2aWV3IGNsYXNzPVwicGFnZS1idXQtdmlldyBmbGV4XCIgdi1pZj1cInNob3J0dmlkZW9TdHlsZVwiPlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImJ1dC1vcHRpb25zLXRvcCBmbGV4XCI+XHJcblx0XHRcdFx0PHZpZXcgY2xhc3M9XCJmbGV4IGJ1dC10b3BcIiBAY2xpY2s9XCJnb2JhY2tob21lXCI+XHJcblx0XHRcdFx0XHQ8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3Nob3J0dmlkZW8vc2hvdXllLnBuZydcIj48L2ltYWdlPlxyXG5cdFx0XHRcdFx06aaW6aG1XHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHRcdDx2aWV3IGNsYXNzPVwiZmxleCBidXQtdG9wXCIgQHRhcD1cImdvdG9cIiA6ZGF0YS11cmw9XCIndGVsOjonK3ZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS50ZWxcIj5cclxuXHRcdFx0XHRcdDxpbWFnZSA6c3JjPVwicHJlX3VybCsnL3N0YXRpYy9pbWcvc2hvcnR2aWRlby9kaWFuaHVhLnBuZydcIj48L2ltYWdlPlxyXG5cdFx0XHRcdFx05a6i5pyNXHJcblx0XHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8L3ZpZXc+XHJcblx0XHRcdDx2aWV3IGNsYXNzPVwiYnV0LW9wdGlvbnMtdmlldyBmbGV4IGZsZXgteS1jZW50ZXIgaW52aXRhdGlvbi1jbGFzc1wiIEB0YXA9XCJzaGFyZUNsaWNrXCIgOnN0eWxlPVwie3dpZHRoOnZpZGVvRGF0YUxpc3RbX3ZpZGVvRGF0YUluZGV4XS5wcm9udW0gPiAwID8gJyc6JzQ3MHJweCd9XCI+XHJcblx0XHRcdFx0PGltYWdlIDpzcmM9XCJwcmVfdXJsKycvc3RhdGljL2ltZy9zaG9ydHZpZGVvL2ZlbnhpYW5nbGlhbmppZS5wbmcnXCI+PC9pbWFnZT5cclxuXHRcdFx0XHTpgoDor7flpb3lj4tcclxuXHRcdFx0PC92aWV3PlxyXG5cdFx0XHQ8dmlldyBjbGFzcz1cImJ1dC1vcHRpb25zLXZpZXcgZmxleCBmbGV4LXktY2VudGVyIGZsYXNoLXNhbGUtY2xhc3NcIiBAdGFwPVwicHJvYm94Q2xpY2tcIiB2LWlmPVwidmlkZW9EYXRhTGlzdFtfdmlkZW9EYXRhSW5kZXhdLnByb251bSA+IDBcIj5cclxuXHRcdFx0XHQ8aW1hZ2UgOnNyYz1cInByZV91cmwrJy9zdGF0aWMvaW1nL3Nob3J0dmlkZW8vZ291d3VjaGUucG5nJ1wiPjwvaW1hZ2U+XHJcblx0XHRcdFx056uL5Y2z5oqi6LStXHJcblx0XHRcdDwvdmlldz5cclxuXHRcdDwvdmlldz5cclxuXHQ8L3ZpZXc+XHJcbjwvdGVtcGxhdGU+XHJcbjxzY3JpcHQ+XHJcblx0dmFyIGFwcCA9IGdldEFwcCgpO1xyXG4gIHZhciBpbnRlcnZhbCA9IG51bGw7XHJcblx0ZXhwb3J0IGRlZmF1bHQge1xyXG5cdFx0ZGF0YSgpIHtcclxuXHRcdFx0cmV0dXJuIHtcclxuXHRcdFx0XHRvcHQ6IHt9LFxyXG5cdFx0XHRcdGxvYWRpbmc6IGZhbHNlLFxyXG5cdFx0XHRcdGlzbG9hZDogZmFsc2UsXHJcblx0XHRcdFx0bWVudWluZGV4OiAtMSxcclxuXHRcdFx0XHRub21vcmU6IGZhbHNlLFxyXG5cdFx0XHRcdG5vZGF0YTogZmFsc2UsXHJcblx0XHRcdFx0cGxhdGZvcm06IGFwcC5nbG9iYWxEYXRhLnBsYXRmb3JtLFxyXG5cdFx0XHRcdHByZV91cmw6IGFwcC5nbG9iYWxEYXRhLnByZV91cmwsXHJcblx0XHRcdFx0Z29iYWNrdG9wSGVpZ2h0OiA0MCxcclxuXHRcdFx0XHRvbmx5X3Nob3c6IDAsXHJcblx0XHRcdFx0cGxheXN0OiB0cnVlLFxyXG5cdFx0XHRcdGNpcmN1bGFyOiB0cnVlLFxyXG5cdFx0XHRcdHZpZGVvTGlzdDogW3tcclxuXHRcdFx0XHRcdGlkOiBcInZpZGVvMFwiLFxyXG5cdFx0XHRcdFx0c3JjOiBcIlwiLFxyXG5cdFx0XHRcdFx0aW1nOiBcIlwiXHJcblx0XHRcdFx0fSwge1xyXG5cdFx0XHRcdFx0aWQ6IFwidmlkZW8xXCIsXHJcblx0XHRcdFx0XHRzcmM6IFwiXCIsXHJcblx0XHRcdFx0XHRpbWc6IFwiXCJcclxuXHRcdFx0XHR9LCB7XHJcblx0XHRcdFx0XHRpZDogXCJ2aWRlbzJcIixcclxuXHRcdFx0XHRcdHNyYzogXCJcIixcclxuXHRcdFx0XHRcdGltZzogXCJcIlxyXG5cdFx0XHRcdH1dLFxyXG5cdFx0XHRcdF92aWRlb0RhdGFJbmRleDogMCxcclxuXHRcdFx0XHR2aWRlb0RhdGFMaXN0OiBbXSxcclxuXHRcdFx0XHRwcm9kaWFsb2dzaG93OiB0cnVlLFxyXG5cdFx0XHRcdHNoYXJldHlwZXZpc2libGU6IGZhbHNlLFxyXG5cdFx0XHRcdHNob3dwb3N0ZXI6IGZhbHNlLFxyXG5cdFx0XHRcdHBvc3RlcnBpYzogXCJcIixcclxuXHRcdFx0XHRzaG93Y29tbWVudDogZmFsc2UsXHJcblx0XHRcdFx0Y29tbWVudGxpc3Q6IFtdLFxyXG5cdFx0XHRcdHBhZ2VudW06IDEsXHJcblx0XHRcdFx0bWVzc2FnZTogXCJcIixcclxuXHRcdFx0XHR0cmltTWVzc2FnZTogXCJcIixcclxuXHRcdFx0XHRmYWNlc2hvdzogZmFsc2UsXHJcblx0XHRcdFx0aGZpZDogMCxcclxuXHRcdFx0XHRtZXNzYWdlaG9sZGVyOiAn5Y+R6KGo6K+E6K66JyxcclxuXHRcdFx0XHRzaG93cHJvZHVjdDogZmFsc2UsXHJcblx0XHRcdFx0cHJvbGlzdDogW10sXHJcblx0XHRcdFx0aXNwbGF5OiBmYWxzZSxcclxuXHRcdFx0XHRpc3BsYXlzdDogdHJ1ZSxcclxuXHRcdFx0XHRpc2FsaXBheTpmYWxzZSxcclxuXHRcdFx0XHRwYWdlSGVpZ2h0OlwiXCIsXHJcbiAgICAgICAgYm90dG9tc2hhcmVfc3RhdHVzOjAsLy/lupXpg6jliIbkuqvkv6Hmga9cclxuICAgICAgICBpc2xvb2tsb2c6ZmFsc2UsLy/mmK/lkKborrDlvZVcclxuICAgICAgICBjdXJyZW50VGltZTogMCwgIC8v5b2T5YmN6L+b5bqmXHJcbiAgICAgICAgZHVyYXRpb246ICcnLCAvLyDmgLvov5vluqZcclxuICAgICAgICBwbGF5SmQ6MCxcclxuICAgICAgICBub3d0aW1lOicnLFxyXG4gICAgICAgIGppbmR1OicnLC8v5b2T5YmN6KeG6aKR6L+b5bqmXHJcbiAgICAgICAgc2hhcmVpbmZvcjonJyxcclxuICAgICAgICBiaW5mbzonJyxcclxuXHRcdFx0XHRwYWdlc2hvdzp0cnVlLFxyXG5cdFx0XHRcdGN1cnJlbnRWYWx1ZTogMCxcclxuXHRcdFx0XHRpbmFjdGl2ZUNvbG9yOicjZWNlY2VjJyxcclxuXHRcdFx0XHRjb3VudGRvd25HZXRUeXBlOmZhbHNlLFxyXG5cdFx0XHRcdGNvdW50VGV4dFNob3c6dHJ1ZSxcclxuXHRcdFx0XHRkanNtaW46JzAwJyxcclxuXHRcdFx0XHRkanNzZWM6JzAwJyxcclxuXHRcdFx0XHRjb3VudFRpbWVTaG93OmZhbHNlLFxyXG5cdFx0XHRcdGF3YXJkTXNnU2hvdzpmYWxzZSxcclxuXHRcdFx0XHRhd2FyZE1zZ1R4dDonJyxcclxuXHRcdFx0XHRhd2FyZE1zZ1R4dFNob3c6ZmFsc2UsXHJcblx0XHRcdFx0aGFzTW9yZVN0YXR1czpmYWxzZSxcclxuXHRcdFx0XHRoYXNNb3JlU3RhdHVzSDU6dHJ1ZSxcclxuXHRcdFx0XHRjb3VudE1tYWluU3RhdHVzOmZhbHNlLFxyXG5cdFx0XHRcdHBvcHVwU2hvdzpmYWxzZSxcclxuXHRcdFx0XHRnaXZlX3Jld2FyZF9saXN0OltdLFxyXG5cdFx0XHRcdGRlZmF1bHRfYXdhcmRfbGlzdDpbXSxcclxuXHRcdFx0XHR0aXNwVGV4dFJld2FyZDon6KeC55yL5a6M5pW06KeG6aKR6I635b6X5Lul5LiL5aWW5YqxJyxcclxuXHRcdFx0XHR2aWRlb0dlc3R1cmU6dHJ1ZSwvLyDop4bpopHlv6vov5vmiYvlir9cclxuXHRcdFx0XHRzaG9ydHZpZGVvU3R5bGU6ZmFsc2UsXHJcblx0XHRcdFx0Y29tbWVudFNjcm9sbFRvcDowLFxyXG5cdFx0XHRcdHdhdGNoZWRWaWRlb3M6IHt9LCAvLyDorrDlvZXlt7Lop4LnnIvov4fnmoTop4bpopFcclxuXHRcdFx0XHR3YXRjaGVkU2Vjb25kczogMCwgLy8g5b2T5YmN6KeG6aKR5bey6KeC55yL55qE56eS5pWwXHJcblx0XHRcdFx0cmV3YXJkR2l2ZW46IGZhbHNlLCAvLyDmmK/lkKblt7Lnu4/nu5nkuojlpZblirFcclxuXHRcdFx0XHR0aW1lcjogbnVsbCAvLyDorqHml7blmahcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuXHRcdG9uTG9hZDogZnVuY3Rpb24ob3B0KSB7XHJcbiAgICAgIHZhciB0aGF0ID0gdGhpcztcclxuXHRcdFx0dmFyIG9wdCA9IGFwcC5nZXRvcHRzKG9wdCk7XHJcbiAgICAgIHRoYXQub3B0ID0gb3B0O1xyXG5cdFx0fSxcclxuXHRcdG9uUmVhZHkoKSB7XHJcblx0XHRcdHRoaXMuaW5pdCgpO1xyXG5cdFx0XHR0aGlzLmdldGRhdGEoKTtcclxuXHRcdFx0dmFyIHN5c2luZm8gPSB1bmkuZ2V0U3lzdGVtSW5mb1N5bmMoKTtcclxuXHRcdFx0dGhpcy5wYWdlSGVpZ2h0ID0gc3lzaW5mby53aW5kb3dIZWlnaHQ7XHJcblx0XHRcdGlmIChzeXNpbmZvICYmIHN5c2luZm8uc3RhdHVzQmFySGVpZ2h0KSB7XHJcblx0XHRcdFx0dGhpcy5nb2JhY2t0b3BIZWlnaHQgPSBzeXNpbmZvLnN0YXR1c0JhckhlaWdodDtcclxuXHRcdFx0fVxyXG5cdFx0XHQvLyAjaWZkZWYgSDVcclxuXHRcdFx0dGhpcy5nb2JhY2t0b3BIZWlnaHQgPSAyMDtcclxuXHRcdFx0Ly8gI2VuZGlmXHJcblx0XHRcdGlmKHVuaS5nZXRTeXN0ZW1JbmZvU3luYygpLnVuaVBsYXRmb3JtPT0nbXAtYWxpcGF5J3x8dW5pLmdldFN5c3RlbUluZm9TeW5jKCkudW5pUGxhdGZvcm09PSdtcC1iYWlkdScpe1xyXG5cdFx0XHRcdHRoaXMuaXNhbGlwYXkgPSB0cnVlO1xyXG5cdFx0XHR9XHJcblx0XHR9LFxyXG5cdFx0b25TaGFyZUFwcE1lc3NhZ2U6IGZ1bmN0aW9uKCkge1xyXG5cdFx0XHR0aGlzLmdldHNoYXJlTnVtKCk7XHJcblx0XHRcdHJldHVybiB0aGlzLl9zaGFyZXd4KHtcclxuXHRcdFx0XHR0aXRsZTogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5uYW1lLFxyXG5cdFx0XHRcdHBpYzogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5jb3ZlcmltZyxcclxuXHRcdFx0XHRsaW5rOmAvYWN0aXZpdHkvc2hvcnR2aWRlby9kZXRhaWw/aWQ9JHt0aGlzLnZpZGVvRGF0YUxpc3RbdGhpcy5fdmlkZW9EYXRhSW5kZXhdLmlkfWBcclxuXHRcdFx0fSk7XHJcblx0XHR9LFxyXG5cdFx0b25TaGFyZVRpbWVsaW5lOiBmdW5jdGlvbigpIHtcclxuXHRcdFx0dGhpcy5nZXRzaGFyZU51bSgpO1xyXG5cdFx0XHR2YXIgc2hhcmV3eGRhdGEgPSB0aGlzLl9zaGFyZXd4KHtcclxuXHRcdFx0XHR0aXRsZTogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5uYW1lLFxyXG5cdFx0XHRcdHBpYzogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5jb3ZlcmltZ1xyXG5cdFx0XHR9KTtcclxuXHRcdFx0dmFyIHF1ZXJ5ID0gKHNoYXJld3hkYXRhLnBhdGgpLnNwbGl0KCc/JylbMV0rJyZzZWV0eXBlPWNpcmNsZSc7XHJcblx0XHRcdHJldHVybiB7XHJcblx0XHRcdFx0dGl0bGU6IHNoYXJld3hkYXRhLnRpdGxlLFxyXG5cdFx0XHRcdGltYWdlVXJsOiBzaGFyZXd4ZGF0YS5pbWFnZVVybCxcclxuXHRcdFx0XHRxdWVyeTogcXVlcnlcclxuXHRcdFx0fVxyXG5cdFx0fSxcclxuICAgIG9uVW5sb2FkOiBmdW5jdGlvbiAoKSB7XHJcbiAgICAgIGNsZWFySW50ZXJ2YWwoaW50ZXJ2YWwpO1xyXG4gICAgICBpZih0aGlzLmlzbG9va2xvZyl7XHJcbiAgICAgICAgdGhpcy51cGppbmR1KCk7Ly/mm7TmlrDov5vluqZcclxuICAgICAgfVxyXG4gICAgfSxcclxuXHRcdG1ldGhvZHM6IHtcclxuXHRcdFx0Z29iYWNraG9tZSgpe1xyXG5cdFx0XHRcdHVuaS5yZUxhdW5jaCh7XHJcblx0XHRcdFx0XHR1cmw6XCIvcGFnZXMvaW5kZXgvaW5kZXhcIlxyXG5cdFx0XHRcdH0pXHJcblx0XHRcdH0sXHJcblx0XHRcdGNoYW5nZUJpZChlKXtcclxuXHRcdFx0XHQvLyDmuIXpmaTorqHml7blmahcclxuXHRcdFx0XHRpZiAodGhpcy50aW1lcikge1xyXG5cdFx0XHRcdFx0Y2xlYXJJbnRlcnZhbCh0aGlzLnRpbWVyKTtcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0dGhpcy4kc2V0KHRoaXMudmlkZW9EYXRhTGlzdFt0aGlzLl92aWRlb0RhdGFJbmRleF0sICdiaWQnLCAxKTtcclxuXHRcdFx0fSxcclxuXHRcdFx0Ly8g6aG16Z2i5Y246L295pe25riF6Zmk6K6h5pe25ZmoXHJcblx0XHRcdGJlZm9yZURlc3Ryb3koKSB7XHJcblx0XHRcdFx0aWYgKHRoaXMudGltZXIpIHtcclxuXHRcdFx0XHRcdGNsZWFySW50ZXJ2YWwodGhpcy50aW1lcik7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9LFxyXG5cdFx0XHRvcGVuUG9wdXBTaG93KCl7XHJcblx0XHRcdFx0dGhpcy5naXZlX3Jld2FyZF9saXN0ID0gdGhpcy5kZWZhdWx0X2F3YXJkX2xpc3Q7XHJcblx0XHRcdFx0dGhpcy5vbmx5X3Nob3cgPSAxO1xyXG5cdFx0XHRcdHRoaXMudGlzcFRleHRSZXdhcmQgPSBcIuingueci+WujOaVtOinhumikeiOt+W+l+S7peS4i+WlluWKsVwiO1xyXG5cdFx0XHRcdHRoaXMucG9wdXBTaG93ID0gdHJ1ZTtcclxuXHRcdFx0fSxcclxuXHRcdFx0Z2l2ZV9jb3Vwb25fY2xvc2U6ZnVuY3Rpb24oKXtcclxuXHRcdFx0XHR0aGlzLnBvcHVwU2hvdyA9IGZhbHNlO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRjb252ZXJ0U2Vjb25kc1RvSE1TKHNlY29uZHMpIHtcclxuXHRcdFx0XHR2YXIgbWludXRlcyA9IE1hdGguZmxvb3IoKHNlY29uZHMgJSAzNjAwKSAvIDYwKTtcclxuXHRcdFx0XHR2YXIgcmVtYWluaW5nU2Vjb25kcyA9IHNlY29uZHMgJSA2MDtcclxuXHRcdFx0XHR0aGlzLmRqc21pbiA9IChtaW51dGVzIDwgMTAgPyAnMCc6JycpICsgbWludXRlcztcclxuXHRcdFx0XHR0aGlzLmRqc3NlYyA9IChyZW1haW5pbmdTZWNvbmRzIDwgMTAgPyAnMCc6JycpICsgcmVtYWluaW5nU2Vjb25kcztcclxuXHRcdFx0XHR0aGlzLmNvdW50VGltZVNob3cgPSB0cnVlO1xyXG5cdFx0XHR9LCBcclxuXHRcdFx0cmVzZXQoKSB7XHJcblx0XHRcdFx0bGV0IHRoYXQgPSB0aGlzO1xyXG5cdFx0XHRcdGFwcC5wb3N0KCdBcGlTaG9ydHZpZGVvL3BsYXlFbmRBd2FyZCcsIHt2aWRlb19pZDogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5pZH0sXHJcblx0XHRcdFx0ZnVuY3Rpb24ocmVzKXtcclxuXHRcdFx0XHRcdHRoYXQuZGVmYXVsdF9hd2FyZF9saXN0ID0gcmVzLmRhdGE7XHJcblx0XHRcdFx0XHRpZihyZXMuZGF0YS5sZW5ndGggPiAwKXtcclxuXHRcdFx0XHRcdFx0dGhhdC50aXNwVGV4dFJld2FyZCA9ICfop4LnnIvlrozmlbTop4bpopHojrflvpfku6XkuIvlpZblirEnO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmNvdW50TW1haW5TdGF0dXMgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmN1cnJlbnRWYWx1ZSA9IDA7XHJcblx0XHRcdFx0XHRcdHRoYXQuY291bnRUZXh0U2hvdyA9IHRydWU7XHJcblx0XHRcdFx0XHRcdHRoYXQuY291bnRUaW1lU2hvdyA9IGZhbHNlO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmF3YXJkTXNnU2hvdyA9IGZhbHNlO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmF3YXJkTXNnVHh0U2hvdyA9IGZhbHNlO1xyXG5cdFx0XHRcdFx0XHR0aGF0Lmhhc01vcmVTdGF0dXMgPSBmYWxzZTtcclxuXHRcdFx0XHRcdFx0dGhhdC5oYXNNb3JlU3RhdHVzSDUgPSB0cnVlO1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0pXHJcblx0XHRcdH0sIFxyXG5cdFx0XHRpbml0KCkge1xyXG5cdFx0XHRcdHRoaXMuX3ZpZGVvSW5kZXggPSAwO1xyXG5cdFx0XHRcdHRoaXMuX3ZpZGVvQ29udGV4dExpc3QgPSBbXTtcclxuXHRcdFx0XHRmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMudmlkZW9MaXN0Lmxlbmd0aDsgaSsrKSB7XHJcblx0XHRcdFx0XHR0aGlzLl92aWRlb0NvbnRleHRMaXN0LnB1c2godW5pLmNyZWF0ZVZpZGVvQ29udGV4dCgndmlkZW8nICsgaSwgdGhpcykpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHR0aGlzLl92aWRlb0RhdGFJbmRleCA9IDA7XHJcblx0XHRcdH0sXHJcblx0XHRcdGdldGRhdGEoZSkge1xyXG5cdFx0XHRcdHZhciB0aGF0ID0gdGhpcztcclxuXHRcdFx0XHR0aGF0Lm5vbW9yZSA9IGZhbHNlO1xyXG5cdFx0XHRcdHRoYXQubG9hZGluZyA9IHRydWU7XHJcblx0XHRcdFx0YXBwLnBvc3QoJ0FwaVNob3J0dmlkZW8vZGV0YWlsJywge1xyXG5cdFx0XHRcdFx0aWQ6IHRoYXQub3B0LmlkLFxyXG5cdFx0XHRcdFx0Y2lkOiB0aGF0Lm9wdC5jaWRcclxuXHRcdFx0XHR9LCBmdW5jdGlvbihyZXMpIHtcclxuXHRcdFx0XHRcdHRoYXQubG9hZGluZyA9IGZhbHNlO1xyXG5cdFx0XHRcdFx0dGhhdC52aWRlb0RhdGFMaXN0ID0gcmVzLnZpZGVvTGlzdDtcclxuXHRcdFx0XHRcdGlmKHJlcy5zaG9ydHZpZGVvX3N0eWxlKXtcclxuXHRcdFx0XHRcdFx0dGhhdC5zaG9ydHZpZGVvU3R5bGUgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmdldGNvbW1lbnRsaXN0KCk7XHJcblx0XHRcdFx0XHRcdHRoYXQuZ2V0cHJvbGlzdCgpO1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0aWYocmVzLnZpZGVvX2dlc3R1cmU9PTEpe1xyXG5cdFx0XHRcdFx0XHR0aGF0LnZpZGVvR2VzdHVyZSA9IHRydWU7XHJcblx0XHRcdFx0XHR9ZWxzZXtcclxuXHRcdFx0XHRcdFx0dGhhdC52aWRlb0dlc3R1cmUgPSBmYWxzZTtcclxuXHRcdFx0XHRcdH1cclxuICAgICAgICAgIGlmKHJlcy5iaW5mbyl7XHJcbiAgICAgICAgICAgIHRoYXQuYmluZm89cmVzLmJpbmZvXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBpZihyZXMuYm90dG9tc2hhcmVfc3RhdHVzKXtcclxuICAgICAgICAgICAgdGhhdC5ib3R0b21zaGFyZV9zdGF0dXMgPSByZXMuYm90dG9tc2hhcmVfc3RhdHVzO1xyXG4gICAgICAgICAgICBpZih0aGF0Lm9wdCAmJiB0aGF0Lm9wdC5waWQgKXtcclxuICAgICAgICAgICAgICB0aGF0LmdldHNoYXJlKCk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIH1cclxuICAgICAgICAgIGlmKHJlcy5pc2xvb2tsb2cpe1xyXG4gICAgICAgICAgICB0aGF0LmlzbG9va2xvZyA9IHJlcy5pc2xvb2tsb2c7XHJcbiAgICAgICAgICAgIGludGVydmFsID0gc2V0SW50ZXJ2YWwoZnVuY3Rpb24gKCkge1xyXG4gICAgICAgICAgICAgIC8v5pu05paw6L+b5bqmXHJcbiAgICAgICAgICAgIFx0dGhhdC51cGppbmR1KCk7XHJcbiAgICAgICAgICAgIH0sIDcwMDApO1xyXG4gICAgICAgICAgfVxyXG5cdFx0XHRcdFx0dGhhdC5pc2xvYWQgPSB0cnVlO1xyXG5cdFx0XHRcdFx0Ly8gI2lmbmRlZiBBUFAtUExVU1xyXG5cdFx0XHRcdFx0dGhhdC5sb2FkZWQoe1xyXG5cdFx0XHRcdFx0XHR0aXRsZTogdGhhdC52aWRlb0RhdGFMaXN0W3RoYXQuX3ZpZGVvRGF0YUluZGV4XS5uYW1lLFxyXG5cdFx0XHRcdFx0XHRkZXNjOiB0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdLmRlc2NyaXB0aW9uLFxyXG5cdFx0XHRcdFx0XHRwaWM6IHRoYXQudmlkZW9EYXRhTGlzdFt0aGF0Ll92aWRlb0RhdGFJbmRleF0uY292ZXJpbWcsXHJcblx0XHRcdFx0XHRcdGxpbms6YC9hY3Rpdml0eS9zaG9ydHZpZGVvL2RldGFpbD9pZD0ke3RoYXQudmlkZW9EYXRhTGlzdFt0aGF0Ll92aWRlb0RhdGFJbmRleF0uaWR9YFxyXG5cdFx0XHRcdFx0fSk7XHJcblx0XHRcdFx0XHQvLyAjZW5kaWZcclxuXHRcdFx0XHRcdHNldFRpbWVvdXQoKCkgPT4ge1xyXG5cdFx0XHRcdFx0XHR0aGF0LnVwZGF0ZVZpZGVvKHRydWUpO1xyXG5cdFx0XHRcdFx0fSwgMjAwKVxyXG5cdFx0XHRcdH0pO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRvblN3aXBlckNoYW5nZShlKSB7XHJcblx0XHRcdFx0bGV0IGN1cnJlbnRJbmRleCA9IGUuZGV0YWlsLmN1cnJlbnQ7XHJcblx0XHRcdFx0aWYgKGN1cnJlbnRJbmRleCA9PT0gdGhpcy5fdmlkZW9JbmRleCkge1xyXG5cdFx0XHRcdFx0cmV0dXJuO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRsZXQgaXNOZXh0ID0gZmFsc2U7XHJcblx0XHRcdFx0aWYgKGN1cnJlbnRJbmRleCA9PT0gMCAmJiB0aGlzLl92aWRlb0luZGV4ID09PSB0aGlzLnZpZGVvTGlzdC5sZW5ndGggLSAxKSB7XHJcblx0XHRcdFx0XHRpc05leHQgPSB0cnVlO1xyXG5cdFx0XHRcdH0gZWxzZSBpZiAoY3VycmVudEluZGV4ID09PSB0aGlzLnZpZGVvTGlzdC5sZW5ndGggLSAxICYmIHRoaXMuX3ZpZGVvSW5kZXggPT09IDApIHtcclxuXHRcdFx0XHRcdGlzTmV4dCA9IGZhbHNlO1xyXG5cdFx0XHRcdH0gZWxzZSBpZiAoY3VycmVudEluZGV4ID4gdGhpcy5fdmlkZW9JbmRleCkge1xyXG5cdFx0XHRcdFx0aXNOZXh0ID0gdHJ1ZTtcclxuXHRcdFx0XHR9XHJcblxyXG4gICAgICAgIFxyXG4gICAgICAgIHZhciB0aGF0ID0gdGhpcztcclxuICAgICAgICBpZih0aGF0LmlzbG9va2xvZyl7XHJcbiAgICAgICAgICBjbGVhckludGVydmFsKGludGVydmFsKTtcclxuICAgICAgICAgIGludGVydmFsID0gc2V0SW50ZXJ2YWwoZnVuY3Rpb24gKCkge1xyXG4gICAgICAgICAgICAvL+abtOaWsOi/m+W6plxyXG4gICAgICAgICAgXHR0aGF0LnVwamluZHUoKTtcclxuICAgICAgICAgIH0sIDcwMDApO1xyXG4gICAgICAgIH1cclxuICAgICAgICB2YXIgb2xkaWQgICAgPSB0aGlzLnZpZGVvRGF0YUxpc3RbdGhpcy5fdmlkZW9EYXRhSW5kZXhdLmlkOy8v5LmL5YmN55qE6KeG6aKRaWRcclxuICAgICAgICB2YXIgb2xkamluZHUgPSB0aGlzLmppbmR1Oy8v5LmL5YmN6KeG6aKR6L+b5bqmXHJcbiAgICAgICAgdGhpcy5qaW5kdSAgID0gMDsvL+mHjee9rlxyXG4gICAgICAgIFxyXG5cdFx0XHRcdGlmIChpc05leHQpIHtcclxuXHRcdFx0XHRcdHRoaXMuX3ZpZGVvRGF0YUluZGV4Kys7XHJcblx0XHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRcdHRoaXMuX3ZpZGVvRGF0YUluZGV4LS07XHJcblx0XHRcdFx0fVxyXG4gICAgICBcclxuXHRcdFx0XHRpZiAodGhpcy5fdmlkZW9EYXRhSW5kZXggPCAwKSB7XHJcblx0XHRcdFx0XHR0aGlzLl92aWRlb0RhdGFJbmRleCA9IHRoaXMudmlkZW9EYXRhTGlzdC5sZW5ndGggLSAxO1xyXG5cdFx0XHRcdH0gZWxzZSBpZiAodGhpcy5fdmlkZW9EYXRhSW5kZXggPj0gdGhpcy52aWRlb0RhdGFMaXN0Lmxlbmd0aCkge1xyXG5cdFx0XHRcdFx0dGhpcy5fdmlkZW9EYXRhSW5kZXggPSAwO1xyXG5cdFx0XHRcdH1cclxuXHJcblx0XHRcdFx0dGhpcy5jaXJjdWxhciA9ICh0aGlzLl92aWRlb0RhdGFJbmRleCAhPSAwKTtcclxuXHJcblx0XHRcdFx0aWYgKHRoaXMuX3ZpZGVvSW5kZXggPj0gMCkge1xyXG5cdFx0XHRcdFx0dW5pLmNyZWF0ZVZpZGVvQ29udGV4dChgdmlkZW9gICsgdGhpcy5fdmlkZW9JbmRleCkucGF1c2UoKTtcclxuXHRcdFx0XHRcdHVuaS5jcmVhdGVWaWRlb0NvbnRleHQoYHZpZGVvYCArIHRoaXMuX3ZpZGVvSW5kZXgpLnNlZWsoMCk7XHJcblx0XHRcdFx0fVxyXG5cclxuXHRcdFx0XHR0aGlzLl92aWRlb0luZGV4ID0gY3VycmVudEluZGV4O1xyXG5cdFx0XHRcdHNldFRpbWVvdXQoKCkgPT4ge1xyXG5cdFx0XHRcdFx0dGhpcy51cGRhdGVWaWRlbyhpc05leHQpO1xyXG5cdFx0XHRcdH0sIDIwMCk7XHJcbiAgICAgICAgXHJcblx0XHRcdFx0dGhpcy5zaG93Y29tbWVudCA9IGZhbHNlO1xyXG5cdFx0XHRcdHRoaXMucHJvZGlhbG9nc2hvdyA9IHRydWU7XHJcblx0XHRcdFx0YXBwLnBvc3QoJ0FwaVNob3J0dmlkZW8vdXBkYXRldmlld251bScsIHtcclxuXHRcdFx0XHRcdGlkOiB0aGlzLnZpZGVvRGF0YUxpc3RbdGhpcy5fdmlkZW9EYXRhSW5kZXhdLmlkLFxyXG4gICAgICAgICAgb2xkaWQ6b2xkaWQsXHJcbiAgICAgICAgICBvbGRqaW5kdTpvbGRqaW5kdVxyXG5cdFx0XHRcdH0sIGZ1bmN0aW9uKCkge30pO1xyXG5cdFx0XHRcdC8vICNpZm5kZWYgQVBQLVBMVVNcclxuXHRcdFx0XHR0aGF0LmxvYWRlZCh7XHJcblx0XHRcdFx0XHR0aXRsZTogdGhhdC52aWRlb0RhdGFMaXN0W3RoYXQuX3ZpZGVvRGF0YUluZGV4XS5uYW1lLFxyXG5cdFx0XHRcdFx0ZGVzYzogdGhhdC52aWRlb0RhdGFMaXN0W3RoYXQuX3ZpZGVvRGF0YUluZGV4XS5kZXNjcmlwdGlvbixcclxuXHRcdFx0XHRcdHBpYzogdGhhdC52aWRlb0RhdGFMaXN0W3RoYXQuX3ZpZGVvRGF0YUluZGV4XS5jb3ZlcmltZyxcclxuXHRcdFx0XHRcdGxpbms6YC9hY3Rpdml0eS9zaG9ydHZpZGVvL2RldGFpbD9pZD0ke3RoYXQudmlkZW9EYXRhTGlzdFt0aGF0Ll92aWRlb0RhdGFJbmRleF0uaWR9YFxyXG5cdFx0XHRcdH0pO1xyXG5cdFx0XHRcdC8vICNlbmRpZlxyXG5cdFx0XHR9LFxyXG5cdFx0XHRnZXROZXh0SW5kZXgoaXNOZXh0KSB7XHJcblx0XHRcdFx0bGV0IGluZGV4ID0gdGhpcy5fdmlkZW9JbmRleCArIChpc05leHQgPyAxIDogLTEpO1xyXG5cdFx0XHRcdGlmIChpbmRleCA8IDApIHtcclxuXHRcdFx0XHRcdHJldHVybiB0aGlzLnZpZGVvTGlzdC5sZW5ndGggLSAxO1xyXG5cdFx0XHRcdH0gZWxzZSBpZiAoaW5kZXggPj0gdGhpcy52aWRlb0xpc3QubGVuZ3RoKSB7XHJcblx0XHRcdFx0XHRyZXR1cm4gMDtcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0cmV0dXJuIGluZGV4O1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRnZXROZXh0RGF0YUluZGV4KGlzTmV4dCkge1xyXG5cdFx0XHRcdGxldCBpbmRleCA9IHRoaXMuX3ZpZGVvRGF0YUluZGV4ICsgKGlzTmV4dCA/IDEgOiAtMSk7XHJcblx0XHRcdFx0aWYgKGluZGV4IDwgMCkge1xyXG5cdFx0XHRcdFx0cmV0dXJuIHRoaXMudmlkZW9EYXRhTGlzdC5sZW5ndGggLSAxO1xyXG5cdFx0XHRcdH0gZWxzZSBpZiAoaW5kZXggPj0gdGhpcy52aWRlb0RhdGFMaXN0Lmxlbmd0aCkge1xyXG5cdFx0XHRcdFx0cmV0dXJuIDA7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHRcdHJldHVybiBpbmRleDtcclxuXHRcdFx0fSxcclxuXHRcdFx0b25wbGF5OiBmdW5jdGlvbigpIHtcclxuXHRcdFx0XHR0aGlzLmlzcGxheSA9IHRydWU7XHJcblx0XHRcdFx0dGhpcy5pc3BsYXlzdCA9IHRydWU7XHJcblx0XHRcdFx0dGhpcy5yZXdhcmRHaXZlbiA9IGZhbHNlO1xyXG5cdFx0XHRcdHRoaXMud2F0Y2hlZFNlY29uZHMgPSAwO1xyXG5cdFx0XHRcdGNvbnN0IHZpZGVvSWQgPSB0aGlzLnZpZGVvRGF0YUxpc3RbdGhpcy5fdmlkZW9EYXRhSW5kZXhdLmlkO1xyXG5cdFx0XHRcdHRoaXMuZ2l2ZVJld2FyZFRpbWUodmlkZW9JZCk7XHJcblx0XHRcdH0sXHJcblx0XHRcdHBsYXlDbGljazogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dW5pLmNyZWF0ZVZpZGVvQ29udGV4dChgdmlkZW9gICsgdGhpcy5fdmlkZW9JbmRleCkucGxheSgpO1xyXG5cdFx0XHRcdHRoaXMuaXNwbGF5c3QgPSB0cnVlO1xyXG5cdFx0XHRcdFxyXG5cdFx0XHRcdGNvbnN0IHZpZGVvSWQgPSB0aGlzLnZpZGVvRGF0YUxpc3RbdGhpcy5fdmlkZW9EYXRhSW5kZXhdLmlkO1xyXG5cdFx0XHRcdHRoaXMuZ2l2ZVJld2FyZFRpbWUodmlkZW9JZCk7XHJcblx0XHRcdFx0XHJcblx0XHRcdH0sXHJcblx0XHRcdHBsYXlwYXVzZTogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0XHJcblx0XHRcdFx0aWYgKHRoaXMucGxheXN0KSB7XHJcblx0XHRcdFx0XHR1bmkuY3JlYXRlVmlkZW9Db250ZXh0KGB2aWRlb2AgKyB0aGlzLl92aWRlb0luZGV4KS5wYXVzZSgpO1xyXG5cdFx0XHRcdFx0aWYgKHRoaXMudGltZXIpIHtcclxuXHRcdFx0XHRcdFx0Y2xlYXJJbnRlcnZhbCh0aGlzLnRpbWVyKTtcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0dW5pLmNyZWF0ZVZpZGVvQ29udGV4dChgdmlkZW9gICsgdGhpcy5fdmlkZW9JbmRleCkucGxheSgpO1xyXG5cdFx0XHRcdFx0XHJcblx0XHRcdFx0XHRjb25zdCB2aWRlb0lkID0gdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5pZDtcclxuXHRcdFx0XHRcdHRoaXMuZ2l2ZVJld2FyZFRpbWUodmlkZW9JZCk7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHRcdHRoaXMucGxheXN0ID0gIXRoaXMucGxheXN0O1xyXG5cdFx0XHRcdFxyXG5cdFx0XHR9LFxyXG5cdFx0XHQvLyDlpZblirHorqHml7ZcclxuXHRcdFx0Z2l2ZVJld2FyZFRpbWUodmlkZW9JZCkge1xyXG5cdFx0XHRcdHRoaXMucmV3YXJkR2l2ZW4gPSBmYWxzZTtcclxuXHRcdFx0XHR0aGlzLndhdGNoZWRTZWNvbmRzID0gMDtcclxuXHRcdFx0XHRcclxuXHRcdFx0XHQvLyDmuIXpmaTml6fnmoTorqHml7blmahcclxuXHRcdFx0XHRpZiAodGhpcy50aW1lcikge1xyXG5cdFx0XHRcdFx0Y2xlYXJJbnRlcnZhbCh0aGlzLnRpbWVyKTtcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0Ly8g6K6+572u5paw55qE6K6h5pe25ZmoXHJcblx0XHRcdFx0dGhpcy50aW1lciA9IHNldEludGVydmFsKCgpID0+IHtcclxuXHRcdFx0XHRcdHRoaXMud2F0Y2hlZFNlY29uZHMrKztcclxuXHRcdFx0XHRcdFxyXG5cdFx0XHRcdFx0Ly8g5qOA5p+l5piv5ZCm6KeC55yL5ruhMTDnp5LkuJTmnKrnu5nkuojlpZblirFcclxuXHRcdFx0XHRcdHZhciBzaGFyZXBsYXlfdGltZSA9IHRoaXMudmlkZW9EYXRhTGlzdFt0aGlzLl92aWRlb0RhdGFJbmRleF0uc2hhcmVwbGF5X3RpbWUgfHwgMFxyXG5cdFx0XHRcdFx0aWYgKHRoaXMud2F0Y2hlZFNlY29uZHMgPj0gc2hhcmVwbGF5X3RpbWUgJiYgIXRoaXMucmV3YXJkR2l2ZW4pIHtcclxuXHRcdFx0XHRcdFx0dGhpcy5naXZlUmV3YXJkKHZpZGVvSWQpO1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0sIDEwMDApO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHQvLyDnu5nkuojlpZblirFcclxuXHRcdFx0Z2l2ZVJld2FyZCh2aWRlb0lkKSB7XHJcblx0XHRcdFx0XHJcblx0XHRcdFx0Ly8g5qOA5p+l5piv5ZCm5bey57uP57uZ6L+H6L+Z5Liq6KeG6aKR55qE5aWW5YqxXHJcblx0XHRcdFx0aWYgKHRoaXMud2F0Y2hlZFZpZGVvc1t2aWRlb0lkXSkge1xyXG5cdFx0XHRcdFx0cmV0dXJuO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRcclxuXHRcdFx0XHQvLyDmoIforrDkuLrlt7Lnu5nkuojlpZblirFcclxuXHRcdFx0XHR0aGlzLnJld2FyZEdpdmVuID0gdHJ1ZTtcclxuXHRcdFx0XHR0aGlzLndhdGNoZWRWaWRlb3NbdmlkZW9JZF0gPSB0cnVlO1xyXG5cdFx0XHRcdFxyXG5cdFx0XHRcdC8vIOa4hemZpOiuoeaXtuWZqFxyXG5cdFx0XHRcdGlmICh0aGlzLnRpbWVyKSB7XHJcblx0XHRcdFx0XHRjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRcclxuXHRcdFx0XHQvLyDosIPnlKhBUEnnu5nkuojlpZblirFcclxuXHRcdFx0XHR2YXIgdGhhdCA9IHRoaXNcclxuXHRcdFx0XHRhcHAucG9zdCgnQXBpU2hvcnR2aWRlby9nZXRBd2FyZCcsIHtcclxuXHRcdFx0XHRcdGlkOiB2aWRlb0lkLHBpZDogYXBwLmdsb2JhbERhdGEucGlkLFxyXG5cdFx0XHRcdH0sIGZ1bmN0aW9uKHJlcykge1xyXG5cdFx0XHRcdFx0aWYocmVzLnN0YXR1cyA9PSAxKXtcclxuXHRcdFx0XHRcdFx0Ly8gYXBwLnN1Y2Nlc3MoJ+WlluWKseWPkeaUvicpXHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fSk7XHJcblx0XHRcdH0sXHJcblx0XHRcdFxyXG5cdFx0XHR1cGRhdGVWaWRlbyhpc05leHQpIHtcclxuXHRcdFx0XHRpZih0aGlzLnZpZGVvRGF0YUxpc3QubGVuZ3RoID09IDEpe1xyXG5cdFx0XHRcdFx0dGhpcy52aWRlb0xpc3QubGVuZ3RoID0gMTtcclxuXHRcdFx0XHRcdHRoaXMuJHNldCh0aGlzLnZpZGVvTGlzdFswXSwgJ3NyYycsIHRoaXMudmlkZW9EYXRhTGlzdFswXS5zcmMpO1xyXG5cdFx0XHRcdH1lbHNle1xyXG5cdFx0XHRcdFx0dGhpcy4kc2V0KHRoaXMudmlkZW9MaXN0W3RoaXMuX3ZpZGVvSW5kZXhdLCAnc3JjJywgdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5zcmMpO1xyXG5cdFx0XHRcdFx0dGhpcy4kc2V0KHRoaXMudmlkZW9MaXN0W3RoaXMuZ2V0TmV4dEluZGV4KGlzTmV4dCldLCAnc3JjJywgdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuZ2V0TmV4dERhdGFJbmRleChpc05leHQpXS5zcmMpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHR0aGlzLmlzcGxheSA9IGZhbHNlO1xyXG5cdFx0XHRcdHRoaXMuaXNwbGF5c3QgPSB0cnVlO1xyXG5cdFx0XHRcdHNldFRpbWVvdXQoKCkgPT4ge1xyXG5cdFx0XHRcdFx0dW5pLmNyZWF0ZVZpZGVvQ29udGV4dChgdmlkZW9gICsgdGhpcy5fdmlkZW9JbmRleCkucGxheSgpO1xyXG5cdFx0XHRcdFx0dGhpcy5jb3VudGRvd25HZXRUeXBlID0gdHJ1ZTtcclxuXHRcdFx0XHR9LCAyMDApO1xyXG5cdFx0XHRcdHNldFRpbWVvdXQoKCkgPT4ge1xyXG5cdFx0XHRcdFx0aWYgKHRoaXMuaXNwbGF5ID09IGZhbHNlKSB0aGlzLmlzcGxheXN0ID0gZmFsc2U7XHJcblx0XHRcdFx0fSwgNDAwKVxyXG5cdFx0XHRcdGNvbnNvbGUubG9nKFwidjpcIiArIHRoaXMuX3ZpZGVvSW5kZXggKyBcIiBkOlwiICsgdGhpcy5fdmlkZW9EYXRhSW5kZXggKyBcIjsgbmV4dCB2OlwiICsgdGhpcy5nZXROZXh0SW5kZXgoXHJcblx0XHRcdFx0XHRpc05leHQpICsgXCIgbmV4dCBkOlwiICsgdGhpcy5nZXROZXh0RGF0YUluZGV4KGlzTmV4dCkpO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRwcm9kaWFsb2dDbG9zZTogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dGhpcy5wcm9kaWFsb2dzaG93ID0gZmFsc2VcclxuXHRcdFx0fSxcclxuXHRcdFx0ZG96YW46IGZ1bmN0aW9uKCkge1xyXG5cdFx0XHRcdHZhciB0aGF0ID0gdGhpc1xyXG5cdFx0XHRcdGFwcC5wb3N0KCdBcGlTaG9ydHZpZGVvL3phbicsIHtcclxuXHRcdFx0XHRcdGlkOiB0aGlzLnZpZGVvRGF0YUxpc3RbdGhpcy5fdmlkZW9EYXRhSW5kZXhdLmlkXHJcblx0XHRcdFx0fSwgZnVuY3Rpb24ocmVzKSB7XHJcblx0XHRcdFx0XHR0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdLmlzemFuID0gcmVzLmlzemFuO1xyXG5cdFx0XHRcdFx0dGhhdC52aWRlb0RhdGFMaXN0W3RoYXQuX3ZpZGVvRGF0YUluZGV4XS56YW5fbnVtID0gcmVzLnphbl9udW07XHJcblx0XHRcdFx0fSk7XHJcblx0XHRcdH0sXHJcblx0XHRcdC8vIOWFqOmDqOWVhuWTgeWIl+ihqOWFs+mXrVxyXG5cdFx0XHRwcm9ib3hDbGlja0Nsb3NlKCl7XHJcblx0XHRcdFx0dGhpcy5zaG93cHJvZHVjdCA9ICF0aGlzLnNob3dwcm9kdWN0O1xyXG5cdFx0XHRcdGlmICh0aGlzLnNob3dwcm9kdWN0KSB7XHJcblx0XHRcdFx0XHR0aGlzLmdldHByb2xpc3QoKTtcclxuXHRcdFx0XHR9XHJcblx0XHRcdH0sXHJcblx0XHRcdHByb2JveENsaWNrOiBmdW5jdGlvbigpIHtcclxuXHRcdFx0XHR2YXIgdGhhdCA9IHRoaXM7XHJcblx0XHRcdFx0Ly8g5Y2V5Liq5ZWG5ZOB5omT5byA5ZWG5ZOB6K+m5oOFIOWkmuS4quaJk+W8gOWVhuWTgeWIl+ihqFxyXG5cdFx0XHRcdGlmKHRoYXQucHJvbGlzdC5sZW5ndGggPT0gMSl7XHJcblx0XHRcdFx0XHR1bmkubmF2aWdhdGVUbyh7XHJcblx0XHRcdFx0XHRcdHVybDonL3BhZ2VzWi9zaG9wL3Byb2R1Y3Q/aWQ9JysgdGhhdC5wcm9saXN0WzBdLmlkXHJcblx0XHRcdFx0XHR9KVxyXG5cdFx0XHRcdH1lbHNle1xyXG5cdFx0XHRcdFx0dGhpcy5zaG93cHJvZHVjdCA9ICF0aGlzLnNob3dwcm9kdWN0O1xyXG5cdFx0XHRcdFx0aWYgKHRoaXMuc2hvd3Byb2R1Y3QpIHtcclxuXHRcdFx0XHRcdFx0dGhpcy5nZXRwcm9saXN0KCk7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9LFxyXG5cdFx0XHRwbGF5ZW5kOmZ1bmN0aW9uKGUpe1xyXG5cdFx0XHRcdC8vIOa4hemZpOiuoeaXtuWZqFxyXG5cdFx0XHRcdGlmICh0aGlzLnRpbWVyKSB7XHJcblx0XHRcdFx0XHRjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xyXG5cdFx0XHRcdH1cclxuICAgICAgICBjb25zb2xlLmxvZygncGxheWVuZCcpXHJcblx0XHRcdFx0bGV0IHRoYXQgPSB0aGlzO1xyXG5cdFx0XHRcdHRoYXQuY3VycmVudFZhbHVlID0gMTAwO1xyXG5cdFx0XHRcdGFwcC5wb3N0KCdBcGlTaG9ydHZpZGVvL3BsYXlFbmQnLCB7XHJcblx0XHRcdFx0XHRpZDogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5pZFxyXG5cdFx0XHRcdH0sIGZ1bmN0aW9uKHJlcykge1xyXG5cdFx0XHRcdFx0XHRpZighcmVzLmF3YXJkX2RhdGEubGVuZ3RoKSByZXR1cm47XHJcblx0XHRcdFx0XHRcdGlmKHJlcy5zdGF0dXMgPT0gMSl7XHJcblx0XHRcdFx0XHRcdFx0dGhhdC5jb3VudFRleHRTaG93ID0gZmFsc2U7XHJcblx0XHRcdFx0XHRcdFx0dGhhdC5vbmx5X3Nob3cgPSAwO1xyXG5cdFx0XHRcdFx0XHRcdHRoYXQuZ2l2ZV9yZXdhcmRfbGlzdCA9IHJlcy5hd2FyZF9kYXRhO1xyXG5cdFx0XHRcdFx0XHRcdHRoYXQucG9wdXBTaG93ID0gdHJ1ZTtcclxuXHRcdFx0XHRcdFx0XHR0aGF0LnRpc3BUZXh0UmV3YXJkID0gJ+iOt+W+l+S7peS4i+WlluWKsSc7XHJcblx0XHRcdFx0XHRcdFx0dGhhdC5jb3Vwb25fdG9wX3VybCA9IHRoYXQuY291cG9uX3RvcDtcclxuXHRcdFx0XHRcdFx0XHRpZihyZXMuYXdhcmRfbXNnKXtcclxuXHRcdFx0XHRcdFx0XHRcdHRoYXQuYXdhcmRNc2dTaG93ID0gdHJ1ZTtcclxuXHRcdFx0XHRcdFx0XHRcdHRoYXQuYXdhcmRNc2dUeHQgPSByZXMuYXdhcmRfbXNnO1xyXG5cdFx0XHRcdFx0XHRcdFx0c2V0VGltZW91dCgoKSA9PiB7XHJcblx0XHRcdFx0XHRcdFx0XHRcdHRoYXQuYXdhcmRNc2dUeHRTaG93ID0gdHJ1ZTtcclxuXHRcdFx0XHRcdFx0XHRcdH0sNDAwKVxyXG5cdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0XHRpZihyZXMuaGFzX21vcmUgPT0gMSl7XHJcblx0XHRcdFx0XHRcdFx0XHR0aGF0Lmhhc01vcmVTdGF0dXMgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHRcdFx0dGhhdC5oYXNNb3JlU3RhdHVzSDUgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHRcdFx0c2V0VGltZW91dCgoKSA9PiB7XHJcblx0XHRcdFx0XHRcdFx0XHRcdHRoYXQuYXdhcmRNc2dTaG93ID0gZmFsc2U7XHJcblx0XHRcdFx0XHRcdFx0XHRcdHRoYXQuYXdhcmRNc2dUeHQgPSAnJztcclxuXHRcdFx0XHRcdFx0XHRcdFx0dGhhdC5hd2FyZE1zZ1R4dFNob3cgPSBmYWxzZTtcclxuXHRcdFx0XHRcdFx0XHRcdFx0dGhhdC5jb3VudFRleHRTaG93ID0gdHJ1ZTtcclxuXHRcdFx0XHRcdFx0XHRcdH0sMjAwMClcclxuXHRcdFx0XHRcdFx0XHR9ZWxzZSB7XHJcblx0XHRcdFx0XHRcdFx0XHR0aGF0Lmhhc01vcmVTdGF0dXNINSA9IGZhbHNlO1xyXG5cdFx0XHRcdFx0XHRcdFx0dGhhdC5oYXNNb3JlU3RhdHVzID0gZmFsc2U7XHJcblx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdCBcclxuXHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0Y29uc29sZS5sb2cocmVzKVxyXG5cdFx0XHRcdH0pO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRnZXRwcm9saXN0OiBmdW5jdGlvbihsb2FkbW9yZSkge1xyXG5cdFx0XHRcdHZhciB0aGF0ID0gdGhpcztcclxuXHRcdFx0XHRpZiAoIWxvYWRtb3JlKSB7XHJcblx0XHRcdFx0XHR0aGlzLnBhZ2VudW0gPSAxO1xyXG5cdFx0XHRcdFx0dGhpcy5wcm9saXN0ID0gW107XHJcblx0XHRcdFx0fVxyXG5cdFx0XHRcdHRoYXQubm9kYXRhID0gZmFsc2U7XHJcblx0XHRcdFx0dGhhdC5ub21vcmUgPSBmYWxzZTtcclxuXHRcdFx0XHRhcHAucG9zdCgnQXBpU2hvcnR2aWRlby9nZXRwcm9saXN0Jywge1xyXG5cdFx0XHRcdFx0aWQ6IHRoaXMudmlkZW9EYXRhTGlzdFt0aGlzLl92aWRlb0RhdGFJbmRleF0uaWQsXHJcblx0XHRcdFx0XHRwYWdlbnVtOiB0aGlzLnBhZ2VudW1cclxuXHRcdFx0XHR9LCBmdW5jdGlvbihyZXMpIHtcclxuXHRcdFx0XHRcdHZhciBkYXRhID0gcmVzLmRhdGE7XHJcblx0XHRcdFx0XHRpZiAodGhhdC5wYWdlbnVtID09IDEpIHtcclxuXHRcdFx0XHRcdFx0dGhhdC5wcm9saXN0ID0gZGF0YTtcclxuXHRcdFx0XHRcdFx0aWYgKGRhdGEubGVuZ3RoID09IDApIHtcclxuXHRcdFx0XHRcdFx0XHR0aGF0Lm5vZGF0YSA9IHRydWU7XHJcblx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdGlmIChkYXRhLmxlbmd0aCA9PSAwKSB7XHJcblx0XHRcdFx0XHRcdFx0dGhhdC5ub21vcmUgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0XHRcdHZhciBwcm9saXN0ID0gdGhhdC5wcm9saXN0O1xyXG5cdFx0XHRcdFx0XHRcdHZhciBuZXdkYXRhID0gcHJvbGlzdC5jb25jYXQoZGF0YSk7XHJcblx0XHRcdFx0XHRcdFx0dGhhdC5wcm9saXN0ID0gbmV3ZGF0YTtcclxuXHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0pO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRnb3RvdXJsOiBmdW5jdGlvbihlKSB7XHJcblx0XHRcdFx0Z2V0QXBwKCkuZ290byhlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC51cmwsIGUuY3VycmVudFRhcmdldC5kYXRhc2V0Lm9wZW50eXBlKVxyXG5cdFx0XHR9LFxyXG5cdFx0XHRnZXRtb3JlcHJvbGlzdDogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dGhpcy5wYWdlbnVtID0gdGhpcy5wYWdlbnVtICsgMTtcclxuXHRcdFx0XHRpZiAoIXRoaXMubm9tb3JlICYmICF0aGlzLm5vZGF0YSkge1xyXG5cdFx0XHRcdFx0dGhpcy5nZXRwcm9saXN0KHRydWUpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0fSxcclxuXHRcdFx0Y29tbWVudENsaWNrOiBmdW5jdGlvbigpIHtcclxuXHRcdFx0XHR2YXIgdGhhdCA9IHRoaXM7XHJcblx0XHRcdFx0dGhpcy5zaG93Y29tbWVudCA9ICF0aGlzLnNob3djb21tZW50O1xyXG5cdFx0XHRcdGlmICh0aGlzLnNob3djb21tZW50KSB7XHJcblx0XHRcdFx0XHR0aGlzLmdldGNvbW1lbnRsaXN0KCk7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9LFxyXG5cdFx0XHRnZXRjb21tZW50bGlzdDogZnVuY3Rpb24obG9hZG1vcmUpIHtcclxuXHRcdFx0XHR2YXIgdGhhdCA9IHRoaXM7XHJcblx0XHRcdFx0aWYgKCFsb2FkbW9yZSkge1xyXG5cdFx0XHRcdFx0dGhpcy5wYWdlbnVtID0gMTtcclxuXHRcdFx0XHRcdHRoaXMuY29tbWVudGxpc3QgPSBbXTtcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0dGhhdC5ub2RhdGEgPSBmYWxzZTtcclxuXHRcdFx0XHR0aGF0Lm5vbW9yZSA9IGZhbHNlO1xyXG5cdFx0XHRcdGFwcC5wb3N0KCdBcGlTaG9ydHZpZGVvL2dldGNvbW1lbnRsaXN0Jywge1xyXG5cdFx0XHRcdFx0aWQ6IHRoaXMudmlkZW9EYXRhTGlzdFt0aGlzLl92aWRlb0RhdGFJbmRleF0uaWQsXHJcblx0XHRcdFx0XHRwYWdlbnVtOiB0aGlzLnBhZ2VudW1cclxuXHRcdFx0XHR9LCBmdW5jdGlvbihyZXMpIHtcclxuXHRcdFx0XHRcdHZhciBkYXRhID0gcmVzLmRhdGE7XHJcblx0XHRcdFx0XHRpZiAodGhhdC5wYWdlbnVtID09IDEpIHtcclxuXHRcdFx0XHRcdFx0dGhhdC5jb21tZW50bGlzdCA9IGRhdGE7XHJcblx0XHRcdFx0XHRcdGlmIChkYXRhLmxlbmd0aCA9PSAwKSB7XHJcblx0XHRcdFx0XHRcdFx0dGhhdC5ub2RhdGEgPSB0cnVlO1xyXG5cdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0XHRpZiAoZGF0YS5sZW5ndGggPT0gMCkge1xyXG5cdFx0XHRcdFx0XHRcdHRoYXQubm9tb3JlID0gdHJ1ZTtcclxuXHRcdFx0XHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRcdFx0XHR2YXIgY29tbWVudGxpc3QgPSB0aGF0LmNvbW1lbnRsaXN0O1xyXG5cdFx0XHRcdFx0XHRcdHZhciBuZXdkYXRhID0gY29tbWVudGxpc3QuY29uY2F0KGRhdGEpO1xyXG5cdFx0XHRcdFx0XHRcdHRoYXQuY29tbWVudGxpc3QgPSBuZXdkYXRhO1xyXG5cdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fSk7XHJcblx0XHRcdH0sXHJcblx0XHRcdGNvbW1lbnRTY3JvbGx0b3VwcGVyKCl7XHJcblx0XHRcdFx0dGhpcy5jb21tZW50U2Nyb2xsVG9wID0gMDtcclxuXHRcdFx0fSxcclxuXHRcdFx0Y29tbWVudFNjcm9sbChlKXtcclxuXHRcdFx0XHR0aGlzLmNvbW1lbnRTY3JvbGxUb3AgPSBlLmRldGFpbC5zY3JvbGxUb3A7XHJcblx0XHRcdH0sXHJcblx0XHRcdGdldG1vcmVjb21tZW50OiBmdW5jdGlvbigpIHtcclxuXHRcdFx0XHR0aGlzLnBhZ2VudW0gPSB0aGlzLnBhZ2VudW0gKyAxO1xyXG5cdFx0XHRcdGlmICghdGhpcy5ub21vcmUgJiYgIXRoaXMubm9kYXRhKSB7XHJcblx0XHRcdFx0XHR0aGlzLmdldGNvbW1lbnRsaXN0KHRydWUpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0fSxcclxuXHRcdFx0cmVwbHlDbGljazogZnVuY3Rpb24oZSkge1xyXG5cdFx0XHRcdHZhciBpZCA9IGUuY3VycmVudFRhcmdldC5kYXRhc2V0LmlkXHJcblx0XHRcdFx0dGhpcy5tZXNzYWdlID0gJyc7XHJcblx0XHRcdFx0dGhpcy5oZmlkID0gZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQuaWQ7XHJcblx0XHRcdFx0dGhpcy5tZXNzYWdlaG9sZGVyID0gJ+WbnuWkjSAnICsgZS5jdXJyZW50VGFyZ2V0LmRhdGFzZXQubmlja25hbWUgKyAn77yaJztcclxuXHRcdFx0fSxcclxuXHRcdFx0cmVwbHlzaGFkb3dDbGljazogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dGhpcy5oZmlkID0gMDtcclxuXHRcdFx0XHR0aGlzLm1lc3NhZ2UgPSAnJztcclxuXHRcdFx0XHR0aGlzLm1lc3NhZ2Vob2xkZXIgPSAn5Y+R6KGo6K+E6K66JztcclxuXHRcdFx0fSxcclxuXHRcdFx0c2VuZGNvbW1lbnQ6IGZ1bmN0aW9uKCkge1xyXG5cdFx0XHRcdHZhciB0aGF0ID0gdGhpcztcclxuXHRcdFx0XHR2YXIgbWVzc2FnZSA9IHRoaXMubWVzc2FnZTtcclxuXHRcdFx0XHR2YXIgaGZpZCA9IHRoaXMuaGZpZDtcclxuXHRcdFx0XHRhcHAuc2hvd0xvYWRpbmcoJ+aPkOS6pOS4rScpO1xyXG5cdFx0XHRcdGFwcC5wb3N0KCdBcGlTaG9ydHZpZGVvL3N1YnBpbmdsdW4nLCB7XHJcblx0XHRcdFx0XHRpZDogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5pZCxcclxuXHRcdFx0XHRcdGhmaWQ6IGhmaWQsXHJcblx0XHRcdFx0XHRjb250ZW50OiBtZXNzYWdlXHJcblx0XHRcdFx0fSwgZnVuY3Rpb24ocmVzKSB7XHJcblx0XHRcdFx0XHRhcHAuc2hvd0xvYWRpbmcoZmFsc2UpO1xyXG5cdFx0XHRcdFx0aWYgKHJlcy5zdGF0dXMgPT0gMCkge1xyXG5cdFx0XHRcdFx0XHRhcHAuZXJyb3IocmVzLm1zZyk7XHJcblx0XHRcdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdFx0XHRhcHAuZXJyb3IocmVzLm1zZyk7XHJcblx0XHRcdFx0XHRcdHRoYXQudmlkZW9EYXRhTGlzdFt0aGF0Ll92aWRlb0RhdGFJbmRleF0uY29tbWVudG51bSA9IHJlcy5jb21tZW50bnVtO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmdldGNvbW1lbnRsaXN0KCk7XHJcblx0XHRcdFx0XHRcdHRoYXQubWVzc2FnZSA9ICcnO1xyXG5cdFx0XHRcdFx0XHR0aGF0LmhmaWQgPSAwO1xyXG5cdFx0XHRcdFx0XHR0aGF0Lm1lc3NhZ2Vob2xkZXIgPSAn5Y+R6KGo6K+E6K66JztcclxuXHRcdFx0XHRcdFx0dGhhdC5mYWNlc2hvdyA9IGZhbHNlO1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0pO1xyXG5cclxuXHRcdFx0fSxcclxuXHRcdFx0cHphbjogZnVuY3Rpb24oZSkge1xyXG5cdFx0XHRcdHZhciB0aGF0ID0gdGhpcztcclxuXHRcdFx0XHR2YXIgaWQgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pZDtcclxuXHRcdFx0XHR2YXIgaW5kZXggPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5pbmRleDtcclxuXHRcdFx0XHR2YXIgY29tbWVudGxpc3QgPSB0aGF0LmNvbW1lbnRsaXN0O1xyXG5cdFx0XHRcdGFwcC5wb3N0KFwiQXBpU2hvcnR2aWRlby9wemFuXCIsIHtcclxuXHRcdFx0XHRcdGlkOiBpZFxyXG5cdFx0XHRcdH0sIGZ1bmN0aW9uKHJlcykge1xyXG5cdFx0XHRcdFx0aWYgKHJlcy50eXBlID09IDApIHtcclxuXHRcdFx0XHRcdFx0Ly/lj5bmtojngrnotZ5cclxuXHRcdFx0XHRcdFx0dmFyIGlzemFuID0gMDtcclxuXHRcdFx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0XHRcdHZhciBpc3phbiA9IDE7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHRjb21tZW50bGlzdFtpbmRleF0uaXN6YW4gPSBpc3phbjtcclxuXHRcdFx0XHRcdGNvbW1lbnRsaXN0W2luZGV4XS56YW4gPSByZXMuemFuY291bnQ7XHJcblx0XHRcdFx0XHR0aGF0LmNvbW1lbnRsaXN0ID0gY29tbWVudGxpc3Q7XHJcblx0XHRcdFx0fSk7XHJcblx0XHRcdH0sXHJcblx0XHRcdHNoYXJlQ2xpY2s6IGZ1bmN0aW9uKCkge1xyXG5cdFx0XHRcdHRoaXMuc2hhcmV0eXBldmlzaWJsZSA9ICF0aGlzLnNoYXJldHlwZXZpc2libGU7XHJcblx0XHRcdH0sXHJcblx0XHRcdGhhbmRsZUNsaWNrTWFzazogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dGhpcy5zaGFyZXR5cGV2aXNpYmxlID0gZmFsc2VcclxuXHRcdFx0fSxcclxuXHRcdFx0c2hvd1Bvc3RlcjogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dmFyIHRoYXQgPSB0aGlzO1xyXG5cdFx0XHRcdHRoYXQuc2hvd3Bvc3RlciA9IHRydWU7XHJcblx0XHRcdFx0dGhhdC5zaGFyZXR5cGV2aXNpYmxlID0gZmFsc2U7XHJcblx0XHRcdFx0YXBwLnNob3dMb2FkaW5nKCfnlJ/miJDmtbfmiqXkuK0nKTtcclxuXHRcdFx0XHRhcHAucG9zdCgnQXBpU2hvcnR2aWRlby9nZXRwb3N0ZXInLCB7XHJcblx0XHRcdFx0XHRpZDogdGhpcy52aWRlb0RhdGFMaXN0W3RoaXMuX3ZpZGVvRGF0YUluZGV4XS5pZFxyXG5cdFx0XHRcdH0sIGZ1bmN0aW9uKGRhdGEpIHtcclxuXHRcdFx0XHRcdGFwcC5zaG93TG9hZGluZyhmYWxzZSk7XHJcblx0XHRcdFx0XHRpZiAoZGF0YS5zdGF0dXMgPT0gMCkge1xyXG5cdFx0XHRcdFx0XHRhcHAuYWxlcnQoZGF0YS5tc2cpO1xyXG5cdFx0XHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRcdFx0dGhhdC5wb3N0ZXJwaWMgPSBkYXRhLnBvc3RlcjtcclxuXHRcdFx0XHRcdFx0dGhhdC52aWRlb0RhdGFMaXN0W3RoYXQuX3ZpZGVvRGF0YUluZGV4XS5zaGFyZV9udW0gPSB0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdLnNoYXJlX251bSsxO1xyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0pO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRwb3N0ZXJEaWFsb2dDbG9zZTogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dGhpcy5zaG93cG9zdGVyID0gZmFsc2U7XHJcblx0XHRcdH0sXHJcblx0XHRcdHRvZ2dsZUZhY2VCb3g6IGZ1bmN0aW9uKCkge1xyXG5cdFx0XHRcdHRoaXMuZmFjZXNob3cgPSAhdGhpcy5mYWNlc2hvd1xyXG5cdFx0XHR9LFxyXG5cdFx0XHRvbklucHV0Rm9jdXM6IGZ1bmN0aW9uKGUpIHtcclxuXHRcdFx0XHR0aGlzLmZhY2VzaG93ID0gZmFsc2VcclxuXHRcdFx0fSxcclxuXHRcdFx0bWVzc2FnZUNoYW5nZTogZnVuY3Rpb24oZSkge1xyXG5cdFx0XHRcdHRoaXMubWVzc2FnZSA9IGUuZGV0YWlsLnZhbHVlO1xyXG5cdFx0XHRcdHRoaXMudHJpbU1lc3NhZ2UgPSBlLmRldGFpbC52YWx1ZS50cmltKCk7XHJcblx0XHRcdH0sXHJcblx0XHRcdHRyYW5zZm9ybU1zZ0h0bWw6IGZ1bmN0aW9uKG1zZ3R5cGUsIGNvbnRlbnQpIHtcclxuXHRcdFx0XHRpZiAobXNndHlwZSA9PSAnbWluaXByb2dyYW1wYWdlJykge1xyXG5cdFx0XHRcdFx0dmFyIGNvbnRlbnRkYXRhID0gSlNPTi5wYXJzZShjb250ZW50KTtcclxuXHRcdFx0XHRcdGNvbnRlbnQgPSAnPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxNnB4O2ZvbnQtd2VpZ2h0OmJvbGQ7aGVpZ2h0OjI1cHg7bGluZS1oZWlnaHQ6MjVweFwiPicgK1xyXG5cdFx0XHRcdFx0XHRjb250ZW50ZGF0YS5UaXRsZSArICc8L2Rpdj48aW1nIHNyYz1cIicgKyBjb250ZW50ZGF0YS5UaHVtYlVybCArICdcIiB3aWR0aD1cIjIwMFwiLz4nO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRpZiAobXNndHlwZSA9PSAnaW1hZ2UnKSB7XHJcblx0XHRcdFx0XHRjb250ZW50ID0gJzxpbWcgc3JjPVwiJyArIGNvbnRlbnQgKyAnXCIgd2lkdGg9XCIyMDBcIi8+JztcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0cmV0dXJuIGNvbnRlbnQ7XHJcblx0XHRcdH0sXHJcblx0XHRcdHNlbGVjdGZhY2U6IGZ1bmN0aW9uKGZhY2UpIHtcclxuXHRcdFx0XHR0aGlzLm1lc3NhZ2UgPSBcIlwiICsgdGhpcy5tZXNzYWdlICsgZmFjZTtcclxuXHRcdFx0XHR0aGlzLnRyaW1NZXNzYWdlID0gdGhpcy5tZXNzYWdlLnRyaW0oKTtcclxuXHRcdFx0fSxcclxuXHRcdFx0Z29iYWNrOiBmdW5jdGlvbigpIHtcclxuICAgICAgICB2YXIgdGhhdCA9IHRoaXM7XHJcbiAgICAgICAgaWYodGhhdC5pc2xvb2tsb2cpe1xyXG4gICAgICAgICAgY2xlYXJJbnRlcnZhbChpbnRlcnZhbCk7XHJcbiAgICAgICAgICB0aGF0LnVwamluZHUoKTsvL+abtOaWsOi/m+W6plxyXG4gICAgICAgIH1cclxuXHRcdFx0XHRnZXRBcHAoKS5nb2JhY2soKTtcclxuXHRcdFx0fSxcclxuXHRcdFx0Z2V0c2hhcmVOdW0oKXtcclxuXHRcdFx0XHRsZXQgdGhhdCA9IHRoaXM7XHJcblx0XHRcdFx0YXBwLnBvc3QoJ0FwaVNob3J0dmlkZW8vYWRkc2hhcmVudW0nLHtpZDp0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdLmlkfSxmdW5jdGlvbihlKXtcclxuXHRcdFx0XHRcdGlmKGUuc3RhdHVzID09IDEpe1xyXG5cdFx0XHRcdFx0XHR0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdLnNoYXJlX251bSA9IHRoYXQudmlkZW9EYXRhTGlzdFt0aGF0Ll92aWRlb0RhdGFJbmRleF0uc2hhcmVfbnVtKzE7XHJcblx0XHRcdFx0XHR9XHJcblx0XHRcdFx0fSlcclxuXHRcdFx0fSxcclxuXHRcdFx0c2hhcmVtcDogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0YXBwLmVycm9yKCfngrnlh7vlj7PkuIrop5Llj5HpgIHnu5nlpb3lj4vmiJbliIbkuqvliLDmnIvlj4vlnIgnKTtcclxuXHRcdFx0XHR0aGlzLnNoYXJldHlwZXZpc2libGUgPSBmYWxzZVxyXG5cdFx0XHR9LFxyXG5cdFx0XHRzaGFyZWFwcDogZnVuY3Rpb24oKSB7XHJcblx0XHRcdFx0dmFyIHRoYXQgPSB0aGlzO1xyXG5cdFx0XHRcdHZhciB2aWRlb2luZm8gPSB0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdXHJcblx0XHRcdFx0dW5pLnNob3dBY3Rpb25TaGVldCh7XHJcblx0XHRcdFx0XHRpdGVtTGlzdDogWyflj5HpgIHnu5nlvq7kv6Hlpb3lj4snLCAn5YiG5Lqr5Yiw5b6u5L+h5pyL5Y+L5ZyIJ10sXHJcblx0XHRcdFx0XHRzdWNjZXNzOiBmdW5jdGlvbihyZXMpIHtcclxuXHRcdFx0XHRcdFx0dGhpcy5nZXRzaGFyZU51bSgpO1xyXG5cdFx0XHRcdFx0XHRpZiAocmVzLnRhcEluZGV4ID49IDApIHtcclxuXHRcdFx0XHRcdFx0XHR2YXIgc2NlbmUgPSAnV1hTY2VuZVNlc3Npb24nO1xyXG5cdFx0XHRcdFx0XHRcdGlmIChyZXMudGFwSW5kZXggPT0gMSkge1xyXG5cdFx0XHRcdFx0XHRcdFx0c2NlbmUgPSAnV1hTZW5jZVRpbWVsaW5lJztcclxuXHRcdFx0XHRcdFx0XHR9XHJcblx0XHRcdFx0XHRcdFx0dmFyIHNoYXJlZGF0YSA9IHt9O1xyXG5cdFx0XHRcdFx0XHRcdHNoYXJlZGF0YS5wcm92aWRlciA9ICd3ZWl4aW4nO1xyXG5cdFx0XHRcdFx0XHRcdHNoYXJlZGF0YS50eXBlID0gMDtcclxuXHRcdFx0XHRcdFx0XHRzaGFyZWRhdGEuc2NlbmUgPSBzY2VuZTtcclxuXHRcdFx0XHRcdFx0XHRzaGFyZWRhdGEudGl0bGUgPSB2aWRlb2luZm8ubmFtZTtcclxuXHRcdFx0XHRcdFx0XHRzaGFyZWRhdGEuc3VtbWFyeSA9IHZpZGVvaW5mby5kZXNjcmlwdGlvbjtcclxuXHRcdFx0XHRcdFx0XHRzaGFyZWRhdGEuaHJlZiA9IGFwcC5nbG9iYWxEYXRhLnByZV91cmwgKyAnL2g1LycgKyBhcHAuZ2xvYmFsRGF0YS5haWQgK1xyXG5cdFx0XHRcdFx0XHRcdFx0Jy5odG1sIy9hY3Rpdml0eS9zaG9ydHZpZGVvL2RldGFpbD9zY2VuZT1pZF8nICsgdmlkZW9pbmZvLmlkICsgJy1waWRfJyArXHJcblx0XHRcdFx0XHRcdFx0XHRhcHAuZ2xvYmFsRGF0YS5taWQ7XHJcblx0XHRcdFx0XHRcdFx0c2hhcmVkYXRhLmltYWdlVXJsID0gdmlkZW9pbmZvLmNvdmVyaW1nO1xyXG5cdFx0XHRcdFx0XHRcdHZhciBzaGFyZWxpc3QgPSBhcHAuZ2xvYmFsRGF0YS5pbml0ZGF0YS5zaGFyZWxpc3Q7XHJcblx0XHRcdFx0XHRcdFx0aWYgKHNoYXJlbGlzdCkge1xyXG5cdFx0XHRcdFx0XHRcdFx0Zm9yICh2YXIgaSA9IDA7IGkgPCBzaGFyZWxpc3QubGVuZ3RoOyBpKyspIHtcclxuXHRcdFx0XHRcdFx0XHRcdFx0aWYgKHNoYXJlbGlzdFtpXVsnaW5kZXh1cmwnXSA9PSAnL2FjdGl2aXR5L3Nob3J0dmlkZW8vZGV0YWlsJykge1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdHNoYXJlZGF0YS50aXRsZSA9IHNoYXJlbGlzdFtpXS50aXRsZTtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRzaGFyZWRhdGEuc3VtbWFyeSA9IHNoYXJlbGlzdFtpXS5kZXNjO1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdHNoYXJlZGF0YS5pbWFnZVVybCA9IHNoYXJlbGlzdFtpXS5waWM7XHJcblx0XHRcdFx0XHRcdFx0XHRcdFx0aWYgKHNoYXJlbGlzdFtpXS51cmwpIHtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdHZhciBzaGFyZWxpbmsgPSBzaGFyZWxpc3RbaV0udXJsO1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0aWYgKHNoYXJlbGluay5pbmRleE9mKCcvJykgPT09IDApIHtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0c2hhcmVsaW5rID0gYXBwLmdsb2JhbERhdGEucHJlX3VybCArICcvaDUvJyArIGFwcFxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdC5nbG9iYWxEYXRhLmFpZCArICcuaHRtbCMnICsgc2hhcmVsaW5rO1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0aWYgKGFwcC5nbG9iYWxEYXRhLm1pZCA+IDApIHtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdFx0c2hhcmVsaW5rICs9IChzaGFyZWxpbmsuaW5kZXhPZignPycpID09PSAtMSA/ICc/JyA6ICcmJykgK1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0XHRcdCdwaWQ9JyArIGFwcC5nbG9iYWxEYXRhLm1pZDtcclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0XHRcdFx0XHRcdHNoYXJlZGF0YS5ocmVmID0gc2hhcmVsaW5rO1xyXG5cdFx0XHRcdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0XHRcdH1cclxuXHRcdFx0XHRcdFx0XHR1bmkuc2hhcmUoc2hhcmVkYXRhKTtcclxuXHRcdFx0XHRcdFx0fVxyXG5cdFx0XHRcdFx0fVxyXG5cdFx0XHRcdH0pO1xyXG5cdFx0XHR9LFxyXG5cdFx0XHQvLyDlgJLorqHml7bnu4Tku7blnIbnjq/ov5vluqZcclxuXHRcdFx0YXN5bmMgdXBkYXRlVmFsdWVXKHRpbWVzdGFtcCl7XHJcblx0XHRcdFx0aWYgKHRpbWVzdGFtcCA+PSA5OSAmJiB0aGlzLmhhc01vcmVTdGF0dXNINSkge1xyXG5cdFx0XHRcdFx0Ly8gI2lmZGVmIEg1XHJcblx0XHRcdFx0XHRcdHRoaXMucGxheWVuZCgpO1xyXG5cdFx0XHRcdFx0Ly8gI2VuZGlmXHJcblx0XHRcdFx0XHRyZXR1cm47XHJcblx0XHRcdFx0fTtcclxuXHRcdFx0XHR0aGlzLmN1cnJlbnRWYWx1ZSA9IHRpbWVzdGFtcDtcclxuXHRcdFx0fSxcclxuICAgICAgdGltZXVwZGF0ZTpmdW5jdGlvbihlKXtcclxuICAgICAgXHQvL+i3s+i9rOWIsOaMh+WumuaSreaUvuS9jee9riBpbml0aWFsLXRpbWUg5pe26Ze05Li656eSXHJcbiAgICAgIFx0bGV0IHRoYXQgPSB0aGlzO1xyXG4gICAgICBcdC8v5pKt5pS+55qE5oC75pe26ZW/XHJcbiAgICAgIFx0dmFyIGR1cmF0aW9uID0gZS5kZXRhaWwuZHVyYXRpb247XHJcbiAgICAgICAgaWYoaXNOYU4oZHVyYXRpb24pKXtcclxuICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuXHRcdFx0XHQvLyB0aGF0LnZpZGVvRGF0YUxpc3RbdGhhdC5fdmlkZW9EYXRhSW5kZXhdLmF3YXJkX3Nob3cgJiYgXHJcblx0XHRcdFx0Ly8g6KeG6aKR5pKt5pS+IOWAkuiuoeaXtumHjee9rlxyXG5cdFx0XHRcdGlmKHRoYXQuY291bnRkb3duR2V0VHlwZSl7XHJcblx0XHRcdFx0XHR0aGF0LnJlc2V0KCk7XHJcblx0XHRcdFx0XHR0aGF0LmNvdW50ZG93bkdldFR5cGUgPSBmYWxzZTtcclxuXHRcdFx0XHR9XHJcblx0XHRcdFx0aWYodGhhdC5jdXJyZW50VmFsdWUgPCAxMDAgfHwgdGhhdC5oYXNNb3JlU3RhdHVzKXtcclxuXHRcdFx0XHRcdHRoYXQudXBkYXRlVmFsdWVXKChlLmRldGFpbC5jdXJyZW50VGltZSAvIGUuZGV0YWlsLmR1cmF0aW9uKSoxMDApO1xyXG5cdFx0XHRcdFx0dGhhdC5jb252ZXJ0U2Vjb25kc1RvSE1TKE1hdGgucm91bmQoZS5kZXRhaWwuZHVyYXRpb24gLSBlLmRldGFpbC5jdXJyZW50VGltZSkpO1xyXG5cdFx0XHRcdH1cclxuICAgICAgXHQvL+WunuaXtuaSreaUvui/m+W6piDnp5LmlbBcclxuICAgICAgXHR2YXIgY3VycmVudFRpbWUgPSBlLmRldGFpbC5jdXJyZW50VGltZTtcclxuICAgICAgXHQvL+W9k+WJjeinhumikei/m+W6plxyXG4gICAgICBcdHRoYXQuY3VycmVudFRpbWUgID0gY3VycmVudFRpbWU7IC8v5a6e5pe25pKt5pS+6L+b5bqmXHJcbiAgICAgIFx0dmFyIG1pbiA9IE1hdGguZmxvb3IoY3VycmVudFRpbWUvNjApXHJcbiAgICAgIFx0dmFyIHNlY29uZCA9IGN1cnJlbnRUaW1lJTYwXHJcbiAgICAgIFx0dGhhdC5ub3d0aW1lID0gKG1pbj49MTA/bWluOicwJyttaW4pKyc6Jysoc2Vjb25kPj0xMD9zZWNvbmQ6JzAnK3NlY29uZClcclxuICAgICAgXHQgIC8v6K6h566X6L+b5bqmXHJcbiAgICAgIFx0aWYodGhhdC5wbGF5SmQgPCAxMDApe1xyXG4gICAgICBcdFx0dGhhdC5wbGF5SmQgPSAodGhhdC5jdXJyZW50VGltZS8oZHVyYXRpb24tMSkpLnRvRml4ZWQoMikqMTAwO1xyXG4gICAgICBcdFx0aWYodGhhdC5wbGF5SmQ+MTAwKSB0aGF0LnBsYXlKZD0xMDBcclxuICAgICAgXHR9XHJcbiAgICAgICAgdmFyIGppbmR1ICAgID0gdGhhdC5wbGF5SmQudG9GaXhlZCgxKTtcclxuICAgICAgICB2YXIgb2xkamluZHUgPSB0aGF0LmppbmR1O1xyXG4gICAgICAgIHRoYXQuamluZHUgICA9IGppbmR1O1xyXG4gICAgICAgIGlmKHRoYXQuaXNsb29rbG9nICYmIGppbmR1ID09IDEwMCAmJiBqaW5kdSA+b2xkamluZHUpe1xyXG4gICAgICAgICAgLy/mm7TmlrDov5vluqZcclxuICAgICAgICAgIHRoYXQudXBqaW5kdSgpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSxcclxuICAgICAgdXBqaW5kdTpmdW5jdGlvbigpe1xyXG4gICAgICAgIHZhciB0aGF0ID0gdGhpcztcclxuICAgICAgICBpZighdGhhdC5pc2xvb2tsb2cpe1xyXG4gICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHZhciBpZCAgICA9IHRoYXQudmlkZW9EYXRhTGlzdFt0aGF0Ll92aWRlb0RhdGFJbmRleF0uaWQ7Ly/kuYvliY3nmoTop4bpopFpZFxyXG4gICAgICAgIHZhciBqaW5kdSA9IHRoYXQuamluZHU7Ly/kuYvliY3op4bpopHov5vluqZcclxuICAgICAgICBhcHAucG9zdCgnQXBpU2hvcnR2aWRlby9hZGRsb29rJywge2lkOmlkLGppbmR1OmppbmR1fSwgZnVuY3Rpb24ocmVzKSB7fSk7XHJcbiAgICAgIH0sXHJcbiAgICAgIGdldHNoYXJlOmZ1bmN0aW9uKCl7XHJcbiAgICAgIFx0dmFyIHRoYXQgPSB0aGlzO1xyXG4gICAgICBcdGFwcC5wb3N0KCdBcGlTaG9ydHZpZGVvL2dldHNoYXJlaW5mb3InLCB7XHJcbiAgICAgICAgICBpZDogdGhhdC5vcHQuaWQsXHJcbiAgICAgIFx0XHRwaWQ6IHRoYXQub3B0LnBpZCxcclxuICAgICAgXHR9LCBmdW5jdGlvbihyZXMpIHtcclxuICAgICAgICAgICAgaWYocmVzLnN0YXR1cyA9PSAxKXtcclxuICAgICAgICAgICAgICB0aGF0LmJvdHRvbXNoYXJlX3N0YXR1cyA9IDI7XHJcbiAgICAgICAgICAgICAgdGhhdC5zaGFyZWluZm9yID0gcmVzLmRhdGEuc2hhcmVpbmZvclxyXG4gICAgICAgICAgICB9XHJcbiAgICAgIFx0fSk7XHJcbiAgICAgIH0sXHJcbiAgICAgIG9wZW5Mb2NhdGlvbjpmdW5jdGlvbihlKXtcclxuICAgICAgXHQvL2NvbnNvbGUubG9nKGUpXHJcbiAgICAgIFx0dmFyIGxhdGl0dWRlID0gcGFyc2VGbG9hdChlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5sYXRpdHVkZSlcclxuICAgICAgXHR2YXIgbG9uZ2l0dWRlID0gcGFyc2VGbG9hdChlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5sb25naXR1ZGUpXHJcbiAgICAgIFx0dmFyIGFkZHJlc3MgPSBlLmN1cnJlbnRUYXJnZXQuZGF0YXNldC5hZGRyZXNzXHJcbiAgICAgIFx0dW5pLm9wZW5Mb2NhdGlvbih7XHJcbiAgICAgIFx0IGxhdGl0dWRlOmxhdGl0dWRlLFxyXG4gICAgICBcdCBsb25naXR1ZGU6bG9uZ2l0dWRlLFxyXG4gICAgICBcdCBuYW1lOmFkZHJlc3MsXHJcbiAgICAgIFx0IHNjYWxlOiAxM1xyXG4gICAgICAgfSlcdFx0XHJcbiAgICAgIH0sXHJcbiAgICAgIG9ucHJvZ3Jlc3M6ZnVuY3Rpb24oZSl7XHJcbiAgICAgICAgdmFyIHRoYXQgPSB0aGlzO1xyXG4gICAgICAgIGlmKGUgJiYgZS5kZXRhaWwgJiYgZS5kZXRhaWwuYnVmZmVyZWQpe1xyXG4gICAgICAgICAgdmFyIGppbmR1ICAgID0gZS5kZXRhaWwuYnVmZmVyZWQ7XHJcbiAgICAgICAgICB2YXIgb2xkamluZHUgPSB0aGF0LmppbmR1O1xyXG4gICAgICAgICAgaWYoaXNOYU4oamluZHUpKXtcclxuICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICB0aGF0LmppbmR1ID0gamluZHU7XHJcbiAgICAgICAgICBpZih0aGF0LmlzbG9va2xvZyAmJiBqaW5kdSA9PSAxMDAgJiYgamluZHUgPm9sZGppbmR1KXtcclxuICAgICAgICAgICAgLy/mm7TmlrDov5vluqZcclxuICAgICAgICAgICAgdGhhdC51cGppbmR1KCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblx0XHR9XHJcblx0fVxyXG48L3NjcmlwdD5cclxuXHJcbjxzdHlsZT5cclxuXHQuZ2l2ZS1jb3Vwb24gLmNvdXBvbi1jb3Vwb257ZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IHJvdzt9XHJcblx0LmdpdmUtY291cG9uIC5jb3Vwb24tY291cG9uIC5wdF9yaWdodHtwYWRkaW5nOiAyMHJweDt9XHJcblx0LmdpdmUtY291cG9uIC5jb3Vwb24tY291cG9uIC5wdF9yaWdodCAuZjEgLnQye2hlaWdodDogdW5zZXQ7bGluZS1oZWlnaHQ6IHVuc2V0O31cclxuXHQuZ2l2ZS1jb3Vwb24gLmNvdXBvbi1jb3Vwb24gLnB0X3JpZ2h0IC5mMSAudDR7IG1heC13aWR0aDogMzEwcnB4OyBvdmVyZmxvdzogaGlkZGVuOyAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7IHdoaXRlLXNwYWNlOiBub3dyYXA7fVxyXG5cdC8qIOmhtemdouW6lemDqOWKn+iDveaMiemSriAqL1xyXG5cdC5wYWdlLWJ1dC12aWV3e3dpZHRoOiAxMDAlO2hlaWdodDogMTQ1cnB4O3Bvc2l0aW9uOiBmaXhlZDtib3R0b206IDA7YWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7anVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO2ZsZXgtZGlyZWN0aW9uOiByb3c7cGFkZGluZzogMTBycHggMTBycHggMHJweCAxMHJweDt6LWluZGV4OiA1O31cclxuXHQucGFnZS1idXQtdmlldyAuYnV0LW9wdGlvbnMtdG9we3dpZHRoOiAyMjVycHg7aGVpZ2h0OiA4MHJweDtmbGV4LWRpcmVjdGlvbjogcm93O2FsaWduLWl0ZW1zOiBjZW50ZXI7anVzdGlmeS1jb250ZW50OiBjZW50ZXI7fVxyXG5cdC5wYWdlLWJ1dC12aWV3IC5idXQtb3B0aW9ucy10b3AgLmJ1dC10b3B7YWxpZ24taXRlbXM6IGNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtmb250LXNpemU6IDIwcnB4O2NvbG9yOiAjZGNkYWQyO3BhZGRpbmc6IDBycHggMjhycHg7fVxyXG5cdC5wYWdlLWJ1dC12aWV3IC5idXQtb3B0aW9ucy10b3AgLmJ1dC10b3AgaW1hZ2V7d2lkdGg6IDQwcnB4O2hlaWdodDogNDBycHg7bWFyZ2luLWJvdHRvbTogNXJweDt9XHJcblx0XHJcblx0LnBhZ2UtYnV0LXZpZXcgLmJ1dC1vcHRpb25zLXZpZXd7d2lkdGg6IDI0MHJweDtoZWlnaHQ6IDgwcnB4O2JvcmRlci1yYWRpdXM6IDEwcnB4O2JveC1zaXppbmc6IGJvcmRlci1ib3g7Zm9udC1zaXplOiAyOHJweDtjb2xvcjogI2ZmZjtcclxuXHRmbGV4LWRpcmVjdGlvbjogcm93O2FsaWduLWl0ZW1zOiBjZW50ZXI7anVzdGlmeS1jb250ZW50OiBjZW50ZXI7fVxyXG5cdC5wYWdlLWJ1dC12aWV3IC5idXQtb3B0aW9ucy12aWV3IGltYWdle3dpZHRoOiAzNXJweDtoZWlnaHQ6IDM1cnB4O21hcmdpbi1yaWdodDogN3JweDt9XHJcblx0LnBhZ2UtYnV0LXZpZXcgLmludml0YXRpb24tY2xhc3N7YmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCNmZWIxMjMsI2Y5YjMyMSk7fVxyXG5cdC5wYWdlLWJ1dC12aWV3IC5mbGFzaC1zYWxlLWNsYXNze2JhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byByaWdodCwjZjY1NjhlLCNmZDJkNTYpO31cclxuXHQvKiDor4Torrog6L2u5pKtICovXHJcblx0LmNvbW1lbnQtcm90YXRpb24tdmlldyB7cG9zaXRpb246IGFic29sdXRlO3otaW5kZXg6IDQ7Ym90dG9tOiAxNjBycHg7bGVmdDogMThycHg7d2lkdGg6IDM4MHJweDtoZWlnaHQ6IDEyMHJweCAhaW1wb3J0YW50O31cclxuXHQuY29tbWVudC1yb3RhdGlvbi12aWV3IC5jb21tZW50LXN3aXBlci1pdGVte31cclxuXHQuY29tbWVudC1yb3RhdGlvbi12aWV3IC5jb21tZW50LW9wdGlvbnN7d2lkdGg6IDEwMCU7YmFja2dyb3VuZDogcmdiYSgwLCAwLCAwLCAwLjMpO2JvcmRlci1yYWRpdXM6IDMwcnB4O2FsaWduLWl0ZW1zOiBjZW50ZXI7cGFkZGluZzogNXJweDt9XHJcblx0LmNvbW1lbnQtcm90YXRpb24tdmlldyAuY29tbWVudC1vcHRpb25zIC5uaWNrLXRleHR7Y29sb3I6ICNkOWJkNTE7Zm9udC1zaXplOiAyNHJweDtwYWRkaW5nLWxlZnQ6IDlycHg7fVxyXG5cdC5jb21tZW50LXJvdGF0aW9uLXZpZXcgLmNvbW1lbnQtb3B0aW9ucyAuY29tbWVudC10ZXh0e2ZsZXgtZGlyZWN0aW9uOiByb3c7d2hpdGUtc3BhY2U6IG5vd3JhcDtvdmVyZmxvdzogaGlkZGVuO3RleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO31cclxuXHQuY29tbWVudC1vcHRpb25zIC5jb21tZW50LXRleHQgLnBsY29udGVudC1pbWFnZXt3aWR0aDogMjBycHg7aGVpZ2h0OiAyMHJweDt9XHJcblx0LmNvbW1lbnQtb3B0aW9ucyAuY29tbWVudC10ZXh0IC5jb21tZW50LXRleHQtdmlld3tjb2xvcjogI2YxZjFmMTtmb250LXNpemU6IDI0cnB4O3dpZHRoOiAyMzZycHg7d2hpdGUtc3BhY2U6IG5vd3JhcDtvdmVyZmxvdzogaGlkZGVuO3RleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO2Rpc3BsYXk6IGJsb2NrO31cclxuXHRcclxuXHQvKiDkv6Hmga8gKi9cclxuXHQuY291bnQtbWFpbi1pbmZve3Bvc2l0aW9uOiBmaXhlZDtsZWZ0OiAxOHJweDt0b3A6MThycHg7ei1pbmRleDogOTk5OTt3aWR0aDogMjMwcnB4O2hlaWdodDogODBycHg7Ym9yZGVyLXJhZGl1czo0MHJweDtib3gtc2l6aW5nOiBib3JkZXItYm94O2JhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC41KTt9XHJcblx0LmNvdW50LW1haW4taW5mbyAuaGVhZC1wb3J0cmFpdHtoZWlnaHQ6IDcycnB4O3dpZHRoOiA3MnJweDtib3JkZXItcmFkaXVzOiA1MCU7b3ZlcmZsb3c6IGhpZGRlbjttYXJnaW4tbGVmdDogNXJweDt9XHJcblx0LmNvdW50LW1haW4taW5mbyAuaGVhZC1wb3J0cmFpdCBpbWFnZXt3aWR0aDogMTAwJTtoZWlnaHQ6IDEwMCU7fVxyXG5cdC5jb3VudC1tYWluLWluZm8gLmluZm8tdmlld3twYWRkaW5nLWxlZnQ6IDhycHg7d2lkdGg6IDEzMnJweDt9XHJcblx0LmNvdW50LW1haW4taW5mbyAuaW5mby12aWV3IC5pbmZvLXZpZXctdGl0bGV7Zm9udC1zaXplOiAyMnJweDtjb2xvcjogI2VlZWVlZTt3aGl0ZS1zcGFjZTogbm93cmFwO292ZXJmbG93OiBoaWRkZW47dGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7d2lkdGg6IDEzMnJweDtkaXNwbGF5OiBibG9jazt9XHJcblx0LmNvdW50LW1haW4taW5mbyAuaW5mby12aWV3IC5pbmZvLXZpZXctemFue2ZvbnQtc2l6ZTogMThycHg7Y29sb3I6ICNjMWMxYzE7d2hpdGUtc3BhY2U6IG5vd3JhcDtvdmVyZmxvdzogaGlkZGVuO3RleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO3dpZHRoOiAxMjBycHg7ZGlzcGxheTogYmxvY2s7bWFyZ2luLXRvcDogNXJweDt9XHJcblx0Lyog5YCS6K6h5pe2ICovXHJcblx0LmNvdW50LW1haW57XHJcblx0XHRwb3NpdGlvbjogZml4ZWQ7XHJcblx0XHRsZWZ0OiAxOHJweDtcclxuXHRcdHRvcDoyNjBycHg7XHJcblx0XHR6LWluZGV4OiA5OTk5O1xyXG5cdFx0d2lkdGg6IDEwMHJweDtcclxuXHRcdGhlaWdodDogMTAwcnB4O1xyXG5cdFx0b3B0aW9uczowLjg7XHJcblx0fVxyXG5cdC5jb3VudC1tYWluIC5wb3N0aW9ucy12aWV3e1xyXG5cdFx0d2lkdGg6IDEwMCU7XHJcblx0XHRoZWlnaHQ6IDEwMCU7XHJcblx0XHRwb3NpdGlvbjogcmVsYXRpdmU7XHJcblx0XHRib3JkZXItcmFkaXVzOiA1MCU7XHJcblx0XHRvcHRpb25zOjAuODtcclxuXHR9XHJcblx0LmNvdW50LW1haW4gLmNsYXNzMXtcclxuXHRcdHdpZHRoOiAxMDAlO1xyXG5cdFx0aGVpZ2h0OiAxMDAlO1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogNTAlO1xyXG5cdFx0YmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG5cdFx0YmFja2dyb3VuZC1vcmlnaW46IGJvcmRlci1ib3g7XHJcblx0XHRiYWNrZ3JvdW5kLWNsaXA6IGNvbnRlbnQtYm94O1xyXG5cdFx0b3B0aW9uczowLjg7XHJcblx0XHR6LWluZGV4OiAyO1xyXG5cdH1cclxuXHQuY291bnQtbWFpbiAuY2lyY2xlIHtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHdpZHRoOiA5MCU7XHJcblx0XHRoZWlnaHQ6IDkwJTtcclxuXHRcdGxlZnQ6IDUwJTtcclxuXHRcdHRvcDogNTAlO1xyXG5cdFx0YmFja2dyb3VuZDogIzVlNWU1ZTtcclxuXHRcdHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKSB0cmFuc2xhdGVZKC01MCUpO1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogNTAlO1xyXG5cdFx0ei1pbmRleDogOTk7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRcdGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG5cdFx0Zm9udC1zaXplOiAyMnJweDtcclxuXHRcdGNvbG9yOiAjZmZmO1xyXG5cdH1cclxuXHQuY291bnQtbWFpbiAucmV3YXJkLXRleHR7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR3aWR0aDogMTAwJTtcclxuXHRcdGhlaWdodDogMTAwJTtcclxuXHRcdGJvcmRlci1yYWRpdXM6IDUwcnB4OyBcclxuXHRcdGJhY2tncm91bmQ6ICM1ZTVlNWU7XHJcblx0XHR0cmFuc2l0aW9uOiB3aWR0aCAuNnM7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRcdGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG5cdH1cclxuXHQuY291bnQtbWFpbiAucmV3YXJkLXRleHQgLnRleHQtdmlld3tcclxuXHRcdHBhZGRpbmctcmlnaHQ6IDEwcnB4O1xyXG5cdFx0bWFyZ2luLWxlZnQ6IDkwcnB4O1xyXG5cdFx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRcdGNvbG9yOiAjZmZmO1xyXG5cdFx0d2hpdGUtc3BhY2U6bm93cmFwO1xyXG5cdFx0d2lkdGg6IDEzMHJweDtcclxuXHRcdHdvcmQtYnJlYWs6IGJyZWFrLWFsbDtcclxuXHRcdHdoaXRlLXNwYWNlOiBub3JtYWw7XHJcblx0fVxyXG5cdC5jb3VudC1tYWluIC5jaXJjbGUgLnRpbWUtbnVtLXZpZXcge1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblx0XHRqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuXHRcdHdpZHRoOiAxMDAlO1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdFxyXG5cdH1cclxuXHQuY291bnQtbWFpbiAuY2lyY2xlIC50ZXh0LXRpcHN7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRcdGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG5cdH1cclxuXHQuY291bnQtbWFpbiAuY2lyY2xlMSB7XHJcblx0XHR3aWR0aDogMTJycHg7XHJcblx0XHRoZWlnaHQ6IDEycnB4O1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0dG9wOiAwO1xyXG5cdFx0bGVmdDogNTAlO1xyXG5cdFx0dHJhbnNmb3JtOiB0cmFuc2xhdGVYKC01MCUpO1xyXG5cdFx0d2lkdGg6IDEwJTtcclxuXHRcdGhlaWdodDogMTAlOyBcclxuXHRcdGJvcmRlci1yYWRpdXM6IDUwJTtcclxuXHRcdG9wdGlvbnM6MC44O1xyXG5cdH1cclxuXHQuY291bnQtbWFpbiAuY2lyY2xlMiB7XHJcblx0XHRoZWlnaHQ6IDEwMCU7XHJcblx0XHR3aWR0aDogMTJycHg7XHJcblx0XHRsZWZ0OiA1MCU7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0fVxyXG5cdC5jaXJjbGUyLXIge1xyXG5cdFx0d2lkdGg6IDEycnB4O1xyXG5cdFx0aGVpZ2h0OiAxMnJweDtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHRvcDogMDtcclxuXHRcdGxlZnQ6IDA7XHJcblx0XHRib3JkZXItcmFkaXVzOiA1MCU7XHJcblx0XHRvcHRpb25zOjAuODtcclxuXHR9XHJcblx0LyogI2lmbmRlZiBBUFAtUExVUyAqL1xyXG5cdHBhZ2Uge1xyXG5cdFx0d2lkdGg6IDc1MHJweDtcclxuXHRcdGhlaWdodDogMTAwdmg7XHJcblx0XHRvdmVyZmxvdzogaGlkZGVuO1xyXG5cdFx0cG9zaXRpb246IHJlbGF0aXZlO1xyXG5cdH1cclxuXHJcblx0LyogI2VuZGlmICovXHJcblx0LnBhZ2Uge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0d2lkdGg6IDc1MHJweDtcclxuXHRcdHRvcDogMDtcclxuXHRcdGxlZnQ6IDA7XHJcblx0XHQvKiB3aWR0aDogNzUwcnB4OyAqL1xyXG5cdH1cclxuXHJcblx0LnN3aXBlciB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR3aWR0aDogNzUwcnB4O1xyXG5cdFx0dG9wOiAwO1xyXG5cdFx0bGVmdDogMDtcclxuXHR9XHJcblxyXG5cdC52aWRlbyB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR3aWR0aDogNzUwcnB4O1xyXG5cdFx0dG9wOiAwO1xyXG5cdFx0bGVmdDogMDtcclxuXHR9XHJcblxyXG5cdC5mbGV4LXJvdyB7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvd1xyXG5cdH1cclxuXHJcblx0LmdvYmFjayB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR6LWluZGV4OiA0O1xyXG5cdFx0dG9wOiA0MHB4O1xyXG5cdFx0bGVmdDogMTVweDtcclxuXHRcdHdpZHRoOiAzMHB4O1xyXG5cdFx0aGVpZ2h0OiAzMHB4O1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcblx0XHRhbGlnbi1pdGVtczogY2VudGVyXHJcblx0fVxyXG5cclxuXHQuZ29iYWNrLWltZyB7XHJcblx0XHR3aWR0aDogMzBweDtcclxuXHRcdGhlaWdodDogMzBweFxyXG5cdH1cclxuXHJcblx0LnBsYXlib3gge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0d2lkdGg6IDc1MHJweDtcclxuXHRcdGhlaWdodDogMTAwJTtcclxuXHRcdGZsZXg6IDE7XHJcblx0XHRiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDAuNSk7XHJcblx0XHR6LWluZGV4OiAzXHJcblx0fVxyXG5cclxuXHQucGxheWJveC1pbWcge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0dG9wOiA1MCU7XHJcblx0XHRsZWZ0OiA1MCU7XHJcblx0XHR3aWR0aDogNjBycHg7XHJcblx0XHRoZWlnaHQ6IDYwcnB4O1xyXG5cdFx0bWFyZ2luLWxlZnQ6IC0zMHJweDtcclxuXHRcdG1hcmdpbi10b3A6IC0zMHJweFxyXG5cdH1cclxuXHQudmlkZW8tcmlnaHQtcG9ze3Bvc2l0aW9uOiBhYnNvbHV0ZTtyaWdodDogMjZycHg7dG9wOiA1MCU7ei1pbmRleDogNDt0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7fVxyXG5cdC52aWRlby1yaWdodC1wb3MgLnZpZGVvLXJpZ2h0LXBvcy1vcHRpb25ze2Rpc3BsYXk6IGZsZXg7ZmxleC1kaXJlY3Rpb246IGNvbHVtbjthbGlnbi1pdGVtczogY2VudGVyO21hcmdpbi1ib3R0b206IDIwcnB4O31cclxuXHQubG9nbyB7XHJcblx0XHR3aWR0aDogOTBycHg7XHJcblx0XHRoZWlnaHQ6IDkwcnB4O1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogNTAlO1xyXG5cdFx0b3ZlcmZsb3c6IGhpZGRlbjtcclxuXHRcdGJvcmRlcjogNHJweCBzb2xpZCAjRkZGRkZGO1xyXG5cdFx0YmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgI0ZGMjc3NSAwJSwgI0ZGMkY0QiAxMDAlKTtcclxuXHRcdG1hcmdpbi1ib3R0b206IDQwcnB4O1xyXG5cdH1cclxuXHQubG9nby1pbWcge1xyXG5cdFx0d2lkdGg6IDg2cnB4O1xyXG5cdFx0aGVpZ2h0OiA4NnJweDtcclxuXHRcdGJvcmRlci1yYWRpdXM6IDUwJTtcclxuXHR9XHJcblx0LnZpZXdudW0taW1nIHtcclxuXHRcdHdpZHRoOiA3MnJweDtcclxuXHRcdGhlaWdodDogNzJycHhcclxuXHR9XHJcblxyXG5cdC52aWV3bnVtLXR4dCB7XHJcblx0XHRmb250LXNpemU6IDI0cnB4O1xyXG5cdFx0Y29sb3I6ICNmZmY7XHJcblx0XHR0ZXh0LXNoYWRvdzogMHB4IDZweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4xMik7XHJcblx0fVxyXG5cdC5saWtlbnVtLWltZyB7XHJcblx0XHR3aWR0aDogNzJycHg7XHJcblx0XHRoZWlnaHQ6IDcycnB4XHJcblx0fVxyXG5cclxuXHQubGlrZW51bS10eHQge1xyXG5cdFx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRcdGNvbG9yOiAjZmZmO1xyXG5cdFx0dGV4dC1zaGFkb3c6IDBweCA2cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMTIpO1xyXG5cdH1cclxuXHQuY29tbWVudG51bS1pbWcge1xyXG5cdFx0d2lkdGg6IDcycnB4O1xyXG5cdFx0aGVpZ2h0OiA3MnJweFxyXG5cdH1cclxuXHQuY29tbWVudG51bS10eHQge1xyXG5cdFx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRcdGNvbG9yOiAjZmZmO1xyXG5cdFx0dGV4dC1zaGFkb3c6IDBweCA2cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMTIpO1xyXG5cdH1cclxuXHQuc2hhcmVudW0taW1nIHtcclxuXHRcdHdpZHRoOiA3MnJweDtcclxuXHRcdGhlaWdodDogNzJycHhcclxuXHR9XHJcblxyXG5cdC5zaGFyZW51bS10eHQge1xyXG5cdFx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRcdGNvbG9yOiAjZmZmO1xyXG5cdFx0dGV4dC1zaGFkb3c6IDBweCA2cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMTIpO1xyXG5cdH1cclxuXHJcblx0Lmxpbmt1cmwge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0ei1pbmRleDogNDtcclxuXHRcdGJvdHRvbTogMTYwcnB4O1xyXG5cdFx0cmlnaHQ6IDA7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblx0XHRiYWNrZ3JvdW5kOiByZ2JhKDEwMCwgMTAwLCAxMDAsIDAuNSk7XHJcblx0XHRwYWRkaW5nOiAxMHJweCAwIDEwcnB4IDIwcnB4O1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogMzBycHggMCAwIDMwcnB4XHJcblx0fVxyXG5cclxuXHQubGlua3VybC1pbWcge1xyXG5cdFx0d2lkdGg6IDM2cnB4O1xyXG5cdFx0aGVpZ2h0OiAzNnJweFxyXG5cdH1cclxuXHJcblx0Lmxpbmt1cmwtdHh0IHtcclxuXHRcdGZvbnQtc2l6ZTogMjZycHg7XHJcblx0XHRjb2xvcjogI2ZmZjtcclxuXHR9XHJcblxyXG5cdC5ib3R0b21zaGFkb3cge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0ei1pbmRleDogNDtcclxuXHRcdGJvdHRvbTogMDtcclxuXHRcdGxlZnQ6IDA7XHJcblx0XHR3aWR0aDogMTAwJTtcclxuXHRcdGhlaWdodDogNDAwcnB4O1xyXG5cdFx0YmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDBkZWcsIHJnYmEoMCwgMCwgMCwgMC4zKSAwJSwgcmdiYSgwLCAwLCAwLCAwKSAxMDAlKTtcclxuXHRcdGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcblx0fVxyXG5cclxuXHQuY2FydCB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR6LWluZGV4OiA1O1xyXG5cdFx0Ym90dG9tOiA0MHJweDtcclxuXHRcdHJpZ2h0OiA1MHJweDtcclxuXHRcdHdpZHRoOiA4OHJweDtcclxuXHRcdGhlaWdodDogODhycHg7XHJcblx0XHRkaXNwbGF5OiByZWxhdGl2ZVxyXG5cdH1cclxuXHJcblx0LmNhcnQtaW1nIHtcclxuXHRcdHdpZHRoOiA4OHJweDtcclxuXHRcdGhlaWdodDogODhycHhcclxuXHR9XHJcblxyXG5cdC5jYXJ0LXR4dCB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR6LWluZGV4OiA1O1xyXG5cdFx0Ym90dG9tOiA2cnB4O1xyXG5cdFx0Y29sb3I6ICNmZmY7XHJcblx0XHR3aWR0aDogODhycHg7XHJcblx0XHR0ZXh0LWFsaWduOiBjZW50ZXI7XHJcblx0XHRmb250LXNpemU6IDI4cnB4O1xyXG5cdFx0Zm9udC13ZWlnaHQ6IGJvbGRcclxuXHR9XHJcblxyXG5cdC50aXRsZSB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR6LWluZGV4OiAzO1xyXG5cdFx0Ym90dG9tOiAxNjBycHg7XHJcblx0XHRsZWZ0OiAzMHJweDtcclxuXHRcdHdpZHRoOiA1MDBycHg7XHJcblx0XHRvdmVyZmxvdzogaGlkZGVuO1xyXG5cdH1cclxuXHJcblx0LnRpdGxlLXR4dCB7XHJcblx0XHRmb250LXNpemU6IDM2cnB4O1xyXG5cdFx0Y29sb3I6ICNmZmY7XHJcblx0XHRkaXNwbGF5OiAtd2Via2l0LWJveDtcclxuXHRcdC13ZWJraXQtYm94LW9yaWVudDogdmVydGljYWw7XHJcblx0XHQtd2Via2l0LWxpbmUtY2xhbXA6IDE7XHJcblx0XHRvdmVyZmxvdzogaGlkZGVuO1xyXG5cdH1cclxuXHJcblx0LmRlc2NyaXB0aW9uIHtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHotaW5kZXg6IDM7XHJcblx0XHRib3R0b206IDYwcnB4O1xyXG5cdFx0bGVmdDogMzBycHg7XHJcblx0XHR3aWR0aDogNTAwcnB4O1xyXG5cdFx0b3ZlcmZsb3c6IGhpZGRlbjtcclxuXHR9XHJcblxyXG5cdC5kZXNjcmlwdGlvbi10eHQge1xyXG5cdFx0Zm9udC1zaXplOiAyOHJweDtcclxuXHRcdGhlaWdodDogODhycHg7XHJcblx0XHRsaW5lLWhlaWdodDogNDRycHg7XHJcblx0XHRjb2xvcjogI2ZmZjtcclxuXHRcdGRpc3BsYXk6IC13ZWJraXQtYm94O1xyXG5cdFx0LXdlYmtpdC1ib3gtb3JpZW50OiB2ZXJ0aWNhbDtcclxuXHRcdC13ZWJraXQtbGluZS1jbGFtcDogMjtcclxuXHRcdG92ZXJmbG93OiBoaWRkZW47XHJcblx0fVxyXG5cclxuXHQucHJvZGlhbG9nIHtcclxuXHRcdHdpZHRoOiA0ODBycHg7XHJcblx0XHRoZWlnaHQ6IDE5MHJweDtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdGJvdHRvbTogMTIwcnB4O1xyXG5cdFx0cmlnaHQ6IDEwcnB4O1xyXG5cdFx0ei1pbmRleDogNTtcclxuXHRcdGRpc3BsYXk6IGZsZXhcclxuXHR9XHJcblxyXG5cdC5wcm9kaWFsb2ctYmdpbWcge1xyXG5cdFx0d2lkdGg6IDQ4MHJweDtcclxuXHRcdGhlaWdodDogMTkwcnB4O1xyXG5cdH1cclxuXHJcblx0LnByb2RpYWxvZy1jb250ZW50IHtcclxuXHRcdHdpZHRoOiA0NzBycHg7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdGZsZXg6IDE7XHJcblx0XHRwYWRkaW5nOiAyMHJweDtcclxuXHRcdHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdGJvdHRvbTogMjRycHg7XHJcblx0XHRyaWdodDogMTBycHhcclxuXHR9XHJcblxyXG5cdC5wcm9kaWFsb2ctY29udGVudC1pbWcge1xyXG5cdFx0d2lkdGg6IDEyOHJweDtcclxuXHRcdGhlaWdodDogMTI4cnB4O1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogMTBycHg7XHJcblx0XHRmbGV4LXNocmluazogMFxyXG5cdH1cclxuXHJcblx0LnByb2RpYWxvZy1jb250ZW50LWluZm8ge1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdGRpc3BsYXk6IGZsZXg7XHJcblx0XHRmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG5cdFx0cGFkZGluZy1sZWZ0OiAyMHJweFxyXG5cdH1cclxuXHJcblx0LnByb2RpYWxvZy1jb250ZW50LW5hbWUge1xyXG5cdFx0Y29sb3I6ICMyMTIxMjE7XHJcblx0XHRmb250LXNpemU6IDI4cnB4O1xyXG5cdFx0aGVpZ2h0OiA0MHJweDtcclxuXHRcdGxpbmUtaGVpZ2h0OiA0MHJweDtcclxuXHRcdGZvbnQtd2VpZ2h0OiBib2xkO1xyXG5cdFx0ZGlzcGxheTogLXdlYmtpdC1ib3g7XHJcblx0XHQtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xyXG5cdFx0LXdlYmtpdC1saW5lLWNsYW1wOiAxO1xyXG5cdFx0b3ZlcmZsb3c6IGhpZGRlbjtcclxuXHR9XHJcblxyXG5cdC5wcm9kaWFsb2ctY29udGVudC1zYWxlcyB7XHJcblx0XHRjb2xvcjogIzk5OTk5OTtcclxuXHRcdGZvbnQtc2l6ZTogMjRycHg7XHJcblx0XHRoZWlnaHQ6IDQwcnB4O1xyXG5cdFx0bGluZS1oZWlnaHQ6IDQwcnB4XHJcblx0fVxyXG5cclxuXHQucHJvZGlhbG9nLWNvbnRlbnQtcHJpY2Uge1xyXG5cdFx0Y29sb3I6ICNGRDRBNDY7XHJcblx0XHRmb250LXNpemU6IDI4cnB4O1xyXG5cdFx0Zm9udC13ZWlnaHQ6IGJvbGQ7XHJcblx0XHRoZWlnaHQ6IDUwcnB4O1xyXG5cdFx0bGluZS1oZWlnaHQ6IDUwcnB4XHJcblx0fVxyXG5cclxuXHQucHJvYm94IHtcclxuXHRcdHdpZHRoOiA3NTBycHg7XHJcblx0XHRoZWlnaHQ6IDcwMHJweDtcclxuXHRcdHBhZGRpbmc6IDIwcnB4IDIwcnB4O1xyXG5cdFx0YmFja2dyb3VuZDogI2ZmZjtcclxuXHRcdHotaW5kZXg6IDY7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGVcclxuXHR9XHJcblxyXG5cdC5wcm9ib3gtcmVwbHlzaGFkb3cge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0ei1pbmRleDogNztcclxuXHRcdGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC40KTtcclxuXHRcdHdpZHRoOiA3NTBycHg7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0bGVmdDogMDtcclxuXHRcdHJpZ2h0OiAwO1xyXG5cdFx0dG9wOiAwO1xyXG5cdFx0Ym90dG9tOiAwO1xyXG5cdH1cclxuXHJcblx0LnByb2JveC1jbG9zZSB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR0b3A6IDEwcnB4O1xyXG5cdFx0cmlnaHQ6IDEwcnB4O1xyXG5cdFx0ei1pbmRleDogNztcclxuXHRcdHdpZHRoOiA1MHJweDtcclxuXHRcdGhlaWdodDogNTBycHg7XHJcblx0XHRwYWRkaW5nOiAxMHJweDtcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfdGl0bGUge1xyXG5cdFx0aGVpZ2h0OiA2MHJweDtcclxuXHRcdGxpbmUtaGVpZ2h0OiA2MHJweDtcclxuXHRcdG1hcmdpbi1ib3R0b206IDIwcnB4O1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiByb3dcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfdGl0bGUtdDEge1xyXG5cdFx0Zm9udC1zaXplOiAyOHJweDtcclxuXHRcdGNvbG9yOiAjMDAwO1xyXG5cdFx0Zm9udC13ZWlnaHQ6IGJvbGRcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfdGl0bGUtdDIge1xyXG5cdFx0Zm9udC1zaXplOiAyOHJweDtcclxuXHRcdGNvbG9yOiAjMDAwO1xyXG5cdFx0Zm9udC13ZWlnaHQ6IGJvbGRcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfY29udGVudCB7XHJcblx0XHRoZWlnaHQ6IDU4MHJweDtcclxuXHRcdG92ZXJmbG93OiBzY3JvbGw7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdH1cclxuXHJcblx0LnByb2JveF9jb250ZW50LWl0ZW0ge1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0cGFkZGluZzogMjBycHg7XHJcblx0XHRwb3NpdGlvbjogcmVsYXRpdmVcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfY29udGVudC1pdGVtLWltZyB7XHJcblx0XHR3aWR0aDogMTg4cnB4O1xyXG5cdFx0aGVpZ2h0OiAxODhycHg7XHJcblx0XHRib3JkZXItcmFkaXVzOiAxMHJweDtcclxuXHRcdGZsZXgtc2hyaW5rOiAwXHJcblx0fVxyXG5cclxuXHQucHJvYm94X2NvbnRlbnQtaXRlbS1pbmZvIHtcclxuXHRcdGZsZXg6IDE7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuXHRcdHBhZGRpbmctbGVmdDogMjBycHhcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfY29udGVudC1pdGVtLW5hbWUge1xyXG5cdFx0Y29sb3I6ICMyMTIxMjE7XHJcblx0XHRmb250LXNpemU6IDI4cnB4O1xyXG5cdFx0aGVpZ2h0OiA4MHJweDtcclxuXHRcdGxpbmUtaGVpZ2h0OiA0MHJweDtcclxuXHRcdGZvbnQtd2VpZ2h0OiBib2xkO1xyXG5cdFx0ZGlzcGxheTogLXdlYmtpdC1ib3g7XHJcblx0XHQtd2Via2l0LWJveC1vcmllbnQ6IHZlcnRpY2FsO1xyXG5cdFx0LXdlYmtpdC1saW5lLWNsYW1wOiAyO1xyXG5cdFx0b3ZlcmZsb3c6IGhpZGRlbjtcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfY29udGVudC1pdGVtLXNhbGVzIHtcclxuXHRcdGNvbG9yOiAjOTk5OTk5O1xyXG5cdFx0Zm9udC1zaXplOiAyNHJweDtcclxuXHRcdGhlaWdodDogNTBycHg7XHJcblx0XHRsaW5lLWhlaWdodDogNTBycHhcclxuXHR9XHJcblxyXG5cdC5wcm9ib3hfY29udGVudC1pdGVtLXByaWNlIHtcclxuXHRcdGNvbG9yOiAjRkQ0QTQ2O1xyXG5cdFx0Zm9udC1zaXplOiAzNnJweDtcclxuXHRcdGZvbnQtd2VpZ2h0OiBib2xkO1xyXG5cdFx0aGVpZ2h0OiA1MHJweDtcclxuXHRcdGxpbmUtaGVpZ2h0OiA1MHJweFxyXG5cdH1cclxuXHJcblx0LnByb2JveF9jb250ZW50LWl0ZW0tYnRuIHtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHRvcDogMTQwcnB4O1xyXG5cdFx0cmlnaHQ6IDIwcnB4O1xyXG5cdFx0YmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KC05MGRlZywgI0ZENEE0NiAwJSwgcmdiYSgyNTMsIDc0LCA3MCwgMC43NikgMTAwJSk7XHJcblx0XHRib3JkZXItcmFkaXVzOiAyNnB4O1xyXG5cdFx0d2lkdGg6IDE1MHJweDtcclxuXHRcdGhlaWdodDogNTRycHg7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblx0XHRqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlclxyXG5cdH1cclxuXHJcblx0LnByb2JveF9jb250ZW50LWl0ZW0tYnRuLXR4dCB7XHJcblx0XHRjb2xvcjogI0ZGRkZGRjtcclxuXHRcdGZvbnQtc2l6ZTogMjRycHg7XHJcblx0XHRmb250LXdlaWdodDogYm9sZDtcclxuXHRcdHRleHQtYWxpZ246IGNlbnRlclxyXG5cdH1cclxuXHJcblx0LnBvcHVwc2hhcmVfX2NvbnRlbnQge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0Ym90dG9tOiAwO1xyXG5cdFx0bGVmdDogMDtcclxuXHRcdHJpZ2h0OiAwO1xyXG5cdFx0ei1pbmRleDogOTk5O1xyXG5cdFx0d2lkdGg6IDc1MHJweDtcclxuXHRcdGhlaWdodDogMjgwcnB4O1xyXG5cdFx0cGFkZGluZzogMjBycHggMDtcclxuXHRcdGJhY2tncm91bmQ6ICNmZmY7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdH1cclxuXHJcblx0LnBvcHVwc2hhcmVfX2Nsb3NlMiB7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR0b3A6IDEwcnB4O1xyXG5cdFx0cmlnaHQ6IDEwcnB4O1xyXG5cdFx0ei1pbmRleDogMTAwMDtcclxuXHRcdHdpZHRoOiA1MHJweDtcclxuXHRcdGhlaWdodDogNTBycHg7XHJcblx0XHRwYWRkaW5nOiAxMHJweDtcclxuXHR9XHJcblxyXG5cdC5zaGFyZXR5cGVjb250ZW50IHtcclxuXHRcdGZsZXg6IDE7XHJcblx0XHR3aWR0aDogNzEwcnB4O1xyXG5cdFx0aGVpZ2h0OiAyNTBycHg7XHJcblx0XHRtYXJnaW46IDAgMjBycHg7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdHBhZGRpbmc6IDUwcnB4O1xyXG5cdH1cclxuXHJcblx0LnNoYXJldHlwZWNvbnRlbnQtZjEge1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdGRpc3BsYXk6IGZsZXg7XHJcblx0XHRmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG5cdFx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRcdGJhY2tncm91bmQ6ICNmZmY7XHJcblx0XHRmb250LXNpemU6IDI0cnB4O1xyXG5cdFx0Ym9yZGVyOiAwXHJcblx0fVxyXG5cclxuXHQuc2hhcmV0eXBlY29udGVudCBidXR0b246OmFmdGVyIHtcclxuXHRcdGJvcmRlcjogMFxyXG5cdH1cclxuXHJcblx0LnNoYXJldHlwZWNvbnRlbnQtZjEtaW1nIHtcclxuXHRcdHdpZHRoOiA5MHJweDtcclxuXHRcdGhlaWdodDogOTBycHg7XHJcblx0XHRwYWRkaW5nOiAwO1xyXG5cdFx0bWFyZ2luOiAwXHJcblx0fVxyXG5cclxuXHQuc2hhcmV0eXBlY29udGVudC1mMS10MSB7XHJcblx0XHRmb250LXNpemU6IDI0cnB4O1xyXG5cdFx0Y29sb3I6ICMxMTExMTE7XHJcblx0XHRoZWlnaHQ6IDYwcnB4O1xyXG5cdFx0bGluZS1oZWlnaHQ6IDYwcnB4XHJcblx0fVxyXG5cclxuXHQuc2hhcmV0eXBlY29udGVudC1mMiB7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcblx0XHRhbGlnbi1pdGVtczogY2VudGVyXHJcblx0fVxyXG5cclxuXHQuc2hhcmV0eXBlY29udGVudC1mMi1pbWcge1xyXG5cdFx0d2lkdGg6IDkwcnB4O1xyXG5cdFx0aGVpZ2h0OiA5MHJweDtcclxuXHR9XHJcblxyXG5cdC5zaGFyZXR5cGVjb250ZW50LWYyLXQxIHtcclxuXHRcdGZvbnQtc2l6ZTogMjRycHg7XHJcblx0XHRjb2xvcjogIzExMTExMTtcclxuXHRcdGhlaWdodDogNjBycHg7XHJcblx0XHRsaW5lLWhlaWdodDogNjBycHhcclxuXHR9XHJcblxyXG5cdC5wb3N0ZXJEaWFsb2cge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0ei1pbmRleDogOTk7XHJcblx0XHR3aWR0aDogNzUwcnB4O1xyXG5cdFx0aGVpZ2h0OiAxMjAwcnB4O1xyXG5cdFx0dG9wOiAxMDBycHg7XHJcblx0XHRsZWZ0OiAwXHJcblx0fVxyXG5cclxuXHQucG9zdGVyRGlhbG9nLW1haW4ge1xyXG5cdFx0d2lkdGg6IDY3MHJweDtcclxuXHRcdGhlaWdodDogMTEwMHJweDtcclxuXHRcdG1hcmdpbjogNjBycHggNDBycHggMzBycHggNDBycHg7XHJcblx0XHRiYWNrZ3JvdW5kOiAjZmZmO1xyXG5cdFx0cG9zaXRpb246IHJlbGF0aXZlO1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogMjBycHg7XHJcblx0XHRkaXNwbGF5OiBmbGV4XHJcblx0fVxyXG5cclxuXHQucG9zdGVyRGlhbG9nLWNsb3NlIHtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHBhZGRpbmc6IDIwcnB4O1xyXG5cdFx0dG9wOiAwO1xyXG5cdFx0cmlnaHQ6IDA7XHJcblx0XHR6LWluZGV4OiAxMDtcclxuXHR9XHJcblxyXG5cdC5wb3N0ZXJEaWFsb2ctaW1nIHtcclxuXHRcdHdpZHRoOiA0MHJweDtcclxuXHRcdGhlaWdodDogNDBycHg7XHJcblx0fVxyXG5cclxuXHQucG9zdGVyRGlhbG9nLWNvbnRlbnQge1xyXG5cdFx0d2lkdGg6IDEwMCU7XHJcblx0XHRoZWlnaHQ6IDEwMCU7XHJcblx0XHRwYWRkaW5nOiA3MHJweCAyMHJweCAzMHJweCAyMHJweDtcclxuXHRcdGNvbG9yOiAjMzMzO1xyXG5cdFx0Zm9udC1zaXplOiAzMHJweDtcclxuXHRcdHRleHQtYWxpZ246IGNlbnRlcjtcclxuXHRcdGRpc3BsYXk6IGZsZXg7XHJcblx0fVxyXG5cclxuXHQucG9zdGVyRGlhbG9nLWNvbnRlbnQtaW1nIHtcclxuXHRcdHdpZHRoOiAxMDAlO1xyXG5cdFx0aGVpZ2h0OiAxMDAlO1xyXG5cdH1cclxuXHJcblx0LnByb2RpYWxvZy1jbG9zZSB7XHJcblx0XHR3aWR0aDogMzZycHg7XHJcblx0XHRoZWlnaHQ6IDM2cnB4O1xyXG5cdFx0cGFkZGluZzogMTBycHg7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0XHR0b3A6IDZycHg7XHJcblx0XHRyaWdodDogMTRycHg7XHJcblx0XHR6LWluZGV4OiA5XHJcblx0fVxyXG5cclxuXHJcblx0LnBpbmdsdW4ge1xyXG5cdFx0d2lkdGg6IDc1MHJweDtcclxuXHRcdHBhZGRpbmc6IDAgMjBycHg7XHJcblx0XHRtYXJnaW46IDAgYXV0bztcclxuXHRcdGRpc3BsYXk6IGZsZXg7XHJcblx0XHRmbGV4LWRpcmVjdGlvbjogcm93O1xyXG5cdFx0YWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdGJvdHRvbTogMDtcclxuXHRcdGxlZnQ6IDA7XHJcblx0XHRyaWdodDogMDtcclxuXHRcdGhlaWdodDogMTAwcnB4O1xyXG5cdFx0YmFja2dyb3VuZDogI2ZmZjtcclxuXHRcdHotaW5kZXg6IDg7XHJcblx0XHRib3JkZXItdG9wOiAxcHggc29saWQgI2Y3ZjdmN1xyXG5cdH1cclxuXHJcblx0LnBpbmdsdW4tZmFjZWljb24ge1xyXG5cdFx0d2lkdGg6IDQ2cnB4O1xyXG5cdFx0aGVpZ2h0OiA0NnJweDtcclxuXHRcdG1hcmdpbi1sZWZ0OiAxMHJweDtcclxuXHRcdG1hcmdpbi1yaWdodDogMThycHhcclxuXHR9XHJcblxyXG5cdC5waW5nbHVuLWlucHV0IHtcclxuXHRcdGZsZXg6IDE7XHJcblx0XHRjb2xvcjogIzAwMDtcclxuXHRcdGZvbnQtc2l6ZTogMzJycHg7XHJcblx0XHRwYWRkaW5nOiAwO1xyXG5cdFx0bGluZS1oZWlnaHQ6IDEwMHJweFxyXG5cdH1cclxuXHJcblx0LnBpbmdsdW4tYnV5YnRuIHtcclxuXHRcdG1hcmdpbi1sZWZ0OiAwLjA4cnB4O1xyXG5cdFx0YmFja2dyb3VuZDogI0ZENEE0NjtcclxuXHRcdGhlaWdodDogNjBycHg7XHJcblx0XHRsaW5lLWhlaWdodDogNjBycHg7XHJcblx0XHRwYWRkaW5nOiAwIDMwcnB4O1xyXG5cdFx0Ym9yZGVyLXJhZGl1czogNnJweFxyXG5cdH1cclxuXHJcblx0LnBpbmdsdW4tYnV5YnRuLXR4dCB7XHJcblx0XHRjb2xvcjogI2ZmZjtcclxuXHRcdGZvbnQtc2l6ZTogMjhycHg7XHJcblx0XHRoZWlnaHQ6IDYwcnB4O1xyXG5cdFx0bGluZS1oZWlnaHQ6IDYwcnB4O1xyXG5cdH1cclxuXHJcblxyXG5cdC5wbGJveCB7XHJcblx0XHR3aWR0aDogNzUwcnB4O1xyXG5cdFx0aGVpZ2h0OiA3MDBycHg7XHJcblx0XHRwYWRkaW5nOiAyMHJweCAwcnB4O1xyXG5cdFx0YmFja2dyb3VuZDogI2ZmZjtcclxuXHRcdHotaW5kZXg6IDY7XHJcblx0XHRwb3NpdGlvbjogYWJzb2x1dGU7XHJcblx0fVxyXG5cclxuXHQucGxib3gtcmVwbHlzaGFkb3cge1xyXG5cdFx0cG9zaXRpb246IGFic29sdXRlO1xyXG5cdFx0ei1pbmRleDogNztcclxuXHRcdGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC40KTtcclxuXHRcdHdpZHRoOiA3NTBycHg7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0bGVmdDogMDtcclxuXHRcdHJpZ2h0OiAwO1xyXG5cdFx0dG9wOiAwO1xyXG5cdFx0Ym90dG9tOiAwO1xyXG5cdH1cclxuXHJcblx0LnBsYm94LWNsb3NlIHtcclxuXHRcdHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuXHRcdHRvcDogMTBycHg7XHJcblx0XHRyaWdodDogMTBycHg7XHJcblx0XHR6LWluZGV4OiA3O1xyXG5cdFx0d2lkdGg6IDUwcnB4O1xyXG5cdFx0aGVpZ2h0OiA1MHJweDtcclxuXHRcdHBhZGRpbmc6IDEwcnB4O1xyXG5cdH1cclxuXHJcblx0LnBsYm94X3RpdGxlIHtcclxuXHRcdGhlaWdodDogNjBycHg7XHJcblx0XHRsaW5lLWhlaWdodDogNjBycHg7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdHBhZGRpbmc6IDBycHggMjBycHg7XHJcblx0XHRib3gtc2l6aW5nOiBib3JkZXItYm94O1xyXG5cdH1cclxuXHQucGxib3hfdGl0bGVUb3B7XHJcblx0XHRib3gtc2hhZG93OiAwcnB4IDhycHggN3JweCAtMnJweCByZ2JhKDAsIDAsIDAsIDAuMSk7XHJcblx0fVxyXG5cdC5wbGJveF90aXRsZS10MSB7XHJcblx0XHRmb250LXNpemU6IDI4cnB4O1xyXG5cdFx0Y29sb3I6ICMwMDA7XHJcblx0XHRmb250LXdlaWdodDogYm9sZFxyXG5cdH1cclxuXHJcblx0LnBsYm94X3RpdGxlLXQyIHtcclxuXHRcdGZvbnQtc2l6ZTogMjhycHg7XHJcblx0XHRjb2xvcjogIzAwMDtcclxuXHRcdGZvbnQtd2VpZ2h0OiBib2xkXHJcblx0fVxyXG5cclxuXHQucGxib3hfY29udGVudCB7XHJcblx0XHRoZWlnaHQ6IDUwMHJweDtcclxuXHRcdG92ZXJmbG93OiBzY3JvbGw7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0cGFkZGluZzogMHJweCAyMHJweDtcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LXBsY29udGVudCB7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHRcdHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XHJcblx0XHRjb2xvcjogIzExMTtcclxuXHRcdGZsZXgtd3JhcDogd3JhcDtcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LXBsY29udGVudC10ZXh0IHtcclxuXHRcdGNvbG9yOiAjMTExO1xyXG5cdFx0Zm9udC1zaXplOiAyOHJweFxyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtcGxjb250ZW50LWltYWdlIHtcclxuXHRcdHdpZHRoOiA0NHJweDtcclxuXHRcdGhlaWdodDogNDRycHg7XHJcblx0XHR2ZXJ0aWNhbC1hbGlnbjogaW5oZXJpdDtcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LWl0ZW0ge1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdG1hcmdpbi1ib3R0b206IDMwcnB4O1xyXG5cdFx0bWFyZ2luLXRvcDogMjBycHg7XHJcblx0XHRkaXNwbGF5OiBmbGV4O1xyXG5cdFx0ZmxleC1kaXJlY3Rpb246IHJvdztcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LWl0ZW0tZjEge1xyXG5cdFx0d2lkdGg6IDgwcnB4O1xyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtaXRlbS1mMS1pbWcge1xyXG5cdFx0d2lkdGg6IDYwcnB4O1xyXG5cdFx0aGVpZ2h0OiA2MHJweDtcclxuXHRcdGJvcmRlci1yYWRpdXM6IDUwJVxyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtaXRlbS1mMiB7XHJcblx0XHR3aWR0aDogY2FsYygxMDAlIC0gODhycHgpO1xyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtaXRlbS1mMi10MSB7XHJcblx0XHRmb250LXNpemU6IDI2cnB4O1xyXG5cdFx0Zm9udC13ZWlnaHQ6IDUwMDtcclxuXHRcdGNvbG9yOiAjODM4MzgzO1xyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtaXRlbS1mMi10MiB7XHJcblx0XHRjb2xvcjogIzAwMDtcclxuXHRcdGZvbnQtc2l6ZTogMjhycHg7XHJcblx0XHRtYXJnaW46IDE1cnB4IDA7XHJcblx0XHRsaW5lLWhlaWdodDogMzhycHg7XHJcblx0XHRcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LWl0ZW0tZjItdDMge1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0bWFyZ2luLXRvcDogMTBycHg7XHJcblx0XHRwYWRkaW5nLWJvdHRvbTogMzBycHg7XHJcblx0XHRib3JkZXItYm90dG9tOiAxcHggI2ViZWJlYiBzb2xpZDtcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LWl0ZW0tZjItdDMteDEge1xyXG5cdFx0Y29sb3I6ICM5OTk7XHJcblx0XHRmb250LXNpemU6IDI2cnB4O1xyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtaXRlbS1mMi10My14MiB7XHJcblx0XHRmbGV4OiAxO1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcblx0fVxyXG5cclxuXHQucGxib3hfY29udGVudC1pdGVtLWYyLXB6YW4ge1xyXG5cdFx0ZGlzcGxheTogZmxleDtcclxuXHRcdGZsZXgtZGlyZWN0aW9uOiByb3dcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LWl0ZW0tZjItcHphbi1pbWcge1xyXG5cdFx0d2lkdGg6IDMycnB4O1xyXG5cdFx0aGVpZ2h0OiAzMnJweDtcclxuXHRcdG1hcmdpbi1yaWdodDogMTBycHhcclxuXHR9XHJcblxyXG5cdC5wbGJveF9jb250ZW50LWl0ZW0tZjItcHphbi10eHQge1xyXG5cdFx0Zm9udC1zaXplOiAyOHJweDtcclxuXHRcdGNvbG9yOiAjNjY2XHJcblx0fVxyXG5cclxuXHQucGxib3hfY29udGVudC1pdGVtLWYyLXBodWlmdSB7XHJcblx0XHRtYXJnaW4tbGVmdDogNnB4O1xyXG5cdFx0Y29sb3I6ICM1MDdEQUY7XHJcblx0XHRmb250LXNpemU6IDI2cnB4XHJcblx0fVxyXG5cclxuXHQucGxib3hfY29udGVudC1yZWxpc3Qge1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdGJhY2tncm91bmQ6ICNmNWY1ZjU7XHJcblx0XHRwYWRkaW5nOiAyMHJweDtcclxuXHRcdG1hcmdpbi1ib3R0b206IDIwcnB4O1xyXG5cdFx0bWFyZ2luLXRvcDogMTBycHg7XHJcblx0XHRib3JkZXItcmFkaXVzOiA1cnB4O1xyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtcmVsaXN0LWl0ZW0yIHtcclxuXHRcdGZvbnQtc2l6ZTogMjRycHg7XHJcblx0XHRtYXJnaW4tYm90dG9tOiAxMHJweFxyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtcmVsaXN0LWhlYWRpbWcge1xyXG5cdFx0d2lkdGg6IDQ1cnB4O1xyXG5cdFx0aGVpZ2h0OiA0NXJweDtcclxuXHRcdGJvcmRlci1yYWRpdXM6IDUwJTtcclxuXHRcdG1hcmdpbi1yaWdodDogMTBycHg7XHJcblx0fVxyXG5cclxuXHQucGxib3hfY29udGVudC1yZWxpc3Qtbmlja25hbWUge1xyXG5cdFx0Y29sb3I6ICM4MzgzODM7XHJcblx0XHRmb250LXNpemU6IDI0cnB4O1xyXG5cdH1cclxuXHJcblx0LnBsYm94X2NvbnRlbnQtcmVsaXN0LWYyIHtcclxuXHRcdG1hcmdpbi10b3A6IDEwcnB4XHJcblx0fVxyXG5cclxuXHQuY29tbWVudC1ub2RhdGEge1xyXG5cdFx0Y29sb3I6ICM2NjY7XHJcblx0XHRmb250LXNpemU6IDI2cnB4XHJcblx0fVxyXG5cclxuXHQuY29tbWVudC1ub21vcmUge1xyXG5cdFx0ZmxleDogMTtcclxuXHRcdGNvbG9yOiAjOTk5O1xyXG5cdFx0aGVpZ2h0OiA2MHJweDtcclxuXHRcdGxpbmUtaGVpZ2h0OiA2MHJweDtcclxuXHRcdGZvbnQtc2l6ZTogMjZycHg7XHJcblx0XHR0ZXh0LWFsaWduOiBjZW50ZXJcclxuXHR9XHJcblx0QHN1cHBvcnRzKGJvdHRvbTogZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKSB7XHJcblx0XHQuZHAtdGFiYmFyLWJvdCB7XHJcblx0XHRcdHBhZGRpbmctYm90dG9tOiAwICFpbXBvcnRhbnQ7XHJcblx0XHR9XHJcblxyXG5cdFx0LmRwLXRhYmJhci1iYXIge1xyXG5cdFx0XHRwYWRkaW5nLWJvdHRvbTogMCAhaW1wb3J0YW50O1xyXG5cdFx0fVxyXG5cdH1cclxuICAuZ2JkZXNje2Zsb2F0OiByaWdodDtiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoLTkwZGVnLCAjRkQ0QTQ2IDAlLCByZ2JhKDI1MywgNzQsIDcwLCAwLjc2KSAxMDAlKTtvdmVyZmxvdzogaGlkZGVuO2JvcmRlci1yYWRpdXM6MTBycHg7cGFkZGluZzogMHJweCAyNHJweDtmbGV4LWRpcmVjdGlvbjogdW5zZXQ7Zm9udC13ZWlnaHQ6IDUwMDtmb250LXNpemU6IDI4cnB4O2NvbG9yOiAjZmZmO3Bvc2l0aW9uOiB1bnNldDt9XHJcbiAgLmdic2hvcnRkZXNje21hcmdpbi10b3A6IDE0cnB4O2NvbG9yOiMzMjMyMzI7Zm9udC13ZWlnaHQ6Ym9sZDtmb250LXNpemU6MjhycHg7bGluZS1oZWlnaHQ6MzZycHg7bWFyZ2luLWJvdHRvbToxMHJweDtkaXNwbGF5Oi13ZWJraXQtYm94Oy13ZWJraXQtYm94LW9yaWVudDp2ZXJ0aWNhbDstd2Via2l0LWxpbmUtY2xhbXA6MTtvdmVyZmxvdzpoaWRkZW47aGVpZ2h0OjM2cnB4fVxyXG4gIC5ib3R0b21iYXJ7IHdpZHRoOiAxMDAlOyBwb3NpdGlvbjogZml4ZWQ7Ym90dG9tOiAwcHg7IGxlZnQ6IDBweDsgYmFja2dyb3VuZDogI2ZmZjtoZWlnaHQ6MTEwcnB4O2FsaWduLWl0ZW1zOmNlbnRlcjtib3gtc2l6aW5nOmNvbnRlbnQtYm94fVxyXG4gIC5ib3R0b21iYXIgLmNhcnR7d2lkdGg6IDUwJTtmb250LXNpemU6MjZycHg7Y29sb3I6IzcwNzA3MH1cclxuICAuYm90dG9tYmFyIC5jYXJ0IC5pbWd7IHdpZHRoOjUwcnB4O2hlaWdodDo1MHJweH1cclxuICAuYm90dG9tYmFyIC5jYXJ0IC50MXtmb250LXNpemU6MjRycHg7Y29sb3I6IzIyMjIyMjtoZWlnaHQ6MzBycHg7bGluZS1oZWlnaHQ6MzBycHg7bWFyZ2luLXRvcDo2cnB4fVxyXG4gIC5ib3R0b21iYXIgLnRvYnV5eyB3aWR0aDo1MCU7IGhlaWdodDogOTBycHg7Ym9yZGVyLXJhZGl1czo4cnB4O2NvbG9yOiAjZmZmO2JhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgtOTBkZWcsICNGRDRBNDYgMCUsIHJnYmEoMjUzLCA3NCwgNzAsIDAuNzYpIDEwMCUpOyBmb250LXNpemU6MjhycHg7ZGlzcGxheTpmbGV4O2ZsZXgtZGlyZWN0aW9uOmNvbHVtbjthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtib3JkZXItcmFkaXVzOjQ1cnB4O21hcmdpbi1yaWdodDoxNnJweDtwYWRkaW5nLXJpZ2h0OjIwcnB4fVxyXG4gIFxyXG4gIC5ib3R0b21zaGFyZXt3aWR0aDogMTAwJTtoZWlnaHQ6IDE1MHJweDtwb3NpdGlvbjogZml4ZWQ7Ym90dG9tOiAwO2ZsZXgtZGlyZWN0aW9uOiB1bnNldDtjb2xvcjogIzAwMDtiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO31cclxuICAuYm90dG9tc2hhcmVfaXRlbXt3aWR0aDogMTAwJTtsaW5lLWhlaWdodDogMTAwcnB4O21hcmdpbi10b3A6IDE1cnB4O3RleHQtYWxpZ246IGNlbnRlcjtkaXNwbGF5OiBibG9jaztvdmVyZmxvdzogaGlkZGVuO3RleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO3doaXRlLXNwYWNlOiBub3dyYXA7bWFyZ2luOiAxMHJweDttYXJnaW4tdG9wOiAxNXJweDtwYWRkaW5nOiAxMHJweDtib3JkZXItcmFkaXVzOiA4cnB4O2hlaWdodDogMTIwcnB4O2JveC1zaGFkb3c6IDZycHggNnJweCAxNnJweCAjY2NjO31cclxuICAuYm90dG9tc2hhcmVfaGVhZGltZ3t3aWR0aDogNTBycHg7aGVpZ2h0OiA1MHJweDtvdmVyZmxvdzogaGlkZGVuO2JvcmRlcjogMnJweCBzb2xpZCAjY2NjO2JvcmRlci1yYWRpdXM6IDUwJTt9XHJcbiAgLmJvdHRvbXNoYXJlX3RpdGxle2ZvbnQtc2l6ZTogMjRycHg7bGluZS1oZWlnaHQ6IDUwcnB4O3RleHQtYWxpZ246IGNlbnRlcjtkaXNwbGF5OiBibG9jaztvdmVyZmxvdzogaGlkZGVuO31cclxuICAubm9jc3N7ZmxleC1zaHJpbms6IHVuc2V0O2ZsZXgtZGlyZWN0aW9uOiB1bnNldDt9IFxyXG48L3N0eWxlPlxyXG4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///39\n");

/***/ }),
/* 40 */
/*!**********************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/interopRequireDefault.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    "default": obj
  };
}
module.exports = _interopRequireDefault, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 41 */
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/regenerator/index.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 42);
// TODO(Babel 8): Remove this file.

var runtime = __webpack_require__(/*! ../helpers/regeneratorRuntime */ 43)();
module.exports = runtime;

// Copied from https://github.com/facebook/regenerator/blob/main/packages/runtime/runtime.js#L736=
try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  if ((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) === "object") {
    globalThis.regeneratorRuntime = runtime;
  } else {
    Function("r", "regeneratorRuntime = r")(runtime);
  }
}

/***/ }),
/* 42 */
/*!*******************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/typeof.js ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(o) {
  "@babel/helpers - typeof";

  return (module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports), _typeof(o);
}
module.exports = _typeof, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 43 */
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/regeneratorRuntime.js ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ 42)["default"];
function _regeneratorRuntime() {
  "use strict";

  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
  module.exports = _regeneratorRuntime = function _regeneratorRuntime() {
    return e;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports;
  var t,
    e = {},
    r = Object.prototype,
    n = r.hasOwnProperty,
    o = Object.defineProperty || function (t, e, r) {
      t[e] = r.value;
    },
    i = "function" == typeof Symbol ? Symbol : {},
    a = i.iterator || "@@iterator",
    c = i.asyncIterator || "@@asyncIterator",
    u = i.toStringTag || "@@toStringTag";
  function define(t, e, r) {
    return Object.defineProperty(t, e, {
      value: r,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), t[e];
  }
  try {
    define({}, "");
  } catch (t) {
    define = function define(t, e, r) {
      return t[e] = r;
    };
  }
  function wrap(t, e, r, n) {
    var i = e && e.prototype instanceof Generator ? e : Generator,
      a = Object.create(i.prototype),
      c = new Context(n || []);
    return o(a, "_invoke", {
      value: makeInvokeMethod(t, r, c)
    }), a;
  }
  function tryCatch(t, e, r) {
    try {
      return {
        type: "normal",
        arg: t.call(e, r)
      };
    } catch (t) {
      return {
        type: "throw",
        arg: t
      };
    }
  }
  e.wrap = wrap;
  var h = "suspendedStart",
    l = "suspendedYield",
    f = "executing",
    s = "completed",
    y = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  var p = {};
  define(p, a, function () {
    return this;
  });
  var d = Object.getPrototypeOf,
    v = d && d(d(values([])));
  v && v !== r && n.call(v, a) && (p = v);
  var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
  function defineIteratorMethods(t) {
    ["next", "throw", "return"].forEach(function (e) {
      define(t, e, function (t) {
        return this._invoke(e, t);
      });
    });
  }
  function AsyncIterator(t, e) {
    function invoke(r, o, i, a) {
      var c = tryCatch(t[r], t, o);
      if ("throw" !== c.type) {
        var u = c.arg,
          h = u.value;
        return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) {
          invoke("next", t, i, a);
        }, function (t) {
          invoke("throw", t, i, a);
        }) : e.resolve(h).then(function (t) {
          u.value = t, i(u);
        }, function (t) {
          return invoke("throw", t, i, a);
        });
      }
      a(c.arg);
    }
    var r;
    o(this, "_invoke", {
      value: function value(t, n) {
        function callInvokeWithMethodAndArg() {
          return new e(function (e, r) {
            invoke(t, n, e, r);
          });
        }
        return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
      }
    });
  }
  function makeInvokeMethod(e, r, n) {
    var o = h;
    return function (i, a) {
      if (o === f) throw Error("Generator is already running");
      if (o === s) {
        if ("throw" === i) throw a;
        return {
          value: t,
          done: !0
        };
      }
      for (n.method = i, n.arg = a;;) {
        var c = n.delegate;
        if (c) {
          var u = maybeInvokeDelegate(c, n);
          if (u) {
            if (u === y) continue;
            return u;
          }
        }
        if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) {
          if (o === h) throw o = s, n.arg;
          n.dispatchException(n.arg);
        } else "return" === n.method && n.abrupt("return", n.arg);
        o = f;
        var p = tryCatch(e, r, n);
        if ("normal" === p.type) {
          if (o = n.done ? s : l, p.arg === y) continue;
          return {
            value: p.arg,
            done: n.done
          };
        }
        "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
      }
    };
  }
  function maybeInvokeDelegate(e, r) {
    var n = r.method,
      o = e.iterator[n];
    if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y;
    var i = tryCatch(o, e.iterator, r.arg);
    if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
    var a = i.arg;
    return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y);
  }
  function pushTryEntry(t) {
    var e = {
      tryLoc: t[0]
    };
    1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
  }
  function resetTryEntry(t) {
    var e = t.completion || {};
    e.type = "normal", delete e.arg, t.completion = e;
  }
  function Context(t) {
    this.tryEntries = [{
      tryLoc: "root"
    }], t.forEach(pushTryEntry, this), this.reset(!0);
  }
  function values(e) {
    if (e || "" === e) {
      var r = e[a];
      if (r) return r.call(e);
      if ("function" == typeof e.next) return e;
      if (!isNaN(e.length)) {
        var o = -1,
          i = function next() {
            for (; ++o < e.length;) {
              if (n.call(e, o)) return next.value = e[o], next.done = !1, next;
            }
            return next.value = t, next.done = !0, next;
          };
        return i.next = i;
      }
    }
    throw new TypeError(_typeof(e) + " is not iterable");
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
    value: GeneratorFunctionPrototype,
    configurable: !0
  }), o(GeneratorFunctionPrototype, "constructor", {
    value: GeneratorFunction,
    configurable: !0
  }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) {
    var e = "function" == typeof t && t.constructor;
    return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
  }, e.mark = function (t) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
  }, e.awrap = function (t) {
    return {
      __await: t
    };
  }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () {
    return this;
  }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) {
    void 0 === i && (i = Promise);
    var a = new AsyncIterator(wrap(t, r, n, o), i);
    return e.isGeneratorFunction(r) ? a : a.next().then(function (t) {
      return t.done ? t.value : a.next();
    });
  }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () {
    return this;
  }), define(g, "toString", function () {
    return "[object Generator]";
  }), e.keys = function (t) {
    var e = Object(t),
      r = [];
    for (var n in e) {
      r.push(n);
    }
    return r.reverse(), function next() {
      for (; r.length;) {
        var t = r.pop();
        if (t in e) return next.value = t, next.done = !1, next;
      }
      return next.done = !0, next;
    };
  }, e.values = values, Context.prototype = {
    constructor: Context,
    reset: function reset(e) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) {
        "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t);
      }
    },
    stop: function stop() {
      this.done = !0;
      var t = this.tryEntries[0].completion;
      if ("throw" === t.type) throw t.arg;
      return this.rval;
    },
    dispatchException: function dispatchException(e) {
      if (this.done) throw e;
      var r = this;
      function handle(n, o) {
        return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
      }
      for (var o = this.tryEntries.length - 1; o >= 0; --o) {
        var i = this.tryEntries[o],
          a = i.completion;
        if ("root" === i.tryLoc) return handle("end");
        if (i.tryLoc <= this.prev) {
          var c = n.call(i, "catchLoc"),
            u = n.call(i, "finallyLoc");
          if (c && u) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          } else if (c) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
          } else {
            if (!u) throw Error("try statement without catch or finally");
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          }
        }
      }
    },
    abrupt: function abrupt(t, e) {
      for (var r = this.tryEntries.length - 1; r >= 0; --r) {
        var o = this.tryEntries[r];
        if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
          var i = o;
          break;
        }
      }
      i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
      var a = i ? i.completion : {};
      return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
    },
    complete: function complete(t, e) {
      if ("throw" === t.type) throw t.arg;
      return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
    },
    finish: function finish(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
      }
    },
    "catch": function _catch(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.tryLoc === t) {
          var n = r.completion;
          if ("throw" === n.type) {
            var o = n.arg;
            resetTryEntry(r);
          }
          return o;
        }
      }
      throw Error("illegal catch attempt");
    },
    delegateYield: function delegateYield(e, r, n) {
      return this.delegate = {
        iterator: values(e),
        resultName: r,
        nextLoc: n
      }, "next" === this.method && (this.arg = t), y;
    }
  }, e;
}
module.exports = _regeneratorRuntime, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 44 */
/*!*****************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/asyncToGenerator.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
  try {
    var info = gen[key](arg);
    var value = info.value;
  } catch (error) {
    reject(error);
    return;
  }
  if (info.done) {
    resolve(value);
  } else {
    Promise.resolve(value).then(_next, _throw);
  }
}
function _asyncToGenerator(fn) {
  return function () {
    var self = this,
      args = arguments;
    return new Promise(function (resolve, reject) {
      var gen = fn.apply(self, args);
      function _next(value) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
      }
      function _throw(err) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
      }
      _next(undefined);
    });
  };
}
module.exports = _asyncToGenerator, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),
/* 45 */
/*!***********************************************************************************************************!*\
  !*** D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?vue&type=style&index=0&lang=css&mpType=page ***!
  \***********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--10-oneOf-0-2!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!../../../../../Program Files/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./detail.nvue?vue&type=style&index=0&lang=css&mpType=page */ 46);
/* harmony import */ var _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_hbuilderx_packages_webpack_uni_nvue_loader_lib_style_js_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_1_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_10_oneOf_0_2_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_10_oneOf_0_3_Program_Files_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_detail_nvue_vue_type_style_index_0_lang_css_mpType_page__WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),
/* 46 */
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-hbuilderx/packages/webpack-uni-nvue-loader/lib/style.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-1!./node_modules/postcss-loader/src??ref--10-oneOf-0-2!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--10-oneOf-0-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!D:/peng/dd267/uniapp267/activity/shortvideo/detail.nvue?vue&type=style&index=0&lang=css&mpType=page ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = {
  "page-but-view": {
    "width": 100,
    "height": "145rpx",
    "position": "fixed",
    "bottom": 0,
    "alignItems": "flex-start",
    "justifyContent": "space-between",
    "flexDirection": "row",
    "paddingTop": "10rpx",
    "paddingRight": "10rpx",
    "paddingBottom": "0rpx",
    "paddingLeft": "10rpx",
    "zIndex": 5
  },
  "comment-rotation-view": {
    "position": "absolute",
    "zIndex": 4,
    "bottom": "160rpx",
    "left": "18rpx",
    "width": "380rpx",
    "height": "120rpx"
  },
  "count-main-info": {
    "position": "fixed",
    "left": "18rpx",
    "top": "18rpx",
    "zIndex": 9999,
    "width": "230rpx",
    "height": "80rpx",
    "borderRadius": "40rpx",
    "boxSizing": "border-box",
    "backgroundColor": "rgba(0,0,0,0.5)"
  },
  "count-main": {
    "position": "fixed",
    "left": "18rpx",
    "top": "260rpx",
    "zIndex": 9999,
    "width": "100rpx",
    "height": "100rpx",
    "options": 0.8
  },
  "circle2-r": {
    "width": "12rpx",
    "height": "12rpx",
    "position": "absolute",
    "top": 0,
    "left": 0,
    "borderRadius": 50,
    "options": 0.8
  },
  "page": {
    "position": "absolute",
    "width": "750rpx",
    "top": 0,
    "left": 0
  },
  "swiper": {
    "position": "absolute",
    "width": "750rpx",
    "top": 0,
    "left": 0
  },
  "video": {
    "position": "absolute",
    "width": "750rpx",
    "top": 0,
    "left": 0
  },
  "flex-row": {
    "display": "flex",
    "flexDirection": "row"
  },
  "goback": {
    "position": "absolute",
    "zIndex": 4,
    "top": "40",
    "left": "15",
    "width": "30",
    "height": "30",
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center"
  },
  "goback-img": {
    "width": "30",
    "height": "30"
  },
  "playbox": {
    "position": "absolute",
    "width": "750rpx",
    "height": 100,
    "flex": 1,
    "backgroundColor": "rgba(0,0,0,0.5)",
    "zIndex": 3
  },
  "playbox-img": {
    "position": "absolute",
    "top": 50,
    "left": 50,
    "width": "60rpx",
    "height": "60rpx",
    "marginLeft": "-30rpx",
    "marginTop": "-30rpx"
  },
  "video-right-pos": {
    "position": "absolute",
    "right": "26rpx",
    "top": 50,
    "zIndex": 4,
    "transform": "translateY(-50%)"
  },
  "logo": {
    "width": "90rpx",
    "height": "90rpx",
    "borderRadius": 50,
    "overflow": "hidden",
    "borderWidth": "4rpx",
    "borderStyle": "solid",
    "borderColor": "#FFFFFF",
    "backgroundImage": "linear-gradient(180deg, #FF2775 0%, #FF2F4B 100%)",
    "marginBottom": "40rpx"
  },
  "logo-img": {
    "width": "86rpx",
    "height": "86rpx",
    "borderRadius": 50
  },
  "viewnum-img": {
    "width": "72rpx",
    "height": "72rpx"
  },
  "viewnum-txt": {
    "fontSize": "24rpx",
    "color": "#ffffff",
    "textShadow": "0px 6px 12px rgba(0, 0, 0, 0.12)"
  },
  "likenum-img": {
    "width": "72rpx",
    "height": "72rpx"
  },
  "likenum-txt": {
    "fontSize": "24rpx",
    "color": "#ffffff",
    "textShadow": "0px 6px 12px rgba(0, 0, 0, 0.12)"
  },
  "commentnum-img": {
    "width": "72rpx",
    "height": "72rpx"
  },
  "commentnum-txt": {
    "fontSize": "24rpx",
    "color": "#ffffff",
    "textShadow": "0px 6px 12px rgba(0, 0, 0, 0.12)"
  },
  "sharenum-img": {
    "width": "72rpx",
    "height": "72rpx"
  },
  "sharenum-txt": {
    "fontSize": "24rpx",
    "color": "#ffffff",
    "textShadow": "0px 6px 12px rgba(0, 0, 0, 0.12)"
  },
  "linkurl": {
    "position": "absolute",
    "zIndex": 4,
    "bottom": "160rpx",
    "right": 0,
    "display": "flex",
    "flexDirection": "row",
    "alignItems": "center",
    "backgroundColor": "rgba(100,100,100,0.5)",
    "paddingTop": "10rpx",
    "paddingRight": 0,
    "paddingBottom": "10rpx",
    "paddingLeft": "20rpx",
    "borderTopLeftRadius": "30rpx",
    "borderTopRightRadius": 0,
    "borderBottomRightRadius": 0,
    "borderBottomLeftRadius": "30rpx"
  },
  "linkurl-img": {
    "width": "36rpx",
    "height": "36rpx"
  },
  "linkurl-txt": {
    "fontSize": "26rpx",
    "color": "#ffffff"
  },
  "bottomshadow": {
    "position": "absolute",
    "zIndex": 4,
    "bottom": 0,
    "left": 0,
    "width": 100,
    "height": "400rpx",
    "backgroundImage": "linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 100%)",
    "borderRadius": "10"
  },
  "cart": {
    "position": "absolute",
    "zIndex": 5,
    "bottom": "40rpx",
    "right": "50rpx",
    "width": "88rpx",
    "height": "88rpx"
  },
  "cart-img": {
    "width": "88rpx",
    "height": "88rpx"
  },
  "cart-txt": {
    "position": "absolute",
    "zIndex": 5,
    "bottom": "6rpx",
    "color": "#ffffff",
    "width": "88rpx",
    "textAlign": "center",
    "fontSize": "28rpx",
    "fontWeight": "bold"
  },
  "title": {
    "position": "absolute",
    "zIndex": 3,
    "bottom": "160rpx",
    "left": "30rpx",
    "width": "500rpx",
    "overflow": "hidden"
  },
  "title-txt": {
    "fontSize": "36rpx",
    "color": "#ffffff",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 1,
    "overflow": "hidden"
  },
  "description": {
    "position": "absolute",
    "zIndex": 3,
    "bottom": "60rpx",
    "left": "30rpx",
    "width": "500rpx",
    "overflow": "hidden"
  },
  "description-txt": {
    "fontSize": "28rpx",
    "height": "88rpx",
    "lineHeight": "44rpx",
    "color": "#ffffff",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 2,
    "overflow": "hidden"
  },
  "prodialog": {
    "width": "480rpx",
    "height": "190rpx",
    "position": "absolute",
    "bottom": "120rpx",
    "right": "10rpx",
    "zIndex": 5,
    "display": "flex"
  },
  "prodialog-bgimg": {
    "width": "480rpx",
    "height": "190rpx"
  },
  "prodialog-content": {
    "width": "470rpx",
    "display": "flex",
    "flexDirection": "row",
    "flex": 1,
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "position": "absolute",
    "bottom": "24rpx",
    "right": "10rpx"
  },
  "prodialog-content-img": {
    "width": "128rpx",
    "height": "128rpx",
    "borderRadius": "10rpx",
    "flexShrink": 0
  },
  "prodialog-content-info": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "paddingLeft": "20rpx"
  },
  "prodialog-content-name": {
    "color": "#212121",
    "fontSize": "28rpx",
    "height": "40rpx",
    "lineHeight": "40rpx",
    "fontWeight": "bold",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 1,
    "overflow": "hidden"
  },
  "prodialog-content-sales": {
    "color": "#999999",
    "fontSize": "24rpx",
    "height": "40rpx",
    "lineHeight": "40rpx"
  },
  "prodialog-content-price": {
    "color": "#FD4A46",
    "fontSize": "28rpx",
    "fontWeight": "bold",
    "height": "50rpx",
    "lineHeight": "50rpx"
  },
  "probox": {
    "width": "750rpx",
    "height": "700rpx",
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "backgroundColor": "#ffffff",
    "zIndex": 6,
    "position": "absolute"
  },
  "probox-replyshadow": {
    "position": "absolute",
    "zIndex": 7,
    "backgroundColor": "rgba(0,0,0,0.4)",
    "width": "750rpx",
    "flex": 1,
    "left": 0,
    "right": 0,
    "top": 0,
    "bottom": 0
  },
  "probox-close": {
    "position": "absolute",
    "top": "10rpx",
    "right": "10rpx",
    "zIndex": 7,
    "width": "50rpx",
    "height": "50rpx",
    "paddingTop": "10rpx",
    "paddingRight": "10rpx",
    "paddingBottom": "10rpx",
    "paddingLeft": "10rpx"
  },
  "probox_title": {
    "height": "60rpx",
    "lineHeight": "60rpx",
    "marginBottom": "20rpx",
    "display": "flex",
    "flexDirection": "row"
  },
  "probox_title-t1": {
    "fontSize": "28rpx",
    "color": "#000000",
    "fontWeight": "bold"
  },
  "probox_title-t2": {
    "fontSize": "28rpx",
    "color": "#000000",
    "fontWeight": "bold"
  },
  "probox_content": {
    "height": "580rpx",
    "display": "flex"
  },
  "probox_content-item": {
    "display": "flex",
    "flexDirection": "row",
    "flex": 1,
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "position": "relative"
  },
  "probox_content-item-img": {
    "width": "188rpx",
    "height": "188rpx",
    "borderRadius": "10rpx",
    "flexShrink": 0
  },
  "probox_content-item-info": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "paddingLeft": "20rpx"
  },
  "probox_content-item-name": {
    "color": "#212121",
    "fontSize": "28rpx",
    "height": "80rpx",
    "lineHeight": "40rpx",
    "fontWeight": "bold",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 2,
    "overflow": "hidden"
  },
  "probox_content-item-sales": {
    "color": "#999999",
    "fontSize": "24rpx",
    "height": "50rpx",
    "lineHeight": "50rpx"
  },
  "probox_content-item-price": {
    "color": "#FD4A46",
    "fontSize": "36rpx",
    "fontWeight": "bold",
    "height": "50rpx",
    "lineHeight": "50rpx"
  },
  "probox_content-item-btn": {
    "position": "absolute",
    "top": "140rpx",
    "right": "20rpx",
    "backgroundImage": "linear-gradient(-90deg, #FD4A46 0%, rgba(253, 74, 70, 0.76) 100%)",
    "borderRadius": "26",
    "width": "150rpx",
    "height": "54rpx",
    "display": "flex",
    "flexDirection": "row",
    "alignItems": "center",
    "justifyContent": "center"
  },
  "probox_content-item-btn-txt": {
    "color": "#FFFFFF",
    "fontSize": "24rpx",
    "fontWeight": "bold",
    "textAlign": "center"
  },
  "popupshare__content": {
    "position": "absolute",
    "bottom": 0,
    "left": 0,
    "right": 0,
    "zIndex": 999,
    "width": "750rpx",
    "height": "280rpx",
    "paddingTop": "20rpx",
    "paddingRight": 0,
    "paddingBottom": "20rpx",
    "paddingLeft": 0,
    "backgroundColor": "#ffffff",
    "display": "flex"
  },
  "popupshare__close2": {
    "position": "absolute",
    "top": "10rpx",
    "right": "10rpx",
    "zIndex": 1000,
    "width": "50rpx",
    "height": "50rpx",
    "paddingTop": "10rpx",
    "paddingRight": "10rpx",
    "paddingBottom": "10rpx",
    "paddingLeft": "10rpx"
  },
  "sharetypecontent": {
    "flex": 1,
    "width": "710rpx",
    "height": "250rpx",
    "marginTop": 0,
    "marginRight": "20rpx",
    "marginBottom": 0,
    "marginLeft": "20rpx",
    "display": "flex",
    "flexDirection": "row",
    "paddingTop": "50rpx",
    "paddingRight": "50rpx",
    "paddingBottom": "50rpx",
    "paddingLeft": "50rpx"
  },
  "sharetypecontent-f1": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "backgroundColor": "#ffffff",
    "fontSize": "24rpx",
    "borderWidth": 0,
    "borderStyle": "solid",
    "borderColor": "#000000"
  },
  "sharetypecontent-f1-img": {
    "width": "90rpx",
    "height": "90rpx",
    "paddingTop": 0,
    "paddingRight": 0,
    "paddingBottom": 0,
    "paddingLeft": 0,
    "marginTop": 0,
    "marginRight": 0,
    "marginBottom": 0,
    "marginLeft": 0
  },
  "sharetypecontent-f1-t1": {
    "fontSize": "24rpx",
    "color": "#111111",
    "height": "60rpx",
    "lineHeight": "60rpx"
  },
  "sharetypecontent-f2": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center"
  },
  "sharetypecontent-f2-img": {
    "width": "90rpx",
    "height": "90rpx"
  },
  "sharetypecontent-f2-t1": {
    "fontSize": "24rpx",
    "color": "#111111",
    "height": "60rpx",
    "lineHeight": "60rpx"
  },
  "posterDialog": {
    "position": "absolute",
    "zIndex": 99,
    "width": "750rpx",
    "height": "1200rpx",
    "top": "100rpx",
    "left": 0
  },
  "posterDialog-main": {
    "width": "670rpx",
    "height": "1100rpx",
    "marginTop": "60rpx",
    "marginRight": "40rpx",
    "marginBottom": "30rpx",
    "marginLeft": "40rpx",
    "backgroundColor": "#ffffff",
    "position": "relative",
    "borderRadius": "20rpx",
    "display": "flex"
  },
  "posterDialog-close": {
    "position": "absolute",
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "top": 0,
    "right": 0,
    "zIndex": 10
  },
  "posterDialog-img": {
    "width": "40rpx",
    "height": "40rpx"
  },
  "posterDialog-content": {
    "width": 100,
    "height": 100,
    "paddingTop": "70rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "30rpx",
    "paddingLeft": "20rpx",
    "color": "#333333",
    "fontSize": "30rpx",
    "textAlign": "center",
    "display": "flex"
  },
  "posterDialog-content-img": {
    "width": 100,
    "height": 100
  },
  "prodialog-close": {
    "width": "36rpx",
    "height": "36rpx",
    "paddingTop": "10rpx",
    "paddingRight": "10rpx",
    "paddingBottom": "10rpx",
    "paddingLeft": "10rpx",
    "position": "absolute",
    "top": "6rpx",
    "right": "14rpx",
    "zIndex": 9
  },
  "pinglun": {
    "width": "750rpx",
    "paddingTop": 0,
    "paddingRight": "20rpx",
    "paddingBottom": 0,
    "paddingLeft": "20rpx",
    "marginTop": 0,
    "marginBottom": 0,
    "display": "flex",
    "flexDirection": "row",
    "alignItems": "center",
    "position": "absolute",
    "bottom": 0,
    "left": 0,
    "right": 0,
    "height": "100rpx",
    "backgroundColor": "#ffffff",
    "zIndex": 8,
    "borderTopWidth": "1",
    "borderTopStyle": "solid",
    "borderTopColor": "#f7f7f7"
  },
  "pinglun-faceicon": {
    "width": "46rpx",
    "height": "46rpx",
    "marginLeft": "10rpx",
    "marginRight": "18rpx"
  },
  "pinglun-input": {
    "flex": 1,
    "color": "#000000",
    "fontSize": "32rpx",
    "paddingTop": 0,
    "paddingRight": 0,
    "paddingBottom": 0,
    "paddingLeft": 0,
    "lineHeight": "100rpx"
  },
  "pinglun-buybtn": {
    "marginLeft": "0.08rpx",
    "backgroundColor": "#FD4A46",
    "height": "60rpx",
    "lineHeight": "60rpx",
    "paddingTop": 0,
    "paddingRight": "30rpx",
    "paddingBottom": 0,
    "paddingLeft": "30rpx",
    "borderRadius": "6rpx"
  },
  "pinglun-buybtn-txt": {
    "color": "#ffffff",
    "fontSize": "28rpx",
    "height": "60rpx",
    "lineHeight": "60rpx"
  },
  "plbox": {
    "width": "750rpx",
    "height": "700rpx",
    "paddingTop": "20rpx",
    "paddingRight": "0rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "0rpx",
    "backgroundColor": "#ffffff",
    "zIndex": 6,
    "position": "absolute"
  },
  "plbox-replyshadow": {
    "position": "absolute",
    "zIndex": 7,
    "backgroundColor": "rgba(0,0,0,0.4)",
    "width": "750rpx",
    "flex": 1,
    "left": 0,
    "right": 0,
    "top": 0,
    "bottom": 0
  },
  "plbox-close": {
    "position": "absolute",
    "top": "10rpx",
    "right": "10rpx",
    "zIndex": 7,
    "width": "50rpx",
    "height": "50rpx",
    "paddingTop": "10rpx",
    "paddingRight": "10rpx",
    "paddingBottom": "10rpx",
    "paddingLeft": "10rpx"
  },
  "plbox_title": {
    "height": "60rpx",
    "lineHeight": "60rpx",
    "display": "flex",
    "flexDirection": "row",
    "paddingTop": "0rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "0rpx",
    "paddingLeft": "20rpx",
    "boxSizing": "border-box"
  },
  "plbox_titleTop": {
    "boxShadow": "0rpx 8rpx 7rpx -2rpx rgba(0, 0, 0, 0.1)"
  },
  "plbox_title-t1": {
    "fontSize": "28rpx",
    "color": "#000000",
    "fontWeight": "bold"
  },
  "plbox_title-t2": {
    "fontSize": "28rpx",
    "color": "#000000",
    "fontWeight": "bold"
  },
  "plbox_content": {
    "height": "500rpx",
    "display": "flex",
    "paddingTop": "0rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "0rpx",
    "paddingLeft": "20rpx"
  },
  "plbox_content-plcontent": {
    "display": "flex",
    "flexDirection": "row",
    "verticalAlign": "middle",
    "color": "#111111",
    "flexWrap": "wrap"
  },
  "plbox_content-plcontent-text": {
    "color": "#111111",
    "fontSize": "28rpx"
  },
  "plbox_content-plcontent-image": {
    "width": "44rpx",
    "height": "44rpx",
    "verticalAlign": "inherit"
  },
  "plbox_content-item": {
    "flex": 1,
    "marginBottom": "30rpx",
    "marginTop": "20rpx",
    "display": "flex",
    "flexDirection": "row"
  },
  "plbox_content-item-f1": {
    "width": "80rpx"
  },
  "plbox_content-item-f1-img": {
    "width": "60rpx",
    "height": "60rpx",
    "borderRadius": 50
  },
  "plbox_content-item-f2-t1": {
    "fontSize": "26rpx",
    "fontWeight": "500",
    "color": "#838383"
  },
  "plbox_content-item-f2-t2": {
    "color": "#000000",
    "fontSize": "28rpx",
    "marginTop": "15rpx",
    "marginRight": 0,
    "marginBottom": "15rpx",
    "marginLeft": 0,
    "lineHeight": "38rpx"
  },
  "plbox_content-item-f2-t3": {
    "display": "flex",
    "flexDirection": "row",
    "flex": 1,
    "marginTop": "10rpx",
    "paddingBottom": "30rpx",
    "borderBottomWidth": "1",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#ebebeb"
  },
  "plbox_content-item-f2-t3-x1": {
    "color": "#999999",
    "fontSize": "26rpx"
  },
  "plbox_content-item-f2-t3-x2": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "row"
  },
  "plbox_content-item-f2-pzan": {
    "display": "flex",
    "flexDirection": "row"
  },
  "plbox_content-item-f2-pzan-img": {
    "width": "32rpx",
    "height": "32rpx",
    "marginRight": "10rpx"
  },
  "plbox_content-item-f2-pzan-txt": {
    "fontSize": "28rpx",
    "color": "#666666"
  },
  "plbox_content-item-f2-phuifu": {
    "marginLeft": "6",
    "color": "#507DAF",
    "fontSize": "26rpx"
  },
  "plbox_content-relist": {
    "flex": 1,
    "backgroundColor": "#f5f5f5",
    "paddingTop": "20rpx",
    "paddingRight": "20rpx",
    "paddingBottom": "20rpx",
    "paddingLeft": "20rpx",
    "marginBottom": "20rpx",
    "marginTop": "10rpx",
    "borderRadius": "5rpx"
  },
  "plbox_content-relist-item2": {
    "fontSize": "24rpx",
    "marginBottom": "10rpx"
  },
  "plbox_content-relist-headimg": {
    "width": "45rpx",
    "height": "45rpx",
    "borderRadius": 50,
    "marginRight": "10rpx"
  },
  "plbox_content-relist-nickname": {
    "color": "#838383",
    "fontSize": "24rpx"
  },
  "plbox_content-relist-f2": {
    "marginTop": "10rpx"
  },
  "comment-nodata": {
    "color": "#666666",
    "fontSize": "26rpx"
  },
  "comment-nomore": {
    "flex": 1,
    "color": "#999999",
    "height": "60rpx",
    "lineHeight": "60rpx",
    "fontSize": "26rpx",
    "textAlign": "center"
  },
  "gbdesc": {
    "float": "right",
    "backgroundImage": "linear-gradient(-90deg, #FD4A46 0%, rgba(253, 74, 70, 0.76) 100%)",
    "overflow": "hidden",
    "borderRadius": "10rpx",
    "paddingTop": "0rpx",
    "paddingRight": "24rpx",
    "paddingBottom": "0rpx",
    "paddingLeft": "24rpx",
    "fontWeight": "500",
    "fontSize": "28rpx",
    "color": "#ffffff"
  },
  "gbshortdesc": {
    "marginTop": "14rpx",
    "color": "#323232",
    "fontWeight": "bold",
    "fontSize": "28rpx",
    "lineHeight": "36rpx",
    "marginBottom": "10rpx",
    "WebkitBoxOrient": "vertical",
    "WebkitLineClamp": 1,
    "overflow": "hidden",
    "height": "36rpx"
  },
  "bottombar": {
    "width": 100,
    "position": "fixed",
    "bottom": "0",
    "left": "0",
    "backgroundColor": "#ffffff",
    "height": "110rpx",
    "alignItems": "center",
    "boxSizing": "content-box"
  },
  "bottomshare": {
    "width": 100,
    "height": "150rpx",
    "position": "fixed",
    "bottom": 0,
    "color": "#000000",
    "backgroundColor": "#ffffff"
  },
  "bottomshare_item": {
    "width": 100,
    "lineHeight": "100rpx",
    "marginTop": "15rpx",
    "textAlign": "center",
    "overflow": "hidden",
    "textOverflow": "ellipsis",
    "whiteSpace": "nowrap",
    "marginRight": "10rpx",
    "marginBottom": "10rpx",
    "marginLeft": "10rpx",
    "paddingTop": "10rpx",
    "paddingRight": "10rpx",
    "paddingBottom": "10rpx",
    "paddingLeft": "10rpx",
    "borderRadius": "8rpx",
    "height": "120rpx",
    "boxShadow": "6rpx 6rpx 16rpx #ccc"
  },
  "bottomshare_headimg": {
    "width": "50rpx",
    "height": "50rpx",
    "overflow": "hidden",
    "borderWidth": "2rpx",
    "borderStyle": "solid",
    "borderColor": "#cccccc",
    "borderRadius": 50
  },
  "bottomshare_title": {
    "fontSize": "24rpx",
    "lineHeight": "50rpx",
    "textAlign": "center",
    "overflow": "hidden"
  },
  "nocss": {
    "flexShrink": "unset"
  },
  "@VERSION": 2
}

/***/ })
/******/ ]);