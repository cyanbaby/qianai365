(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["common/main"],{

/***/ 0:
/*!***********************************!*\
  !*** D:/web/李爽/qianai365/main.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, uni, createApp) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 11));
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 13));
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _App = _interopRequireDefault(__webpack_require__(/*! ./App */ 27));
var _androidPrivacy = _interopRequireDefault(__webpack_require__(/*! ./androidPrivacy.js */ 37));
var _uviewUi = _interopRequireDefault(__webpack_require__(/*! ./uni_modules/uview-ui */ 38));
var _vueJsonp = __webpack_require__(/*! vue-jsonp */ 160);
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
console.log('main.js');
_vue.default.use(_vueJsonp.VueJsonp);
_vue.default.use(_uviewUi.default);
_vue.default.config.productionTip = false;
_vue.default.mixin({
  onShareAppMessage: function onShareAppMessage() {
    return this._sharewx();
  },
  //滥用于营销、诱导等行为将会被打击https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/share-timeline.html
  // onShareTimeline:function(){
  // 	var sharewxdata = this._sharewx();
  // 	var query = (sharewxdata.path).split('?')[1]+'&seetype=circle';
  // 	return {
  // 		title: sharewxdata.title,
  // 		imageUrl: sharewxdata.imageUrl,
  // 		query: query
  // 	}
  // },
  onNavigationBarButtonTap: function onNavigationBarButtonTap(e) {
    console.log(e);
    var app = getApp();
    if (e.type == 'home') {
      var nowurl = app._url();
      if (nowurl.indexOf('/admin/') === 0) {
        app.goto('/admin/index/index', 'reLaunch');
      } else {
        app.goto(app.globalData.indexurl, 'reLaunch');
      }
    }
  },
  methods: {
    changeImageSrc: function changeImageSrc(src) {
      var app = getApp();
      var pre_url = app.globalData.pre_url;
      console.log(pre_url, src);

      // 修改图片地址
      return src;
    },
    goto: function goto(e) {
      getApp().goto(e.currentTarget.dataset.url, e.currentTarget.dataset.opentype);
    },
    goback: function goback() {
      getApp().goback();
    },
    getmenuindex: function getmenuindex(menuindex) {
      this.menuindex = menuindex;
    },
    loaded: function loaded(obj) {
      if (obj && obj.title && !obj.desc) obj.desc = obj.title;
      var that = this;
      uni.stopPullDownRefresh();
      var app = getApp();
      if (app.globalData.isinit == false) {
        app.get('ApiIndex/linked', {}, function () {
          that.isload = true;
          that._sharemp(obj);
        });
      } else {
        this.isload = true;
        this._sharemp(obj);
      }
    },
    getdata: function getdata() {
      var that = this;
      getApp().get('ApiIndex/linked', {}, function () {
        that.loaded();
      });
    },
    getplatform: function getplatform() {
      return getApp().globalData.platform;
    },
    _sharemp: function _sharemp(obj) {},
    _sharewx: function _sharewx(obj) {
      if (!obj) obj = {};
      var app = getApp();
      var pages = getCurrentPages(); //获取加载的页面
      var currentPage = pages[pages.length - 1]; //获取当前页面的对象
      var currenturl = '/' + (currentPage.route ? currentPage.route : currentPage.__route__); //当前页面url 
      var query = '';
      var opt = this.opt;
      if (this.opt && this.opt.id) {
        query += '?id=' + this.opt.id;
      } else if (this.opt && this.opt.cid) {
        query += '?cid=' + this.opt.cid;
      } else if (this.opt && this.opt.gid) {
        query += '?gid=' + this.opt.gid;
      } else if (this.opt && this.opt.bid) {
        query += '?bid=' + this.opt.bid;
      }
      var currentfullurl = currenturl + query;
      var sharelist = app.globalData.initdata.sharelist;
      if (sharelist) {
        for (var i = 0; i < sharelist.length; i++) {
          if (sharelist[i]['is_rootpath'] == 1 && sharelist[i]['indexurl'] == currenturl || !sharelist[i]['is_rootpath'] && sharelist[i]['indexurl'] == currentfullurl) {
            obj.title = sharelist[i].title;
            obj.desc = sharelist[i].desc;
            obj.pic = sharelist[i].pic;
            obj.link = sharelist[i].url;
          }
        }
      }
      //拼接推荐人参数
      var scene = [];
      if (obj.link) {
        var sharepath = obj.link;
        var scenes = '';
        if (obj.link.indexOf('pid') == -1) {
          if (app.globalData.mid) {
            scene.push('pid_' + app.globalData.mid);
            scenes = scene.join('-');
          }
        }
        if (sharepath && sharepath.indexOf('#') > 0) {
          sharepath = sharepath.split('#')[1];
        }
        if (scenes && obj.link.indexOf('scene') == -1) {
          if (obj.link && obj.link.indexOf('?') > 0) {
            sharepath = sharepath + "&scene=" + scenes + '&t=' + parseInt(new Date().getTime() / 1000);
          } else {
            sharepath = sharepath + "?scene=" + scenes + '&t=' + parseInt(new Date().getTime() / 1000);
          }
        }
      } else {
        //如果有指定页面 则跳指定,没有则为本页面
        if (obj.tolink) {
          var _scenes = '';
          if (obj.tolink.indexOf('pid') == -1) {
            if (app.globalData.mid) {
              scene.push('pid_' + app.globalData.mid);
              _scenes = scene.join('-');
            }
          }
          if (obj.tolink.indexOf('#') > 0) {
            sharepath = obj.tolink.split('#')[1];
          } else {
            sharepath = obj.tolink;
          }
          if (_scenes && obj.tolink.indexOf('scene') == -1) {
            if (obj.tolink.indexOf('?') > 0) {
              sharepath = sharepath + "&scene=" + _scenes + '&t=' + parseInt(new Date().getTime() / 1000);
            } else {
              sharepath = sharepath + "?scene=" + _scenes + '&t=' + parseInt(new Date().getTime() / 1000);
            }
          }
        } else {
          var sharepath = this.sharepath();
        }
      }
      console.log('sharepath', sharepath);
      if (obj.title) {
        var title = obj.title;
      } else {
        var title = app.globalData.initdata.name;
      }
      if (obj.pic) {
        var imgUrl = obj.pic;
      } else {
        var imgUrl = '';
      }
      typeof obj.callback == 'function' && obj.callback();
      return {
        title: title,
        path: sharepath,
        imageUrl: imgUrl
      };
    },
    sharepath: function sharepath() {
      var app = getApp();
      var opt = this.opt;
      var currentpath = '/' + (this.route ? this.route : this.__route__); //当前页面url

      var scene = [];
      for (var i in opt) {
        if (i != 'pid' && i != 'scene') {
          scene.push(i + '_' + opt[i]);
        }
      }
      console.log(app.globalData.mid);
      if (app.globalData.mid) {
        scene.push('pid_' + app.globalData.mid);
      }
      var scenes = scene.join('-');
      if (scenes) {
        currentpath = currentpath + "?scene=" + scenes + '&t=' + parseInt(new Date().getTime() / 1000);
      }
      return currentpath;
    },
    t: function t(text) {
      if (text == 'color1') {
        return getApp().globalData.initdata.color1;
      } else if (text == 'color2') {
        return getApp().globalData.initdata.color2;
      } else if (text == 'color1rgb') {
        var color1rgb = getApp().globalData.initdata.color1rgb;
        return color1rgb['red'] + ',' + color1rgb['green'] + ',' + color1rgb['blue'];
      } else if (text == 'color2rgb') {
        var color2rgb = getApp().globalData.initdata.color2rgb;
        return color2rgb['red'] + ',' + color2rgb['green'] + ',' + color2rgb['blue'];
      } else {
        return getApp().globalData.initdata.textset ? getApp().globalData.initdata.textset[text] ? getApp().globalData.initdata.textset[text] : text : text;
      }
    },
    inArray: function inArray(search, array) {
      for (var i in array) {
        if (array[i] == search) {
          return true;
        }
      }
      return false;
    },
    isNull: function isNull(param) {
      if (this.isObject(param)) {
        return this.isEmptyObject(param);
      }
      return param == undefined || param == "undefined" || param == null || param == "";
    },
    isEmpty: function isEmpty(list) {
      if (!list || list.length === 0) {
        return true;
      }
      if (this.isObject(list)) {
        return this.isEmptyObject(list);
      }
      return !list || list.length === 0 || list.length === 1 && (!list[0] || list[0].length === 0);
    },
    isEmptyObject: function isEmptyObject(obj) {
      return JSON.stringify(obj) === '{}';
    },
    isObject: function isObject(obj) {
      return (0, _typeof2.default)(obj) === 'object' && obj !== null;
    },
    dateFormat: function dateFormat(time, format) {
      if (format == undefined || format == "undefined" || format == null || format == "") format = 'Y-m-d H:i:s';
      var date = new Date();
      if (time != '' || time > 0) {
        date = new Date(time * 1000);
      }
      var Y = date.getFullYear();
      var m = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
      var d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
      var H = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
      var i = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
      var s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
      format = format.replace('Y', Y);
      format = format.replace('m', m);
      format = format.replace('d', d);
      format = format.replace('H', H);
      format = format.replace('i', i);
      format = format.replace('s', s);
      return format;
    },
    getDistance: function getDistance(lat1, lng1, lat2, lng2) {
      if (!lat1 || !lng1 || !lat2 || !lng2) return '';
      var rad1 = lat1 * Math.PI / 180.0;
      var rad2 = lat2 * Math.PI / 180.0;
      var a = rad1 - rad2;
      var b = lng1 * Math.PI / 180.0 - lng2 * Math.PI / 180.0;
      var r = 6378137;
      var juli = r * 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(a / 2), 2) + Math.cos(rad1) * Math.cos(rad2) * Math.pow(Math.sin(b / 2), 2)));
      juli = juli / 1000;
      juli = juli.toFixed(2);
      return juli;
    },
    showMap: function showMap(e) {
      var latitude = parseFloat(e.currentTarget.dataset.latitude);
      var longitude = parseFloat(e.currentTarget.dataset.longitude);
      var scale = e.currentTarget.dataset.scale ? parseInt(e.currentTarget.dataset.scale) : 13;
      var name = e.currentTarget.dataset.name;
      var address = e.currentTarget.dataset.address;
      uni.openLocation({
        latitude: latitude,
        longitude: longitude,
        name: name,
        address: address,
        scale: 13
      });
    },
    previewImage: function previewImage(e) {
      var imgurl = e.currentTarget.dataset.url;
      var imgurls = e.currentTarget.dataset.urls;
      if (!imgurls) imgurls = imgurl;
      if (!imgurls) return;
      if (typeof imgurls == 'string') imgurls = imgurls.split(',');
      uni.previewImage({
        current: imgurl,
        urls: imgurls
      });
    },
    copy: function copy(e) {
      uni.setClipboardData({
        data: e.currentTarget.dataset.text,
        success: function success() {
          getApp().error('复制成功');
        }
      });
    },
    subscribeMessage: function subscribeMessage(callback) {
      var app = getApp();
      var that = this;
      var tmplids = that.tmplids;
      if (tmplids && tmplids.length > 0) {
        uni.requestSubscribeMessage({
          tmplIds: tmplids,
          success: function success(res) {
            for (var i in tmplids) {
              if (res[tmplids[i]] == 'accept') {
                app.post('ApiIndex/subscribemessage', {
                  tmplid: tmplids[i]
                }, function () {});
              }
            }
            console.log(res);
            typeof callback == "function" && callback();
          },
          fail: function fail(res) {
            console.log(res);
            typeof callback == "function" && callback();
          }
        });
      } else {
        typeof callback == "function" && callback();
      }
    },
    shoukuan: function shoukuan(id) {
      var _this = this;
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
      var redirect_url = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
      //id=>数据表id type=>数据表名 redirect_url=>处理完成后要跳转的链接
      console.log('进入main.js方法');
      return new Promise(function (resolve, reject) {
        var that = _this;
        if (app.globalData.platform != 'wx' && app.globalData.platform != 'mp') {
          app.error('请在微信环境下操作');
          return;
        }
        that.loading = true;
        app.post('ApiMy/getwithdrawinfo', {
          id: id,
          type: type
        }, function (res) {
          that.loading = false;
          var detail = res.detail;
          var appinfo = res.appinfo;
          if (detail.platform != app.globalData.platform) {
            app.error('请在提现发起端操作收款');
            return;
          }
          if (app.globalData.platform == 'wx') {
            if (wx.canIUse('requestMerchantTransfer')) {
              wx.requestMerchantTransfer({
                mchId: appinfo.wxpay_mchid,
                appId: wx.getAccountInfoSync().miniProgram.appId,
                package: detail.wx_package_info,
                success: function success(res) {
                  // res.err_msg将在页面展示成功后返回应用时返回ok，并不代表付款成功
                  console.log('success:', res);
                  that.loading = true;
                  app.post('ApiMy/check_withdraw_result', {
                    id: id,
                    type: type
                  }, function (res) {
                    that.loading = false;
                    if (res.status == 1) {
                      if (redirect_url) {
                        setTimeout(function () {
                          app.goto(redirect_url);
                        }, 1000);
                      }
                      app.success(res.msg);
                      resolve(true);
                    } else {
                      app.error(res.msg);
                      if (redirect_url) {
                        setTimeout(function () {
                          app.goto(redirect_url);
                        }, 1000);
                      }
                      resolve(false);
                    }
                  });
                },
                fail: function fail(res) {
                  console.log('fail:', res);
                  if (redirect_url) {
                    setTimeout(function () {
                      app.goto(redirect_url);
                    }, 1000);
                  }
                  resolve(false);
                }
              });
            } else {
              app.error('你的微信版本过低，请更新至最新版本。');
              if (redirect_url) {
                setTimeout(function () {
                  app.goto(redirect_url);
                }, 1000);
              }
              resolve(false);
            }
          } else if (app.globalData.platform == 'mp') {
            var jweixin = __webpack_require__(/*! jweixin-module */ 161);
            console.log(jweixin);
            jweixin.ready(function () {
              jweixin.checkJsApi({
                jsApiList: ['requestMerchantTransfer'],
                success: function success(res) {
                  if (res.checkResult['requestMerchantTransfer']) {
                    WeixinJSBridge.invoke('requestMerchantTransfer', {
                      mchId: appinfo.wxpay_mchid,
                      appId: appinfo.appid,
                      package: detail.wx_package_info
                    }, function (res) {
                      if (res.err_msg === 'requestMerchantTransfer:ok') {
                        // res.err_msg将在页面展示成功后返回应用时返回success，并不代表付款成功
                        that.loading = true;
                        app.post('ApiMy/check_withdraw_result', {
                          id: id,
                          type: type
                        }, function (res) {
                          that.loading = false;
                          if (res.status == 1) {
                            if (redirect_url) {
                              setTimeout(function () {
                                app.goto(redirect_url);
                              }, 1000);
                            }
                            app.success(res.msg);
                            resolve(true);
                          } else {
                            app.error(res.msg);
                            if (redirect_url) {
                              setTimeout(function () {
                                app.goto(redirect_url);
                              }, 1000);
                            }
                            resolve(false);
                          }
                        });
                      } else {
                        if (redirect_url) {
                          app.goto(redirect_url);
                        }
                      }
                    });
                  } else {
                    alert('你的微信版本过低，请更新至最新版本。');
                    if (redirect_url) {
                      setTimeout(function () {
                        app.goto(redirect_url);
                      }, 1000);
                    }
                    resolve(false);
                  }
                }
              });
            });
          }
        });
      });
    }
  }
});
_App.default.mpType = 'app';
var app = new _vue.default(_objectSpread(_objectSpread({}, _App.default), {}, {
  store: _androidPrivacy.default
}));
createApp(app).$mount();
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createApp"]))

