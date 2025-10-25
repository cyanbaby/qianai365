(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["admin/common/vendor"],{

/***/ 5369:
/*!************************************************************!*\
  !*** D:/web/李爽/qianai365/admin/echarts/l-echart/canvas.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Canvas = void 0;
exports.dispatch = dispatch;
exports.setCanvasCreator = setCanvasCreator;
var _toConsumableArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ 18));
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 13));
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ 23));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ 24));
var cacheChart = {};
var fontSizeReg = /([\d\.]+)px/;
var EventEmit = /*#__PURE__*/function () {
  function EventEmit() {
    (0, _classCallCheck2.default)(this, EventEmit);
    this.__events = {};
  }
  (0, _createClass2.default)(EventEmit, [{
    key: "on",
    value: function on(type, listener) {
      if (!type || !listener) {
        return;
      }
      var events = this.__events[type] || [];
      events.push(listener);
      this.__events[type] = events;
    }
  }, {
    key: "emit",
    value: function emit(type, e) {
      var _this = this;
      if (type.constructor === Object) {
        e = type;
        type = e && e.type;
      }
      if (!type) {
        return;
      }
      var events = this.__events[type];
      if (!events || !events.length) {
        return;
      }
      events.forEach(function (listener) {
        listener.call(_this, e);
      });
    }
  }, {
    key: "off",
    value: function off(type, listener) {
      var __events = this.__events;
      var events = __events[type];
      if (!events || !events.length) {
        return;
      }
      if (!listener) {
        delete __events[type];
        return;
      }
      for (var i = 0, len = events.length; i < len; i++) {
        if (events[i] === listener) {
          events.splice(i, 1);
          i--;
        }
      }
    }
  }]);
  return EventEmit;
}();
var Image = /*#__PURE__*/function () {
  function Image() {
    (0, _classCallCheck2.default)(this, Image);
    this.currentSrc = null;
    this.naturalHeight = 0;
    this.naturalWidth = 0;
    this.width = 0;
    this.height = 0;
    this.tagName = 'IMG';
  }
  (0, _createClass2.default)(Image, [{
    key: "src",
    get: function get() {
      return this.currentSrc;
    },
    set: function set(src) {
      var _this2 = this;
      this.currentSrc = src;
      uni.getImageInfo({
        src: src,
        success: function success(res) {
          _this2.naturalWidth = _this2.width = res.width;
          _this2.naturalHeight = _this2.height = res.height;
          _this2.onload();
        },
        fail: function fail() {
          _this2.onerror();
        }
      });
    }
  }]);
  return Image;
}();
var OffscreenCanvas = /*#__PURE__*/function () {
  function OffscreenCanvas(ctx, com, canvasId) {
    (0, _classCallCheck2.default)(this, OffscreenCanvas);
    this.tagName = 'canvas';
    this.com = com;
    this.canvasId = canvasId;
    this.ctx = ctx;
  }
  (0, _createClass2.default)(OffscreenCanvas, [{
    key: "width",
    get: function get() {
      return this.com.offscreenWidth || 0;
    },
    set: function set(w) {
      this.com.offscreenWidth = w;
    }
  }, {
    key: "height",
    get: function get() {
      return this.com.offscreenHeight || 0;
    },
    set: function set(h) {
      this.com.offscreenHeight = h;
    }
  }, {
    key: "getContext",
    value: function getContext(type) {
      return this.ctx;
    }
  }, {
    key: "getImageData",
    value: function getImageData() {
      var _this3 = this;
      return new Promise(function (resolve, reject) {
        _this3.com.$nextTick(function () {
          uni.canvasGetImageData({
            x: 0,
            y: 0,
            width: _this3.com.offscreenWidth,
            height: _this3.com.offscreenHeight,
            canvasId: _this3.canvasId,
            success: function success(res) {
              resolve(res);
            },
            fail: function fail(err) {
              reject(err);
            }
          }, _this3.com);
        });
      });
    }
  }]);
  return OffscreenCanvas;
}();
var Canvas = /*#__PURE__*/function () {
  function Canvas(ctx, com, isNew) {
    var canvasNode = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
    (0, _classCallCheck2.default)(this, Canvas);
    cacheChart[com.canvasId] = {
      ctx: ctx
    };
    this.canvasId = com.canvasId;
    this.chart = null;
    this.isNew = isNew;
    this.tagName = 'canvas';
    this.canvasNode = canvasNode;
    this.com = com;
    if (!isNew) {
      this._initStyle(ctx);
    }
    this._initEvent();
    this._ee = new EventEmit();
  }
  (0, _createClass2.default)(Canvas, [{
    key: "getContext",
    value: function getContext(type) {
      if (type === '2d') {
        return this.ctx;
      }
    }
  }, {
    key: "setAttribute",
    value: function setAttribute(key, value) {
      if (key === 'aria-label') {
        this.com['ariaLabel'] = value;
      }
    }
  }, {
    key: "setChart",
    value: function setChart(chart) {
      this.chart = chart;
    }
  }, {
    key: "createOffscreenCanvas",
    value: function createOffscreenCanvas(param) {
      if (!this.children) {
        this.com.isOffscreenCanvas = true;
        this.com.offscreenWidth = param.width || 300;
        this.com.offscreenHeight = param.height || 300;
        var com = this.com;
        var canvasId = this.com.offscreenCanvasId;
        var context = uni.createCanvasContext(canvasId, this.com);
        this._initStyle(context);
        this.children = new OffscreenCanvas(context, com, canvasId);
      }
      return this.children;
    }
  }, {
    key: "appendChild",
    value: function appendChild(child) {
      console.log('child', child);
    }
  }, {
    key: "dispatchEvent",
    value: function dispatchEvent(type, e) {
      if ((0, _typeof2.default)(type) == 'object') {
        this._ee.emit(type.type, type);
      } else {
        this._ee.emit(type, e);
      }
      return true;
    }
  }, {
    key: "attachEvent",
    value: function attachEvent() {}
  }, {
    key: "detachEvent",
    value: function detachEvent() {}
  }, {
    key: "addEventListener",
    value: function addEventListener(type, listener) {
      this._ee.on(type, listener);
    }
  }, {
    key: "removeEventListener",
    value: function removeEventListener(type, listener) {
      this._ee.off(type, listener);
    }
  }, {
    key: "_initCanvas",
    value: function _initCanvas(zrender, ctx) {
      // zrender.util.getContext = function() {
      // 	return ctx;
      // };
      // zrender.util.$override('measureText', function(text, font) {
      // 	ctx.font = font || '12px sans-serif';
      // 	return ctx.measureText(text, font);
      // });
    }
  }, {
    key: "_initStyle",
    value: function _initStyle(ctx, child) {
      var styles = ['fillStyle', 'strokeStyle', 'fontSize', 'globalAlpha', 'opacity', 'textAlign', 'textBaseline', 'shadow', 'lineWidth', 'lineCap', 'lineJoin', 'lineDash', 'miterLimit'
      // 'font'
      ];

      var colorReg = /#([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])\b/g;
      styles.forEach(function (style) {
        Object.defineProperty(ctx, style, {
          set: function set(value) {
            // if (style === 'font' && fontSizeReg.test(value)) {
            // 	const match = fontSizeReg.exec(value);
            // 	ctx.setFontSize(match[1]);
            // 	return;
            // }
            if (style === 'opacity') {
              ctx.setGlobalAlpha(value);
              return;
            }
            if (style !== 'fillStyle' && style !== 'strokeStyle' || value !== 'none' && value !== null) {
              ctx['set' + style.charAt(0).toUpperCase() + style.slice(1)](value);
            }
          }
        });
      });
      if (!this.isNew && !child) {
        ctx.uniDrawImage = ctx.drawImage;
        ctx.drawImage = function () {
          for (var _len = arguments.length, a = new Array(_len), _key = 0; _key < _len; _key++) {
            a[_key] = arguments[_key];
          }
          a[0] = a[0].src;
          ctx.uniDrawImage.apply(ctx, a);
        };
      }
      if (!ctx.createRadialGradient) {
        ctx.createRadialGradient = function () {
          return ctx.createCircularGradient.apply(ctx, (0, _toConsumableArray2.default)(Array.prototype.slice.call(arguments).slice(-3)));
        };
      }
      // 字节不支持
      if (!ctx.strokeText) {
        ctx.strokeText = function () {
          ctx.fillText.apply(ctx, arguments);
        };
      }
      // 钉钉不支持 
      if (!ctx.measureText) {
        var strLen = function strLen(str) {
          var len = 0;
          for (var i = 0; i < str.length; i++) {
            if (str.charCodeAt(i) > 0 && str.charCodeAt(i) < 128) {
              len++;
            } else {
              len += 2;
            }
          }
          return len;
        };
        ctx.measureText = function (text, font) {
          var _ctx$state;
          var fontSize = (ctx === null || ctx === void 0 ? void 0 : (_ctx$state = ctx.state) === null || _ctx$state === void 0 ? void 0 : _ctx$state.fontSize) || 12;
          if (font) {
            fontSize = parseInt(font.match(/([\d\.]+)px/)[1]);
          }
          fontSize /= 2;
          var isBold = fontSize >= 16;
          var widthFactor = isBold ? 1.3 : 1;
          return {
            width: strLen(text) * fontSize * widthFactor
          };
        };
      }
    }
  }, {
    key: "_initEvent",
    value: function _initEvent(e) {
      var _this4 = this;
      this.event = {};
      var eventNames = [{
        wxName: 'touchStart',
        ecName: 'mousedown'
      }, {
        wxName: 'touchMove',
        ecName: 'mousemove'
      }, {
        wxName: 'touchEnd',
        ecName: 'mouseup'
      }, {
        wxName: 'touchEnd',
        ecName: 'click'
      }];
      eventNames.forEach(function (name) {
        _this4.event[name.wxName] = function (e) {
          var touch = e.touches[0];
          _this4.chart.getZr().handler.dispatch(name.ecName, {
            zrX: name.wxName === 'tap' ? touch.clientX : touch.x,
            zrY: name.wxName === 'tap' ? touch.clientY : touch.y
          });
        };
      });
    }
  }, {
    key: "width",
    get: function get() {
      return this.canvasNode.width || 0;
    },
    set: function set(w) {
      this.canvasNode.width = w;
    }
  }, {
    key: "height",
    get: function get() {
      return this.canvasNode.height || 0;
    },
    set: function set(h) {
      this.canvasNode.height = h;
    }
  }, {
    key: "ctx",
    get: function get() {
      return cacheChart[this.canvasId]['ctx'] || null;
    }
  }, {
    key: "chart",
    get: function get() {
      return cacheChart[this.canvasId]['chart'] || null;
    },
    set: function set(chart) {
      cacheChart[this.canvasId]['chart'] = chart;
    }
  }]);
  return Canvas;
}();
exports.Canvas = Canvas;
function dispatch(name, _ref) {
  var x = _ref.x,
    y = _ref.y,
    wheelDelta = _ref.wheelDelta;
  this.dispatch(name, {
    zrX: x,
    zrY: y,
    zrDelta: wheelDelta,
    preventDefault: function preventDefault() {},
    stopPropagation: function stopPropagation() {}
  });
}
function setCanvasCreator(echarts, _ref2) {
  var canvas = _ref2.canvas,
    node = _ref2.node;
  // echarts.setCanvasCreator(() => canvas);
  if (echarts && !echarts.registerPreprocessor) {
    return console.warn('echarts 版本不对或未传入echarts，vue3请使用esm格式');
  }
  echarts.registerPreprocessor(function (option) {
    if (option && option.series) {
      if (option.series.length > 0) {
        option.series.forEach(function (series) {
          series.progressive = 0;
        });
      } else if ((0, _typeof2.default)(option.series) === 'object') {
        option.series.progressive = 0;
      }
    }
  });
  function loadImage(src, onload, onerror) {
    var img = null;
    if (node && node.createImage) {
      img = node.createImage();
      img.onload = onload.bind(img);
      img.onerror = onerror.bind(img);
      img.src = src;
      return img;
    } else {
      img = new Image();
      img.onload = onload.bind(img);
      img.onerror = onerror.bind(img);
      img.src = src;
      return img;
    }
  }
  if (echarts.setPlatformAPI) {
    echarts.setPlatformAPI({
      loadImage: canvas.setChart ? loadImage : null,
      createCanvas: function createCanvas() {
        var key = 'createOffscreenCanvas';
        return uni.canIUse(key) && uni[key] ? uni[key]({
          type: '2d'
        }) : canvas;
      }
    });
  }
}
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 5370:
/*!***********************************************************!*\
  !*** D:/web/李爽/qianai365/admin/echarts/l-echart/utils.js ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.canIUseCanvas2d = canIUseCanvas2d;
exports.compareVersion = compareVersion;
exports.convertTouchesToArray = convertTouchesToArray;
exports.devicePixelRatio = void 0;
exports.getRect = getRect;
exports.sleep = sleep;
exports.wrapTouch = wrapTouch;
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 13));
// 计算版本
function compareVersion(v1, v2) {
  v1 = v1.split('.');
  v2 = v2.split('.');
  var len = Math.max(v1.length, v2.length);
  while (v1.length < len) {
    v1.push('0');
  }
  while (v2.length < len) {
    v2.push('0');
  }
  for (var i = 0; i < len; i++) {
    var num1 = parseInt(v1[i], 10);
    var num2 = parseInt(v2[i], 10);
    if (num1 > num2) {
      return 1;
    } else if (num1 < num2) {
      return -1;
    }
  }
  return 0;
}
var systemInfo = uni.getSystemInfoSync();
function gte(version) {
  // 截止 2023-03-22 mac pc小程序不支持 canvas 2d
  var SDKVersion = systemInfo.SDKVersion,
    platform = systemInfo.platform;
  return platform !== 'mac' && compareVersion(SDKVersion, version) >= 0;
  return compareVersion(SDKVersion, version) >= 0;
}
function canIUseCanvas2d() {
  return gte('2.9.0');
  return false;
}
function convertTouchesToArray(touches) {
  // 如果 touches 是一个数组，则直接返回它
  if (Array.isArray(touches)) {
    return touches;
  }
  // 如果touches是一个对象，则转换为数组
  if ((0, _typeof2.default)(touches) === 'object' && touches !== null) {
    return Object.values(touches);
  }
  // 对于其他类型，直接返回它
  return touches;
}
function wrapTouch(event) {
  for (var i = 0; i < event.touches.length; ++i) {
    var touch = event.touches[i];
    touch.offsetX = touch.x;
    touch.offsetY = touch.y;
  }
  return event;
}
var devicePixelRatio = uni.getSystemInfoSync().pixelRatio;
exports.devicePixelRatio = devicePixelRatio;
function sleep(time) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(true);
    }, time);
  });
}
function getRect(selector) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var typeDefault = 'boundingClientRect';
  var context = options.context,
    _options$type = options.type,
    type = _options$type === void 0 ? typeDefault : _options$type;
  return new Promise(function (resolve, reject) {
    var dom = uni.createSelectorQuery().in(context).select(selector);
    var result = function result(rect) {
      if (rect) {
        resolve(rect);
      } else {
        reject();
      }
    };
    if (type == typeDefault) {
      dom[type](result).exec();
    } else {
      dom[type]({
        node: true,
        size: true,
        rect: true
      }, result).exec();
    }
  });
}
;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ })

}]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/admin/common/vendor.js.map