/***/ }),

/***/ 27:
/*!***********************************!*\
  !*** D:/web/李爽/qianai365/App.vue ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js& */ 28);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&lang=css& */ 34);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);
var render, staticRenderFns, recyclableRender, components
var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"],
  render,
  staticRenderFns,
  false,
  null,
  null,
  null,
  false,
  components,
  renderjs
)

component.options.__file = "App.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 28:
/*!************************************************************!*\
  !*** D:/web/李爽/qianai365/App.vue?vue&type=script&lang=js& ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./App.vue?vue&type=script&lang=js& */ 29);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 29:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/App.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni, wx) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 30));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 32));
var _default = {
  globalData: {
    pre_url: '',
    baseurl: '',
    session_id: '',
    aid: 0,
    mid: 0,
    pid: 0,
    needAuth: 0,
    platform: 'wx',
    platform2: '',
    isdouyin: 0,
    sysset: [],
    indexurl: '/pages/index/index',
    menudata: [],
    menu2data: [],
    currentIndex: -1,
    initdata: {},
    textset: [],
    isinit: false,
    socketOpen: false,
    socket_token: '',
    socketMsgQueue: [],
    socketConnecttimes: 0,
    socketInterval: null,
    scene: 0,
    unread: 0,
    homeNavigationCustom: 0,
    usercenterNavigationCustom: 0,
    businessindexNavigationCustom: 0,
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTextStyle: 'black',
    rewardedVideoAd: {},
    seetype: '',
    trid: 0,
    hide_home_button: 0,
    indextipstatus: false,
    qrcode: '',
    priceRate: 0,
    //价格倍率
    maidan_bid: 0,
    //买单页面商户id
    wcode: '',
    //活码参数
    regbid: 0,
    //商家推荐注册
    othermid: 0,
    //本系统其他平台用户ID
    wxregyqcode: 0,
    //微信注册邀请码
    tel_foreign: 0,
    //海外手机号0关闭1开启
    adset_rewardedVideoAd: null,
    //adset 激励视频
    h5ToWxTempParam: 0,
    //扫普通二维码打开小程序传参的数据id，可以是任何id，如：抽奖id，商品id，优惠券id等，不长期储存，在相应业务页面获取到后即可覆盖或销毁。
    choujiang_code: '',
    //扫普通二维码打开小程序抽奖页面传参的抽奖码code
    regsource: '' //注册来源，如海报邀请码
  },

  onLaunch: function onLaunch(options) {
    var extConfig = uni.getExtConfigSync ? uni.getExtConfigSync() : {};
    if (extConfig && extConfig.aid) {
      this.globalData.aid = extConfig.aid;
      this.globalData.pre_url = extConfig.baseurl;
      this.globalData.homeNavigationCustom = extConfig.homeNavigationCustom || 0;
      this.globalData.usercenterNavigationCustom = extConfig.usercenterNavigationCustom || 0;
      this.globalData.businessindexNavigationCustom = extConfig.businessindexNavigationCustom || 0;
      this.globalData.navigationBarBackgroundColor = extConfig.navigationBarBackgroundColor || '#ffffff';
      this.globalData.navigationBarTextStyle = extConfig.navigationBarTextStyle || 'black';
      this.globalData.hide_home_button = extConfig.hideHomeButton || 0;
    } else {
      var siteInfo = __webpack_require__(/*! ./siteinfo.js */ 33);
      this.globalData.aid = siteInfo.uniacid;
      this.globalData.pre_url = siteInfo.siteroot;
      //this.globalData.pre_url = '/api';
      this.globalData.homeNavigationCustom = siteInfo.homeNavigationCustom || 0;
      this.globalData.usercenterNavigationCustom = siteInfo.usercenterNavigationCustom || 0;
      this.globalData.businessindexNavigationCustom = siteInfo.businessindexNavigationCustom || 0;
      this.globalData.navigationBarBackgroundColor = siteInfo.navigationBarBackgroundColor || '#ffffff';
      this.globalData.navigationBarTextStyle = siteInfo.navigationBarTextStyle || 'black';
      this.globalData.hide_home_button = siteInfo.hideHomeButton || 0;
    }
    this.globalData.baseurl = this.globalData.pre_url + '/?s=/';
    this.globalData.session_id = uni.getStorageSync('session_id');
    var opts = this.getopts(options.query);
    if (opts && opts.pid) {
      this.globalData.pid = opts.pid;
      uni.setStorageSync('pid', this.globalData.pid);
    } else {
      //var pid = uni.getStorageSync('pid');
      //if (pid) this.globalData.pid = pid;
    }
    if (opts && opts.uid) {
      this.globalData.uid = opts.uid;
    }
    if (opts && opts.priceRate) {
      this.globalData.priceRate = opts.priceRate;
    }
    if (opts && opts.trid) {
      this.globalData.trid = opts.trid;
    }
    if (options && options.query && options.query.seetype) {
      this.globalData.seetype = options.query.seetype;
    } else {
      if (opts && opts.seetype) {
        this.globalData.seetype = opts.seetype;
      }
    }
    if (opts && opts.regbid) {
      this.globalData.regbid = opts.regbid;
    }
    if (opts && opts.wxregyqcode) {
      this.globalData.wxregyqcode = opts.wxregyqcode;
    }
    if (opts && opts.othermid) {
      this.globalData.othermid = opts.othermid;
      uni.setStorageSync('othermid', this.globalData.othermid);
    }
    if (opts && opts.ispr) {
      this.globalData.regsource = 'poster'; //标记来源为分享海报
    }

    this.globalData.platform = 'wx';
    this.checkUpdateVersion();
    console.log(this.globalData.platform);
    var app = this;
    uni.onSocketOpen(function (res) {
      app.globalData.socketOpen = true;
      for (var i = 0; i < app.globalData.socketMsgQueue.length; i++) {
        if (i != 0) return;
        app.sendSocketMessage(app.globalData.socketMsgQueue[i]);
      }
      app.globalData.socketMsgQueue = [];
    });
    uni.onSocketClose(function (res) {
      app.globalData.socketOpen = false;
      console.log('连接关闭');
      console.log(res);
    });
    uni.onSocketMessage(function (res) {
      console.log('收到服务器内容：' + res.data);
      try {
        var data = JSON.parse(res.data);
        var needpopup = true;
        var pages = getCurrentPages();
        var currentPage = pages[pages.length - 1];
        if (!currentPage) return;
        if (currentPage && currentPage.$vm.hasOwnProperty('receiveMessage')) {
          var rs = currentPage.$vm.receiveMessage(data);
          needpopup = !rs;
        }
        if (needpopup && (data.type == 'tokefu' || data.type == 'tokehu' || data.type == 'peisong' || data.type == 'notice')) {
          //需要弹窗提示
          app.get('ApiKefu/countS', {}, function (res) {
            uni.setStorageSync('unread', res.count);
          });
          currentPage.$vm.$refs.popmsg.open(data);
        }
      } catch (e) {}
    });
  },
  onShow: function onShow(options) {
    var that = this;
    console.log('onShow');
    console.log(options);
    console.log('---------xxxx');
    var opts = this.getopts(options.query);
    if (opts && opts.pid) {
      this.globalData.pid = opts.pid;
      uni.setStorageSync('pid', this.globalData.pid);
    }
    if (options && options.scene) {
      this.globalData.scene = options.scene;
      if (options.scene == 1154) {
        this.globalData.seetype = 'circle'; //查看类型为朋友圈
      }
      //识别小程序码
      if (options.scene == 1047 || options.scene == 1048 || options.scene == 1049) {
        this.globalData.regsource = 'poster'; //来源归类为分享海报
      }
    }
    //解析扫描普通二维码进入小程序的bid参数 start
    var qrcode_url = '';
    if (options && options.query && options.query.q) {
      console.log('微信扫码进入');
      qrcode_url = decodeURIComponent(options.query.q);
    }
    var maidan_bid = 0;
    var wcode = '';
    //二维码链接中解析bid参数
    var h5ToWxTempParam = 0;
    var choujiang_code = '';
    if (qrcode_url && qrcode_url.indexOf("?") > 0) {
      console.log(qrcode_url);
      var paraString = qrcode_url.substring(qrcode_url.indexOf("?") + 1, qrcode_url.length).split("&");
      console.log(paraString);
      var paraObj = {};
      for (var i = 0; i < paraString.length; i++) {
        var j = paraString[i];
        var key = j.substring(0, j.indexOf("=")).toLowerCase();
        if (key == 'bid') {
          maidan_bid = j.substring(j.indexOf("=") + 1, j.length);
        }
        if (key == 'a' && options.path == 'pagesA/w') {
          wcode = j.substring(j.indexOf("=") + 1, j.length);
        }
        if (key == 'id') {
          h5ToWxTempParam = j.substring(j.indexOf("=") + 1, j.length);
        }
        if (key == 'code') {
          choujiang_code = j.substring(j.indexOf("=") + 1, j.length);
        }
      }
    }
    if (wcode) {
      this.globalData.wcode = wcode;
    }
    if (maidan_bid) {
      this.globalData.maidan_bid = maidan_bid;
    }
    if (h5ToWxTempParam) {
      this.globalData.h5ToWxTempParam = h5ToWxTempParam;
    }
    if (choujiang_code) {
      this.globalData.choujiang_code = choujiang_code;
    }
    //解析扫描普通二维码进入小程序的bid参数 end

    // 分享卡片/订阅消息/扫码二维码/广告/朋友圈等场景才能调用getShareParams接口获取以下参数
    var sceneList = [1007, 1008, 1014, 1044, 1045, 1046, 1047, 1048, 1049, 1073, 1154, 1155];
    if (sceneList.includes(this.globalData.scene)) {
      console.log('---------00');
      try {
        var livePlayer = requirePlugin('live-player-plugin');
        console.log(livePlayer);
        console.log('---------11');
        livePlayer.getShareParams().then(function (res) {
          var custom_params = res.custom_params;
          console.log(custom_params);
          if (custom_params && custom_params.pid) {
            that.globalData.pid = custom_params.pid;
          }
        }).catch(function (err) {
          console.log('get share params err ', err);
        });
      } catch (e) {
        console.log('live-player-plugin err ', e);
      }
    }
    if (that.globalData.mid && that.globalData.socket_token) {
      var app = this;
      app.openSocket();
      /*
      app.sendSocketMessage({type: 'khinit',data: {aid: app.globalData.aid,mid: app.globalData.mid,platform:app.globalData.platform} });
      clearInterval(app.globalData.socketInterval);
      app.globalData.socketInterval = setInterval(function () {
      	app.sendSocketMessage({type: 'connect'});
      }, 25000);
      */
    }
  },

  methods: {
    isPhone: function isPhone(param) {
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      if (this.globalData.tel_foreign) {
        // 适用于国外手机号的通用的正则表达式
        var reg = /^\+?[0-9\s\-]{7,15}$/;
        return reg.test(param);
      }
      var regs = {
        1: /^(86|(\+86))?1[3-9]\d{9}$/,
        //手机号
        2: /^(\d{3,4}-)?\d{7,8}$/,
        //座机
        3: /^400[16789]?-?\d{3}-?\d{4}$/ //400电话
      };

      var regExp = regs[type];
      return regExp.test(param);
    },
    isIdCard: function isIdCard(param) {
      var regExp = /^(^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$)|(^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])((\d{4})|\d{3}[Xx])$)$/;
      return regExp.test(param);
    },
    getopts: function getopts(opt) {
      if (opt && opt.frompage) {
        var frompagepos = opt.frompage.indexOf('amp;');
        if (frompagepos > -1) {
          opt.frompage = opt.frompage.replace("amp;", "");
        }
      }
      if (opt && opt.scene) {
        var scene = opt.scene;
        var scenes = scene.split('-');
        //var opts = {};
        for (var i in scenes) {
          var thisscenes = scenes[i].split('_');
          opt[thisscenes[0]] = thisscenes[1];
        }
        return opt;
      } else {
        return opt;
      }
    },
    alert: function alert(content, confirmfun) {
      uni.showModal({
        title: '提示信息',
        showCancel: false,
        content: content.toString(),
        success: function success(res) {
          if (res.confirm) {
            typeof confirmfun == 'function' && confirmfun();
          }
        }
      });
    },
    confirm: function confirm(content, confirmfun, cancelfun) {
      uni.showModal({
        title: '操作确认',
        content: content.toString(),
        showCancel: true,
        success: function success(res) {
          if (res.confirm) {
            typeof confirmfun == 'function' && confirmfun();
          } else {
            typeof cancelfun == 'function' && cancelfun();
          }
        }
      });
    },
    success: function success(title, successfun) {
      if (undefined == title) title = '操作成功';
      var title = title.toString();
      uni.showToast({
        title: title,
        icon: title.length > 8 ? 'none' : 'success',
        success: function success(res) {
          typeof successfun == 'function' && successfun();
        }
      });
    },
    error: function error(title, duration) {
      if (title === false) {
        uni.hideToast();
      } else {
        if (this.isNull(duration)) duration = 2500;
        if (undefined == title) title = '操作失败';
        uni.showToast({
          title: title.toString(),
          icon: 'none',
          duration: duration
        });
      }
    },
    showLoading: function showLoading(title) {
      if (title === false) {
        uni.hideLoading();
      } else {
        if (undefined == title) title = '加载中';
        uni.showLoading({
          title: title.toString(),
          mask: true
        });
      }
    },
    inArray: function inArray(search, array) {
      for (var i in array) {
        if (array[i] == search) {
          return true;
        }
      }
      return false;
    },
    isNull: function isNull(e) {
      return e == undefined || e == "undefined" || e == null || e == "";
    },
    parseJSON: function parseJSON(e) {
      try {
        return JSON.parse(e);
      } catch (t) {
        return undefined;
      }
    },
    getparams: function getparams(url) {
      if (url.indexOf('?') === -1) return {};
      var query = url.split('?')[1];
      var vars = query.split("&");
      var params = {};
      for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split("=");
        params[pair[0]] = pair[1];
      }
      return params;
    },
    goto: function () {
      var _goto = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee(tourl, opentype) {
        var app, params, thispage, tablist, i, tourlArr, sendmid, jwd, finderUserName, _finderUserName, wifi_name, wifi_password, mv, urlpath, args, name, value, url, num, urlbase, str, arr, pages;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                console.log(tourl);
                console.log(opentype);
                console.log("goto...");
                app = this;
                params = app.getparams(tourl);
                if (!(params && params.reloadthispage == 1)) {
                  _context.next = 10;
                  break;
                }
                thispage = getCurrentPages().pop();
                thispage.$vm.opt = params;
                thispage.$vm.getdata();
                return _context.abrupt("return");
              case 10:
                if (app.isNull(opentype) && tourl) {
                  //var currentIndex = -1;
                  tablist = app.globalData.menudata['list'];
                  if (tablist) {
                    for (i = 0; i < tablist.length; i++) {
                      if (tablist[i]['pagePath'] == tourl) {
                        opentype = 'reLaunch';
                      }
                    }
                  }
                }
                if (tourl.indexOf('pages/') === 0) tourl = '/' + tourl;
                if (tourl.indexOf('/pages/commission/') === 0) tourl = tourl.replace('/pages/commission/', '/activity/commission/'); //2.4.2
                if (tourl.indexOf('/pages/sign/') === 0) tourl = tourl.replace('/pages/sign/', '/pagesExt/sign/'); //2.4.3
                if (tourl.indexOf('/pages/business/') === 0) tourl = tourl.replace('/pages/business/', '/pagesExt/business/'); //2.4.3
                if (tourl.indexOf('/pages/lipin/') === 0) tourl = tourl.replace('/pages/lipin/', '/pagesExt/lipin/'); //2.4.3
                if (tourl.indexOf('/pagesZ/order/') === 0) tourl = tourl.replace('/pagesZ/order/', '/pagesExt/order/'); //2.4.4
                if (tourl.indexOf('/pagesZ/coupon/') === 0) tourl = tourl.replace('/pagesZ/coupon/', '/pagesExt/coupon/'); //2.4.8
                if (tourl.indexOf('/pages/my/') === 0 && tourl.indexOf('/pages/my/usercenter') !== 0) tourl = tourl.replace('/pages/my/', '/pagesExt/my/'); //2.4.6
                if (tourl.indexOf('/activity/dscj/') === 0) tourl = tourl.replace('/activity/dscj/', '/pagesA/dscj/'); //2.5.1
                if (tourl.indexOf('/activity/hongbaoEveryday/') === 0) tourl = tourl.replace('/activity/hongbaoEveryday/', '/pagesA/hongbaoEveryday/'); //2.5.1
                if (tourl.indexOf('/activity/searchmember/') === 0) tourl = tourl.replace('/activity/searchmember/', '/pagesA/searchmember/'); //2.5.1
                if (tourl.indexOf('/pagesZ/money/') === 0) tourl = tourl.replace('/pagesZ/money/', '/pagesExt/money/'); //2.5.4
                if (tourl.indexOf('/pages/pay/') === 0) tourl = tourl.replace('/pages/pay/', '/pagesExt/pay/'); //2.5.4
                if (tourl.indexOf('/pages/article/') === 0) tourl = tourl.replace('/pages/article/', '/pagesExt/article/'); //2.5.5
                if (tourl.indexOf('/pages/form/') === 0) tourl = tourl.replace('/pages/form/', '/pagesA/form/'); //2.5.5
                if (tourl.indexOf('/admin/order/maidanlog') === 0) tourl = tourl.replace('/admin/order/maidanlog/', '/adminExt/order/maidanlog'); //2.5.5
                if (tourl.indexOf('/pagesZ/shop/buy') === 0) tourl = tourl.replace('/pagesZ/shop/buy', '/pagesB/shop/buy'); //2.5.9
                if (tourl.indexOf('/activity/express/') === 0) tourl = tourl.replace('/activity/express/', '/pagesB/express/'); //2.6.1
                if (tourl.indexOf('/activity/workorder/') === 0) tourl = tourl.replace('/activity/workorder/', '/pagesB/workorder/'); //2.6.1
                if (tourl.indexOf('/pagesZ/address/') === 0) tourl = tourl.replace('/pagesZ/address/', '/pagesB/address/'); //2.6.1
                if (tourl.indexOf('/pages/kefu/index') === 0) tourl = tourl.replace('/pages/kefu/index/', '/pagesB/kefu/index/'); //2.6.1
                if (tourl.indexOf('/pages/index/getpwd') === 0) tourl = tourl.replace('/pages/index/getpwd/', '/pagesB/index/getpwd/'); //2.6.1
                if (tourl.indexOf('/pages/maidan/') === 0) tourl = tourl.replace('/pages/maidan/', '/pagesB/maidan/'); //2.6.2
                if (tourl.indexOf('/pages/shop/') === 0) tourl = tourl.replace('/pages/shop/', '/pagesZ/shop/'); //2.6.2
                if (tourl.indexOf('/pagesZ/shop/commentlist') === 0) tourl = tourl.replace('/pagesZ/shop/commentlist', '/pagesB/shop/commentlist'); //2.6.2
                if (tourl.indexOf('/pagesZ/shop/classify2') === 0) tourl = tourl.replace('/pagesZ/shop/classify2', '/pagesB/shop/classify2'); //2.6.4
                if (tourl.indexOf('/activity/yuyue/') === 0) tourl = tourl.replace('/activity/yuyue/', '/yuyue/yuyue/'); //2.6.6
                if (tourl.indexOf('/activity/collage/') === 0) tourl = tourl.replace('/activity/collage/', '/pagesZ/collage/'); //2.6.6

                if (tourl.indexOf('[ID]') > 0) {
                  tourl = tourl.replace('[ID]', app.globalData.mid);
                }
                if (!(tourl.indexOf('[手机号]') > 0)) {
                  _context.next = 43;
                  break;
                }
                app.post('ApiMy/getmemberinfo', {}, function (res) {
                  tourl = tourl.replace('[手机号]', res.data.tel);
                  app.goto(tourl, opentype);
                });
                return _context.abrupt("return");
              case 43:
                if (!(app.globalData.platform == 'wx' && tourl.indexOf('https://work.weixin.qq.com/kfid/') === 0)) {
                  _context.next = 46;
                  break;
                }
                wx.openCustomerServiceChat({
                  extInfo: {
                    url: tourl
                  },
                  corpId: app.globalData.initdata.corpid,
                  success: function success(res) {},
                  fail: function fail(res) {
                    console.log('openCustomerServiceChat');
                    console.log(res);
                    app.alert(res.errCode + ' ' + res.errMsg);
                  }
                });
                return _context.abrupt("return");
              case 46:
                if (!(tourl == 'scan::')) {
                  _context.next = 54;
                  break;
                }
                if (!(app.globalData.platform == 'h5')) {
                  _context.next = 52;
                  break;
                }
                app.alert('请使用微信扫一扫功能扫码');
                return _context.abrupt("return");
              case 52:
                if (app.globalData.platform == 'mp') {} else {
                  uni.scanCode({
                    success: function success(res) {
                      console.log(res);
                      if (res.path) {
                        app.goto('/' + res.path);
                      } else {
                        var content = res.result;
                        app.goto(content);
                      }
                    }
                  });
                }
              case 53:
                return _context.abrupt("return");
              case 54:
                if (!(tourl == 'share::')) {
                  _context.next = 58;
                  break;
                }
                if (app.globalData.platform == 'h5' || app.globalData.platform == 'mp') {
                  app.error('点击右上角发送给好友或分享到朋友圈');
                }
                if (app.globalData.platform == 'app') {}
                return _context.abrupt("return");
              case 58:
                if (!(!tourl || tourl == 'contact::' || tourl == 'share::')) {
                  _context.next = 60;
                  break;
                }
                return _context.abrupt("return");
              case 60:
                if (!(tourl.indexOf('tel::') === 0)) {
                  _context.next = 64;
                  break;
                }
                //打电话

                tourl = tourl.slice(5);
                uni.makePhoneCall({
                  phoneNumber: tourl
                });
                return _context.abrupt("return");
              case 64:
                if (!(tourl.indexOf('tel:') === 0)) {
                  _context.next = 68;
                  break;
                }
                //打电话

                tourl = tourl.slice(4);
                uni.makePhoneCall({
                  phoneNumber: tourl
                });
                return _context.abrupt("return");
              case 68:
                if (tourl.indexOf('url::') === 0) {
                  //外部链接
                  //外部链接奖励
                  app.get('ApiIndex/getCustom', {
                    type: 'wurl_reward',
                    tourl: tourl
                  }, function (customs) {});
                  if (app.globalData.platform == 'h5' || app.globalData.platform == 'mp') {
                    location.href = tourl.slice(5);
                  } else {
                    tourl = '/pages/index/webView?url=' + encodeURIComponent(tourl.slice(5));
                  }
                }
                if (tourl.indexOf('https://') === 0 || tourl.indexOf('http://') === 0) {
                  //外部链接
                  //外部链接奖励
                  app.get('ApiIndex/getCustom', {
                    type: 'wurl_reward',
                    tourl: tourl
                  }, function (customs) {});
                  //判断外链参数
                  if (app.globalData.initdata) {
                    if (app.globalData.initdata.encryptparamtype == 1) {
                      tourl += (tourl.indexOf('?') > 0 ? '&' : '?') + 'dianda_aid=' + app.globalData.aid + '&dianda_mid=' + app.globalData.mid;
                    } else if (app.globalData.initdata.encryptparamtype == 2 && app.globalData.initdata.encryptparam) {
                      //加密参数「对接阶段保留明文」
                      tourl += (tourl.indexOf('?') > 0 ? '&' : '?') + 'dianda_aid=' + app.globalData.aid + '&dianda_mid=' + app.globalData.mid;
                      tourl += (tourl.indexOf('?') > 0 ? '&' : '?') + 'dianda=' + app.globalData.initdata.encryptparam;
                    }
                  }
                  //绑定公众号追加mid
                  if (tourl.indexOf('ApiMpBind/mpbind') > 0) {
                    tourl += '&mid=' + app.globalData.mid;
                  }
                  if (app.globalData.platform == 'h5' || app.globalData.platform == 'mp') {
                    location.href = tourl;
                  } else {
                    tourl = '/pages/index/webView?url=' + encodeURIComponent(tourl);
                  }
                }
                if (!(tourl.indexOf('miniProgram::') === 0)) {
                  _context.next = 78;
                  break;
                }
                //其他小程序
                tourl = tourl.slice(13);
                tourlArr = tourl.split('|'); //console.log(tourlArr)
                sendmid = false; //是否传递此平台用户ID
                if (tourlArr && tourlArr.length >= 1) {
                  for (i = 0; i < tourlArr.length; i++) {
                    if (tourlArr[i] == 'sendmid') {
                      sendmid = true;
                    }
                  }
                }
                params = {
                  tourl: tourl,
                  tourlArr: tourlArr
                };
                if (sendmid) {
                  app.post('ApiMy/getmemberinfo', {}, function (res) {
                    if (res.status == 1) {
                      params['sendmid'] = true;
                      params['othermid'] = res.data.id;
                      app.toMiniProgram(params);
                    } else {
                      app.alert('登录失败');
                    }
                  });
                } else {
                  app.toMiniProgram(params);
                }
                return _context.abrupt("return");
              case 78:
                if (tourl.indexOf('embeddedMiniProgram::') === 0) {
                  console.log('半屏小程序打开');
                  tourl = tourl.slice(21);
                  tourlArr = tourl.split('|');
                  console.log(tourlArr);
                  uni.openEmbeddedMiniProgram({
                    appId: tourlArr[0],
                    path: tourlArr[1] ? tourlArr[1] : '',
                    extraData: {},
                    success: function success(res) {
                      console.log('半屏小程序打开');
                    }
                  });
                }
                if (!(tourl == 'getmembercard::')) {
                  _context.next = 82;
                  break;
                }
                //领取会员卡
                app.post('ApiCoupon/getmembercardparam', {
                  card_id: ''
                }, function (res) {
                  if (res.status == 0) {
                    app.alert(res.msg);
                    return;
                  }
                  if (app.globalData.platform == 'wx') {
                    uni.navigateToMiniProgram({
                      appId: 'wxeb490c6f9b154ef9',
                      // 固定为此appid，不可改动
                      extraData: res.extraData,
                      // 包括encrypt_card_id outer_str biz三个字段，须从step3中获得的链接中获取参数
                      success: function success() {},
                      fail: function fail() {},
                      complete: function complete() {}
                    });
                  } else {
                    location.href = res.ret_url;
                  }
                });
                return _context.abrupt("return");
              case 82:
                if (!(tourl.indexOf('location::') === 0)) {
                  _context.next = 88;
                  break;
                }
                //坐标导航
                tourl = tourl.slice(10);
                tourlArr = tourl.split('|');
                jwd = tourlArr[1].split(',');
                uni.openLocation({
                  latitude: parseFloat(jwd[1]),
                  longitude: parseFloat(jwd[0]),
                  name: tourlArr[0],
                  //支付宝必填
                  address: tourlArr[0],
                  //支付宝必填
                  scale: 13,
                  fail: function fail(error) {
                    console.log(error);
                  }
                });
                return _context.abrupt("return");
              case 88:
                if (tourl.indexOf('plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin') === 0) {
                  //小程序直播 带参数
                  tourl = tourl + '&custom_params=' + encodeURIComponent(JSON.stringify({
                    pid: app.globalData.mid
                  }));
                }
                if (!(tourl.indexOf('copy::') === 0)) {
                  _context.next = 94;
                  break;
                }
                //复制
                tourl = tourl.slice(6);
                tourlArr = tourl.split('|');
                uni.setClipboardData({
                  data: tourlArr[0],
                  showToast: false,
                  success: function success() {
                    if (tourlArr[1]) app.alert(tourlArr[1]);else app.alert('复制成功');
                  },
                  fail: function fail(cres) {
                    console.log(cres);
                  }
                });
                return _context.abrupt("return");
              case 94:
                if (!(tourl.indexOf('rewardedVideoAd::') === 0)) {
                  _context.next = 100;
                  break;
                }
                console.log('rewardedVideoAd');
                tourl = tourl.slice(17);
                tourlArr = tourl.split('|');
                if (wx.createRewardedVideoAd) {
                  app.showLoading();
                  app.post('ApiRewardVideoAd/getunitid', {
                    hid: tourlArr[0]
                  }, function (postres) {
                    //app.showLoading(false);
                    if (postres.status == 0) {
                      app.alert(postres.msg);
                      return;
                    }
                    if (!app.globalData.rewardedVideoAd[postres.unitid]) {
                      app.globalData.rewardedVideoAd[postres.unitid] = wx.createRewardedVideoAd({
                        adUnitId: postres.unitid
                      });
                    }
                    var rewardedVideoAd = app.globalData.rewardedVideoAd[postres.unitid];
                    rewardedVideoAd.load().then(function () {
                      app.showLoading(false);
                      rewardedVideoAd.show();
                    }).catch(function (err) {
                      app.alert('加载失败');
                    });
                    rewardedVideoAd.onError(function (err) {
                      app.showLoading(false);
                      app.alert(err);
                      console.log('onError event emit', err);
                      rewardedVideoAd.offLoad();
                      rewardedVideoAd.offClose();
                    });
                    rewardedVideoAd.onClose(function (res) {
                      if (res && res.isEnded) {
                        //app.alert('播放结束 发放奖励');
                        app.post('ApiRewardVideoAd/givereward', {
                          hid: tourlArr[0]
                        }, function (res3) {
                          if (res3.status == 0) {
                            app.alert(res3.msg);
                          } else {
                            app.success(res3.msg);
                            if (res3.url) {
                              app.goto(res3.url, 'redirect');
                            }
                          }
                        });
                      } else {
                        console.log('播放中途退出，不下发奖励');
                      }
                      rewardedVideoAd.offLoad();
                      rewardedVideoAd.offClose();
                    });
                  });
                }
                return _context.abrupt("return", false);
              case 100:
                if (!(tourl.indexOf('sendsms::') === 0)) {
                  _context.next = 105;
                  break;
                }
                tourl = tourl.slice(9);
                tourlArr = tourl.split('|');
                wx.chooseContact({
                  success: function success(res) {
                    console.log(res);
                    if (res.phoneNumber) {
                      app.confirm('确定要给' + res.displayName + '(' + res.phoneNumber + ')发送短信吗?', function () {
                        app.showLoading();
                        app.post('ApiIndex/sendsmsurl', {
                          tel: res.phoneNumber,
                          tmpl: tourlArr[0],
                          link: tourlArr[1]
                        }, function (res2) {
                          app.showLoading(false);
                          if (res2.status == 0) {
                            app.alert(res2.msg);
                          } else {
                            app.success(res2.msg);
                          }
                        });
                      });
                      //app.alert('手机号:'+res.phoneNumber)
                    } else {
                      app.alert('未获取到手机号');
                    }
                  }
                });
                return _context.abrupt("return", false);
              case 105:
                if (tourl.indexOf('channelsUserProfile::') === 0) {
                  //console.log('视频号主页');
                  finderUserName = tourl.slice(21);
                  wx.openChannelsUserProfile({
                    finderUserName: finderUserName,
                    success: function success(res) {},
                    fail: function fail(res) {
                      console.log(res);
                      //app.alert(res.errno+res.errMsg)
                    }
                  });
                }

                if (tourl.indexOf('channelsLive::') === 0) {
                  //console.log('视频号直播');
                  _finderUserName = tourl.slice(14);
                  wx.openChannelsLive({
                    finderUserName: _finderUserName,
                    success: function success(res) {},
                    fail: function fail(res) {
                      console.log(res);
                      //app.alert(res.errno+res.errMsg)
                    }
                  });
                }

                if (tourl.indexOf('connectwifi::') === 0) {
                  //连接wifi
                  uni.getSystemInfo({
                    success: function success(res) {
                      console.log(res, 'xxxx');
                      var system = '';
                      // console.log("当前手机型号===>",res)
                      if (res.platform == 'android') {
                        system = parseInt(res.platform.substr(8));
                      }
                      if (res.platform == 'ios') {
                        system = parseInt(res.platform.substr(4));
                      }
                      if (res.platform == 'android' && system < 6) {
                        uni.showToast({
                          title: '手机版本不支持',
                          icon: 'none'
                        });
                        return;
                      }
                      if (res.platform == 'ios' && system < 11.2) {
                        uni.showToast({
                          title: '手机版本不支持',
                          icon: 'none'
                        });
                        return;
                      }
                    }
                  });
                  tourl = tourl.slice(13);
                  tourlArr = tourl.split('|');
                  wifi_name = tourlArr[0];
                  wifi_password = tourlArr[1];
                  app.showLoading('连接中');
                  if (app.globalData.platform == 'wx') {
                    uni.startWifi({
                      success: function success(res) {
                        console.log(res, '启动wifi');
                      },
                      fail: function fail(error) {
                        app.error();
                      }
                    });
                    uni.connectWifi({
                      SSID: wifi_name,
                      //Wi-Fi 设备名称
                      password: wifi_password,
                      //Wi-Fi 密码
                      success: function success(res) {
                        app.success('连接成功');
                      },
                      fail: function fail(error) {
                        console.log(error);
                        app.error('连接失败');
                      }
                    });
                  } else if (app.globalData.platform == 'alipay') {}
                }
                if (app.isNull(opentype)) {
                  mv = tourl.split("?");
                  urlpath = mv[0];
                  if (app.globalData.platform == 'h5' && urlpath == app._fullurl()) {
                    opentype = 'reLaunch';
                  } else {
                    opentype = 'navigate';
                  }
                }
                app.globalData.rewardedVideoAd = {};
                if (opentype == 'switchTab') {
                  args = new Object();
                  url = tourl; //跳转链接
                  num = url.indexOf("?");
                  if (num >= 0) {
                    urlbase = url.substr(0, num);
                    str = url.substr(num + 1); //取得所有参数
                    arr = str.split("&"); //各个参数放到数组里
                    for (i = 0; i < arr.length; i++) {
                      num = arr[i].indexOf("=");
                      if (num > 0) {
                        name = arr[i].substring(0, num);
                        value = arr[i].substr(num + 1);
                        args[name] = value;
                      }
                    }
                    uni.switchTab({
                      url: urlbase,
                      success: function success(e) {
                        var page = getCurrentPages().pop();
                        if (page == undefined || page == null) return;
                        page.onLoad(args);
                      }
                    });
                  } else {
                    uni.switchTab({
                      url: tourl
                    });
                  }
                } else if (opentype == 'redirect' || opentype == 'redirectTo') {
                  uni.redirectTo({
                    url: tourl
                  });
                } else if (opentype == 'reLaunch') {
                  uni.reLaunch({
                    url: tourl
                  });
                } else {
                  pages = getCurrentPages();
                  if (pages.length >= 10) {
                    uni.redirectTo({
                      url: tourl
                    });
                  } else {
                    uni.navigateTo({
                      url: tourl
                    });
                  }
                }
              case 111:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));
      function goto(_x, _x2) {
        return _goto.apply(this, arguments);
      }
      return goto;
    }(),
    toMiniProgram: function toMiniProgram() {
      var params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
        tourl: '',
        tourlArr: []
      };
      var app = this;
      var tourl = params && params['tourl'] || '';
      var tourlArr = params && params['tourlArr'] || [];
      if (tourlArr && tourlArr[1] && params && params['sendmid'] && params['othermid'] && params['othermid'] > 0) {
        var pos = tourlArr[1].indexOf('?');
        if (pos && pos > 0) {
          tourlArr[1] += '&othermid=' + params['othermid'];
        } else {
          tourlArr[1] += '?othermid=' + params['othermid'];
        }
      }
      if (app.globalData.platform == 'app') {} else {
        uni.navigateToMiniProgram({
          appId: tourlArr[0],
          path: tourlArr[1] ? tourlArr[1] : '',
          complete: function complete() {},
          success: function success() {
            if (tourlArr[3]) {
              app.post('ApiRewardVideoAd/givereward', {
                hid: tourlArr[3]
              }, function (res3) {
                if (res3.status == 0) {
                  //app.alert(res3.msg);
                } else {
                  app.success(res3.msg);
                  if (res3.url) {
                    app.goto(res3.url, 'redirect');
                  }
                }
              });
            }
          }
        });
      }
    },
    goback: function goback(isreload) {
      var app = this;
      var pages = getCurrentPages();
      if (isreload && pages.length > 1) {
        var prePage = pages[pages.length - 2];
        prePage.$vm.getdata();
      }
      if (pages.length == 1) {
        app.goto(app.globalData.indexurl, 'reLaunch');
      } else {
        uni.navigateBack({
          fail: function fail() {
            app.goto(app.globalData.indexurl, 'reLaunch');
          }
        });
      }
    },
    post: function post(url, param, callback) {
      this.request('POST', url, param, callback);
    },
    get: function get(url, param, callback) {
      this.request('GET', url, param, callback);
    },
    request: function request(method, url, param, callback) {
      var oldurl = url;
      var app = this;
      if (url.substring(0, 8) != 'https://') {
        url = app.globalData.baseurl + url;
        url += (url.indexOf('?') > 0 ? '&' : '?') + 'aid=' + app.globalData.aid + '&platform=' + app.globalData.platform + '&session_id=' + app.globalData.session_id + '&pid=' + app.globalData.pid;
        if (app.globalData.isdouyin == 1) {
          url += '&isdouyin=1';
        }
        if (!app.globalData.isinit) {
          url += '&needinit=1';
          if (app.globalData.uid) url += '&uid=' + app.globalData.uid;
        }
        if (app.globalData.seetype) {
          url += '&seetype=' + app.globalData.seetype;
        }
        if (app.globalData.scene) {
          url += '&scene=' + app.globalData.scene;
        }
        if (app.globalData.priceRate) {
          url += '&priceRate=' + app.globalData.priceRate;
        }
      }
      uni.request({
        url: url,
        //仅为示例，并非真实的接口地址
        data: param,
        method: method,
        success: function success(res) {
          app.setinitdata(res);
          if (res.data && res.data.status == -1) {
            //跳转登录页
            if (res.data.data) {
              if (res.data.data.pid && res.data.data.pid > 0) {
                app.globalData.pid = res.data.data.pid;
                uni.setStorageSync('pid', res.data.data.pid);
              }
            }
            app.showLoading(false);
            if (app.globalData.initdata.logintype.length == 0 && app.inArray(app.globalData.platform, ['wx', 'mp', 'baidu', 'qq', 'toutiao', 'alipay'])) return;
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            var frompage = '';
            var nowurl = app._url();
            var opentype = 'reLaunch';
            if (app.globalData.platform == 'baidu') {
              if (nowurl == '/pages/my/usercenter') {
                opentype = 'redirect';
              } else {
                opentype = 'navigate';
              }
            }
            if (nowurl != '/pages/index/login' && nowurl != '/pages/index/reg' && nowurl != '/pages/index/getpwd') {
              var frompage = encodeURIComponent(app._fullurl());
            }
            if (res.data.authlogin == 1 || res.data.authlogin == 2) {
              app.authlogin(function (res2) {
                if (res2.status == 1) {
                  if (res2.msg) app.success(res2.msg);
                  currentPage.$vm.getdata();
                } else if (res2.status == 2) {
                  app.goto('/pages/index/login?frompage=' + frompage + '&logintype=4&login_bind=1', opentype);
                } else {
                  console.log(res2);
                  app.goto('/pages/index/login?frompage=' + frompage, opentype);
                }
              }, {
                authlogin: res.data.authlogin,
                ali_appid: res.data.ali_appid
              });
            } else {
              app.goto('/pages/index/login?frompage=' + frompage, opentype);
              return;
            }
          } else if (res.data && res.data.status == -10) {
            //跳转管理员登录
            app.showLoading(false);
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            //管理员登录
            app.goto('/admin/index/login', 'redirect');
          } else if (res.data && res.data.status == -2) {
            //公众号或h5跳转
            app.showLoading(false);
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            //跳转
            location.href = res.data.url;
          } else if (res.data && res.data.status == -3) {
            //跳转到指定页
            app.showLoading(false);
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            //跳转
            app.goto(res.data.url, 'redirect');
          } else if (res.data && res.data.status == -4) {
            //弹窗提示并跳转到指定页
            app.showLoading(false);
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            // 判断是否为手机后台商品编辑页面，带有上一页的筛选参数
            if (currentPage.route == 'admin/product/edit') {
              var cids = currentPage.options.cids;
              //弹出提示
              app.alert(res.data.msg, function () {
                if (res.data.url) {
                  var _url = res.data.url + '?cids=' + cids;
                  app.goto(_url, 'redirect');
                }
              });
            } else {
              //弹出提示
              app.alert(res.data.msg, function () {
                if (res.data.url) {
                  app.goto(res.data.url, 'redirect');
                }
              });
            }
          } else if (res.data && res.data.status == -5) {
            //弹窗提示并跳转上一页
            app.showLoading(false);
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            //弹出提示
            app.alert(res.data.msg, function () {
              uni.navigateBack({
                delta: 1
              });
            });
          } else if (res.data && res.data.status == -6) {
            //弹窗提示并跳转上一页
            app.showLoading(false);
            var pages = getCurrentPages();
            var currentPage = pages[pages.length - 1];
            currentPage.$vm.loading = false;
            app.alert(res.data.msg, function (frompage) {
              var frompage = '/pages/my/usercenter';
              app.goto('/pages/index/login?frompage=' + frompage + '&logintype=5&checknickname=1', 'reLaunch');
            });
          } else {
            typeof callback == "function" && callback(res.data);
          }
        },
        fail: function fail(res) {
          try {
            if (oldurl != 'ApiIndex/linked') {
              if (res.errMsg != 'request:fail timeout') {
                console.log(res);
                //app.alert('请求失败：' + JSON.stringify(res));
              }
            }
          } catch (e) {}
        }
      });
    },
    baselogin: function baselogin(callback) {
      console.log('baselogin');
      var app = this;
      if (app.globalData.platform == 'wx') {
        wx.login({
          success: function success(res1) {
            var code = res1.code;
            app.post('ApiIndex/wxbaselogin', {
              code: code,
              pid: app.globalData.pid
            }, function (res) {
              typeof callback == "function" && callback(res);
            });
          }
        });
      } else if (app.globalData.platform == 'baidu') {} else if (app.globalData.platform == 'qq') {} else if (app.globalData.platform == 'toutiao') {} else if (app.globalData.platform == 'alipay') {} else if (app.globalData.platform == 'mp') {}
    },
    authlogin: function authlogin(callback, params) {
      var app = this;
      var authlogin = 0;
      if (params && params.authlogin) {
        authlogin = params.authlogin;
      }
      if (app.globalData.platform == 'wx') {
        if (authlogin == 1 || authlogin == 2) {
          wx.login({
            success: function success(res1) {
              var code = res1.code;
              app.post('ApiIndex/wxlogin', {
                code: code,
                authlogin: authlogin,
                pid: app.globalData.pid,
                yqcode: !params ? '' : params.yqcode,
                regbid: app.globalData.regbid,
                regsource: app.globalData.regsource
              }, function (res) {
                typeof callback == "function" && callback(res);
              });
            }
          });
        } else {
          wx.getUserProfile({
            lang: 'zh_CN',
            desc: '用于展示头像昵称',
            success: function success(res2) {
              console.log(res2);
              var userinfo = res2.userInfo;
              wx.login({
                success: function success(res1) {
                  var code = res1.code;
                  app.post('ApiIndex/wxlogin', {
                    code: code,
                    userinfo: userinfo,
                    pid: app.globalData.pid,
                    yqcode: !params ? '' : params.yqcode,
                    regbid: app.globalData.regbid,
                    regsource: app.globalData.regsource
                  }, function (res) {
                    typeof callback == "function" && callback(res);
                  });
                }
              });
            },
            fail: function fail(res2) {
              console.log(res2);
              if (res2.errMsg == 'getUserProfile:fail auth deny') {} else {
                typeof callback == "function" && callback({
                  status: 0,
                  msg: res2.errMsg
                });
              }
            }
          });
        }
      } else if (app.globalData.platform == 'mp' || app.globalData.platform == 'h5') {} else if (app.globalData.platform == 'app') {} else if (app.globalData.platform == 'baidu') {} else if (app.globalData.platform == 'qq') {} else if (app.globalData.platform == 'toutiao') {} else if (app.globalData.platform == 'alipay') {}
    },
    setinitdata: function setinitdata(res) {
      var app = this;
      var oldmid = app.globalData.mid;
      if (res && res.data && (res.data.mid || res.data.mid === 0) && app.globalData.mid != res.data.mid) {
        app.globalData.mid = res.data.mid;
        if (res.data.session_id) {
          uni.setStorageSync('session_id', res.data.session_id);
          app.globalData.session_id = res.data.session_id;
        }
        if (app.globalData.mid) {
          app.globalData.socket_token = res.data.socket_token;
          app.openSocket();
          uni.removeStorageSync('pid');
        }
      }
      if (res && res.data && res.data._initdata) {
        app.globalData.isinit = true;
        res.data._initdata.pre_url = app.globalData.pre_url;
        app.globalData.initdata = res.data._initdata;
        app.globalData.mid = res.data._initdata.mid;
        app.globalData.isdouyin = res.data._initdata.isdouyin;
        uni.setStorageSync('session_id', res.data._initdata.session_id);
        app.globalData.session_id = res.data._initdata.session_id;
        if (res.data._initdata.copyinfo) {
          console.log(res.data._initdata.copyinfo);
          app.copy(res.data._initdata.copyinfo);
        }
        app.globalData.tel_foreign = res.data._initdata.tel_foreign || 0;
        if (app.globalData.platform == 'mp') {}
        if (app.globalData.mid) {
          app.globalData.socket_token = res.data.socket_token;
          app.openSocket();
          uni.removeStorageSync('pid');
        }
        if (!app.globalData.mid && app.globalData.initdata.logintype.length == 0) {
          app.baselogin(function (res2) {
            var pages = getCurrentPages(); //获取加载的页面
            var currentPage = pages[pages.length - 1]; //获取当前页面的对象
            var url = '/' + (currentPage.route ? currentPage.route : currentPage.__route__); //当前页面url 
            if (url == '/pages/index/login') {
              if (app.globalData.platform == 'baidu') {
                var opts = currentPage.options;
              } else {
                var opts = currentPage.$vm.opt;
              }
              console.log(opts);
              if (opts && opts.frompage) {
                app.goto(decodeURIComponent(opts.frompage), 'redirect');
              } else {
                app.goto('/pages/my/usercenter', 'redirect');
              }
            } else {
              currentPage.$vm.getdata();
            }
          });
        }
      } else {
        app.globalData.isinit = false;
      }
      if (app.globalData.mid && app.globalData.mid != oldmid) {
        if (app.globalData.platform == 'wx') {
          wx.login({
            success: function success(res) {
              if (res.code) {
                app.post('ApiIndex/setwxopenid', {
                  code: res.code
                }, function () {});
              }
            }
          });
        } else if (app.globalData.platform == 'alipay') {} else if (app.globalData.platform == 'baidu') {} else if (app.globalData.platform == 'toutiao') {}
      }
    },
    //启用socket连接
    openSocket: function openSocket() {
      console.log('openSocket');
      var app = this;
      // 如果已经连接，先不要重复连接
      if (app.globalData.socketOpen) {
        console.log('WebSocket已连接，不需要重新连接');
        return;
      }
      app.globalData.socketOpen = false;
      uni.closeSocket();
      uni.connectSocket({
        url: app.globalData.pre_url.replace('https://', "wss://") + '/wss'
      });
      app.sendSocketMessage({
        type: 'khinit',
        data: {
          aid: app.globalData.aid,
          mid: app.globalData.mid,
          platform: app.globalData.platform
        }
      });
      clearInterval(app.globalData.socketInterval);
      app.globalData.socketInterval = setInterval(function () {
        app.sendSocketMessage({
          type: 'connect'
        });
      }, 25000);
    },
    sendSocketMessage: function sendSocketMessage(msg) {
      var app = this;
      if (!msg.token) msg.token = this.globalData.socket_token;
      if (app.globalData.socketOpen) {
        console.log(msg);
        uni.sendSocketMessage({
          data: JSON.stringify(msg),
          fail: function fail(res) {
            console.log(res);
            console.log('发送失败');
            if (app.globalData.socketConnecttimes < 1) {
              app.globalData.socketConnecttimes++;
              app.globalData.socketMsgQueue.push(msg);
              console.log('openSocket 重连');
              app.openSocket();
            }
          },
          success: function success() {
            console.log('发送成功');
            app.globalData.socketConnecttimes = 0;
          }
        });
      } else {
        this.globalData.socketMsgQueue.push(msg);
      }
    },
    chooseImage: function () {
      var _chooseImage = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2(callback, count) {
        var otherParam,
          app,
          _args2 = arguments;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                otherParam = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : 0;
                app = this;
                uni.chooseImage({
                  count: count || 1,
                  sizeType: ['original', 'compressed'],
                  sourceType: ['album', 'camera'],
                  success: function success(res) {
                    var tempFilePaths = res.tempFilePaths,
                      imageUrls = [];
                    var uploadednum = 0;
                    for (var i = 0; i < tempFilePaths.length; i++) {
                      imageUrls.push('');
                      app.showLoading('上传中');
                      uni.uploadFile({
                        url: app.globalData.baseurl + 'ApiImageupload/uploadImg/aid/' + app.globalData.aid + '/platform/' + app.globalData.platform + '/session_id/' + app.globalData.session_id + '/sortnum/' + i + '/other_param/' + otherParam,
                        filePath: tempFilePaths[i],
                        name: 'file',
                        success: function success(res) {
                          app.showLoading(false);
                          if (typeof res.data == 'string') {
                            //兼容微信小程序
                            var data = JSON.parse(res.data);
                          } else {
                            //兼容百度小程序
                            var data = res.data;
                          }
                          if (data.status == 1) {
                            uploadednum++;
                            imageUrls[parseInt(data.sortnum)] = data.url;
                            if (uploadednum == tempFilePaths.length) {
                              //console.log(imageUrls);
                              typeof callback == 'function' && callback(imageUrls);
                            }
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
                  },
                  fail: function fail(res) {//alert(res.errMsg);
                  }
                });
              case 3:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));
      function chooseImage(_x3, _x4) {
        return _chooseImage.apply(this, arguments);
      }
      return chooseImage;
    }(),
    chooseFile: function () {
      var _chooseFile = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3(callback, count) {
        var app, up_url;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                app = this;
                up_url = app.globalData.baseurl + 'ApiImageupload/uploadImg/aid/' + app.globalData.aid + '/platform/' + app.globalData.platform + '/session_id/' + app.globalData.session_id;
                wx.chooseMessageFile({
                  count: 1,
                  type: 'file',
                  success: function success(res) {
                    var tempFilePaths = res.tempFiles;
                    console.log(tempFilePaths);
                    app.showLoading('上传中');
                    uni.uploadFile({
                      url: up_url,
                      filePath: tempFilePaths[0]['path'],
                      name: 'file',
                      success: function success(res) {
                        app.showLoading(false);
                        var data = JSON.parse(res.data);
                        if (data.status == 1) {
                          typeof callback == 'function' && callback(data.url);
                        } else {
                          app.alert(data.msg);
                        }
                      },
                      fail: function fail(res) {
                        app.showLoading(false);
                        app.alert(res.errMsg);
                      }
                    });
                    //}
                  },
                  complete: function complete(res) {
                    console.log(res);
                  }
                });
              case 3:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));
      function chooseFile(_x5, _x6) {
        return _chooseFile.apply(this, arguments);
      }
      return chooseFile;
    }(),
    // distance 距离为m
    getMapZoom: function getMapZoom(distance) {
      var zoom = 10;
      distance = Number(distance);
      if (0 <= distance && distance <= 25) {
        zoom = 16;
        return zoom;
      } else if (25 < distance && distance <= 50) {
        zoom = 16;
        return zoom;
      } else if (50 < distance && distance <= 100) {
        zoom = 16;
        return zoom;
      } else if (100 < distance && distance <= 200) {
        zoom = 15;
        return zoom;
      } else if (200 < distance && distance <= 500) {
        zoom = 15;
        return zoom;
      } else if (500 < distance && distance <= 1000) {
        zoom = 15;
        return zoom;
      } else if (1000 < distance && distance <= 2000) {
        zoom = 13;
        return zoom;
      } else if (2000 < distance && distance <= 5000) {
        zoom = 13;
        return zoom;
      } else if (5000 < distance && distance <= 10000) {
        zoom = 11;
        return zoom;
      } else if (10000 < distance && distance <= 20000) {
        zoom = 10;
        return zoom;
      } else if (20000 < distance && distance <= 30000) {
        zoom = 9;
        return zoom;
      } else if (30000 < distance && distance <= 50000) {
        zoom = 9;
        return zoom;
      } else if (50000 < distance && distance <= 100000) {
        zoom = 8;
        return zoom;
      } else if (100000 < distance && distance <= 200000) {
        zoom = 7;
        return zoom;
      } else if (200000 < distance && distance <= 400000) {
        zoom = 6;
        return zoom;
      } else if (400000 < distance && distance <= 1000000) {
        zoom = 5;
        return zoom;
      }
      return 10;
    },
    getLocation: function () {
      var _getLocation = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4(callback1, callback2) {
        var that;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                that = this;
                if (this.globalData.platform == 'mp') {} else if (this.globalData.platform == 'alipay') {} else {
                  uni.getLocation({
                    type: 'gcj02',
                    success: function success(res) {
                      that.setCache('getLocationCatch', res);
                      typeof callback1 == 'function' && callback1(res);
                    },
                    fail: function fail(res) {
                      var locationCatch = that.getCache('getLocationCatch');
                      if (locationCatch) {
                        typeof callback1 == 'function' && callback1(locationCatch);
                      } else {
                        typeof callback2 == 'function' && callback2(res);
                      }
                      var showModalTitle = '';
                      if (res.errMsg == 'getLocation:fail auth deny' || res.errMsg == 'getLocation:fail:auth denied' || res.errMsg == 'getLocation:fail authorize no response') {
                        // 用户取消定位
                      } else if (res.errMsg == 'getLocation:fail system permission denied' || res.errMsg == 'getLocation:fail:system permission denied' || res.errMsg == 'getLocation:fail:ERROR_NOCELL&WIFI_LOCATIONSWITCHOFF') {
                        showModalTitle = '请在系统设置中打开定位服务';
                      } else if (res.errMsg == 'getLocation:fail:ERROR_NETWORK') {
                        showModalTitle = '获取位置信息失败，网络异常';
                      } else if (res.errMsg == 'getLocation:fail:timeout') {
                        showModalTitle = '获取位置信息失败，定位超时';
                      } else {
                        showModalTitle = '获取位置信息失败' + res.errMsg;
                      }
                      if (showModalTitle) {
                        if (showModalTitle == '请在系统设置中打开定位服务') {
                          uni.showModal({
                            title: '提示',
                            content: showModalTitle,
                            confirmText: '去设置',
                            success: function success(res) {
                              if (res.confirm) {
                                uni.openSetting({
                                  success: function success(res) {
                                    console.log(res.authSetting);
                                  }
                                });
                                showModalTitle = '';
                              } else if (res.cancel) {
                                showModalTitle = '';
                              }
                            }
                          });
                          return;
                        }
                        uni.showModal({
                          title: '提示',
                          content: showModalTitle,
                          success: function success(res) {
                            if (res.confirm) {
                              showModalTitle = '';
                            } else if (res.cancel) {
                              showModalTitle = '';
                            }
                          }
                        });
                      }
                    }
                  });
                }
              case 2:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));
      function getLocation(_x7, _x8) {
        return _getLocation.apply(this, arguments);
      }
      return getLocation;
    }(),
    getLocationCache: function getLocationCache() {
      var key = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
      var app = this;
      var locationCache = app.getCache('locationCache');
      if (locationCache) {
        if (key) {
          return locationCache[key];
        } else {
          return locationCache;
        }
      } else {
        if (key) {
          return '';
        } else {
          return {};
        }
      }
    },
    setLocationCache: function setLocationCache() {
      var key = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
      var val = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
      var expireTime = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      var app = this;
      var locationCache = app.getCache('locationCache');
      if (!locationCache) {
        locationCache = {};
        locationCache[key] = val;
      } else {
        locationCache[key] = val;
      }
      app.setCache('locationCache', locationCache, expireTime);
    },
    setLocationCacheData: function setLocationCacheData(data) {
      var expireTime = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var app = this;
      app.setCache('locationCache', data, expireTime);
    },
    //expire_time过期分钟数
    setCache: function setCache(key, value, expire_time) {
      //如果设置了过期时间，则读取的时候 如果过期，就清除expire_time 过期分钟数
      if (!expire_time) {
        expire_time = 0;
      }
      var expire_time = parseInt(expire_time);
      if (expire_time > 0) {
        var curtime = new Date().getTime();
        uni.setStorageSync(key + '_expiretime_second', expire_time * 60 * 1000);
        uni.setStorageSync(key + '_expiretime', curtime + expire_time * 60 * 1000);
      }
      return uni.setStorageSync(key, value);
    },
    getCache: function getCache(key) {
      var app = this;
      var cacheVal = uni.getStorageSync(key);
      if (cacheVal) {
        //是不是设置了过期时间：没设置直接返回，设置了判断是否过期
        var expirekey = key + '_expiretime';
        var expiretime = uni.getStorageSync(expirekey);
        if (expiretime) {
          expiretime = parseInt(expiretime);
          //当前时间戳
          var curtime = new Date().getTime();
          // console.log('ct:'+curtime)
          // console.log('et:'+expiretime)
          //判断是不是过期
          if (expiretime < curtime) {
            //过期了 清掉
            // console.log('过期')
            app.removeCache(key);
            app.removeCache(expirekey);
            return '';
          } else {
            // console.log('未过期')
            var cacheSecond = parseInt(uni.getStorageSync(key + '_expiretime_second'));
            app.setCache(expirekey, curtime + cacheSecond);
            return uni.getStorageSync(key);
          }
        } else {
          return cacheVal;
        }
      }
      return cacheVal;
    },
    removeCache: function removeCache(key) {
      var $ = this;
      if ($.isNull(key)) {
        uni.clearStorageSync();
      } else {
        uni.removeStorageSync(key);
        uni.removeStorageSync(key + '_expiretime');
      }
    },
    _url: function _url() {
      //获取当前页url
      var pages = getCurrentPages(); //获取加载的页面
      var currentPage = pages[pages.length - 1]; //获取当前页面的对象
      var url = '/' + (currentPage.route ? currentPage.route : currentPage.__route__); //当前页面url 
      return url;
    },
    _fullurl: function _fullurl() {
      var pages = getCurrentPages(); //获取加载的页面
      var currentPage = pages[pages.length - 1]; //获取当前页面的对象
      if (currentPage.__page__ && currentPage.__page__.fullPath) return currentPage.__page__.fullPath;
      if (currentPage.$page && currentPage.$page.fullPath) return currentPage.$page.fullPath;
      var url = '/' + (currentPage.route ? currentPage.route : currentPage.__route__); //当前页面url 
      if (this.globalData.platform == 'baidu') {
        var opts = currentPage.options;
      } else {
        var opts = currentPage.$vm.opt;
      }
      console.log(opts);
      var params = [];
      for (var i in opts) {
        params.push(i + '=' + opts[i]);
      }
      if (params.length > 0) {
        url += '?' + params.join('&');
      }
      console.log(url);
      return url;
    },
    checkUpdateVersion: function checkUpdateVersion() {
      if (wx.canIUse('getUpdateManager')) {
        //创建 UpdateManager 实例
        var updateManager = wx.getUpdateManager();
        //console.log('是否进入模拟更新');
        //检测版本更新
        updateManager.onCheckForUpdate(function (res) {
          //console.log('是否获取版本');
          // 请求完新版本信息的回调
          if (res.hasUpdate) {
            //监听小程序有版本更新事件
            updateManager.onUpdateReady(function () {
              //TODO 新的版本已经下载好，调用 applyUpdate 应用新版本并重启 （ 此处进行了自动更新操作）
              updateManager.applyUpdate();
            });
            updateManager.onUpdateFailed(function () {
              // 新版本下载失败
              //wx.showModal({
              //	title: '已经有新版本喽~',
              //	content: '请您删除当前小程序，到微信 “发现-小程序” 页，重新搜索打开哦~',
              //})
            });
          }
        });
      } else {
        //TODO 此时微信版本太低（一般而言版本都是支持的）
        //wx.showModal({
        //  title: '溫馨提示',
        //  content: '当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。'
        //})
      }
    },
    copy: function copy(data) {
      if (data) {
        uni.setClipboardData({
          data: data,
          showToast: false
        });
      }
    },
    // 防抖
    Debounce: function Debounce(fn, t) {
      var delay = t || 500;
      var timer;
      return function () {
        var _this = this;
        var args = arguments;
        if (timer) {
          clearTimeout(timer);
        }
        timer = setTimeout(function () {
          timer = null;
          fn.apply(_this, args);
        }, delay);
      };
    },
    // 节流
    Throttle: function Throttle(fn, t) {
      var last;
      var timer;
      var interval = t || 500;
      return function () {
        var _this2 = this;
        var args = arguments;
        var now = +new Date();
        if (last && now - last < interval) {
          clearTimeout(timer);
          timer = setTimeout(function () {
            last = now;
            fn.apply(_this2, args);
          }, interval);
        } else {
          last = now;
          fn.apply(this, args);
        }
      };
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"]))

/***/ }),

/***/ 34:
/*!********************************************************************!*\
  !*** D:/web/李爽/qianai365/App.vue?vue&type=style&index=0&lang=css& ***!
  \********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./App.vue?vue&type=style&index=0&lang=css& */ 35);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_App_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 35:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/web/李爽/qianai365/App.vue?vue&type=style&index=0&lang=css& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[0,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/main.js.map