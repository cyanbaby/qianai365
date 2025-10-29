 //下载插件实现
 // import QRCode from 'qrcode'
 // //生成二维码的方法 url-地址；picUrl-背景图片地址；
 // export const getQRpic=(url, picUrl)=> {
 //       QRCode.toDataURL(url)
 //         .then((qrUrl) => {
 //           drawAndShareImage(qrUrl, picUrl)
 //         })
 //         .catch((err) => {
 //           console.error(err)
 //         })
 //     }
 export const drawAndShareImage=(qrUrl, picUrl)=> {
        var canvas = document.createElement('canvas')
        var myImage = new Image()
        myImage.src = picUrl //背景图片
        myImage.crossOrigin = 'Anonymous'
        myImage.onload = function () {
          canvas.width = myImage.width
          canvas.height = myImage.height
          var context = canvas.getContext('2d')
          context.rect(0, 0, canvas.width, canvas.height)
          context.fillStyle = '#fff'
          context.fill()
          context.drawImage(myImage, 0, 0, myImage.width, myImage.height)
          var myImage2 = new Image()
          myImage2.src = qrUrl //二维码图片
          myImage2.crossOrigin = 'Anonymous'
          myImage2.onload = function () {
            let x = 515 // myImage.width - myImage2.width - 34
            let y = 1112 // myImage.height - myImage2.height - 10
            // console.log(x, y, (220 / 750) * myImage.width)
            context.drawImage(myImage2, x, y, 220, 220)
            var base64 = canvas.toDataURL('image/png') //"image/png" 这里注意一下
            const a = document.createElement('a')
            a.href = base64
            a.setAttribute('download', '图片名称')
            a.click()
          }
        }
      }
export const isValidDate = (date)=> {
  return date instanceof Date && !isNaN(date.getTime())
}
export const toPrePage=()=>{
    let pages = getCurrentPages();
    let curPage = pages[pages.length-1].route;
    let curParam = pages[pages.length - 1].options || pages[pages.length - 1].$route.query; //获取路由参数
    // 拼接参数
    let param = ''
    for (let key in curParam) {
        param += '&' + key + '=' + curParam[key]
    }
	if(param==''){
		uni.setStorageSync('backUrl','/'+curPage)
	}else{
		uni.setStorageSync('backUrl','/'+curPage+'?'+param)
	}	
}
export const rand=(min,max)=>{
        return Math.floor(Math.random()*(max-min))+min;
    }
	//生成订单
export const orderSn=()=>{
	    let date = new Date();
		//console.log(date.getTime())
	    let Y = date.getFullYear() + '';
		let M = (date.getMonth()+1 < 10 ? '0'+(date.getMonth()+1):date.getMonth()+1) + '';
		let D = (date.getDate()< 10 ? '0'+date.getDate():date.getDate())+ '';
		let h = (date.getHours() < 10 ? '0'+date.getHours():date.getHours())+ '';
		let m = (date.getMinutes() < 10 ? '0'+date.getMinutes():date.getMinutes()) + '';
		let s = date.getSeconds() < 10 ? '0'+date.getSeconds():date.getSeconds();
		let ss= (Array(3).join("0") + date.getMilliseconds()).slice(-3);
		return Y+M+D+h+m+s+ss;
    }
export const fromDate=(date)=>{
		let Y=new Date(date).getFullYear()+'年'
		let M=new Date(date).getMonth()+1+'月'
		let D=new Date(date).getDate()+'日 '
		//let dy= obj[d-today]?obj[d - today]:M+D;
		return Y+M+D;
    }
export const fromDateYMD=(date)=>{
		let Y=new Date(date).getFullYear()+'-'
		let M=new Date(date).getMonth()+1+'-'
		let D=new Date(date).getDate()+'-'
		//let dy= obj[d-today]?obj[d - today]:M+D;
		return Y+M+D;
    }
  // 定义格式化封装函数
export const formaData=(timer)=> {
        const year = timer.getFullYear()
        const month = timer.getMonth() + 1< 10 ? '0'+(timer.getMonth()+1):timer.getMonth()+1 // 由于月份从0开始，因此需加1
        const day = timer.getDate()< 10 ? '0'+timer.getDate():timer.getDate()
        const hour = timer.getHours()
        const minute = timer.getMinutes()
        const second = timer.getSeconds()
        return year+"-"+month+"-"+day
    }
export const nDate=(data,date)=>{
	     let day=new Date();
		// let d = new Date(date).setHours(0, 0, 0, 0);
		// let today = new Date().setHours(0, 0, 0, 0);
		
		    // let obj = {
		    //   0: '今天',
		    //   86400000: '明天',
		    // };
		let Y=new Date(date).getFullYear()+'年'
		let M=new Date(date).getMonth()+1+'月'
		let D=new Date(date).getDate()+'日 '
		//let dy= obj[d-today]?obj[d - today]:M+D;
		let dy= Y+M+D;
	    let hour=day.getHours();
		
		return {dy:dy,day:hour+data+':00'}
    }
export const nSetDate=(data,date)=>{
	    let day=new Date();
		let d = new Date(date).setHours(0, 0, 0, 0);
		let today = new Date().setHours(0, 0, 0, 0);
		
		    let obj = {
		      0: '今天',
		      86400000: '明天',
		    };
		let M=new Date(date).getMonth()+1+'月'
		let D=new Date(date).getDate()+'日 '
		let dy= obj[d-today]?obj[d - today]:M+D;
		console.log(dy)
		console.log(today)
	    let hour=day.getHours();
		
		return {dy:dy,day:hour+data+':00'}
    }
export const dateList=(sum)=>{
	                // var new_Date = new Date(2021,11,10) //获取指定日期当周的一周日期
	                var new_Date = new Date() //获取本周一周日期
	                var timesStamp = new_Date.getTime();
	                var currenDay = new_Date.getDay();
	                var dates = [];
	                for(var i = 0; i < 7; i++) {
	                    var yDay = new Date(timesStamp + 24 * 60 * 60 * 1000 * i);
						var everyDay=  yDay.getFullYear() + "年"+ (yDay.getMonth() + 1) + "月" +  yDay.getDate()+"日 ";
	                   //console.log("一周时间.replaceAll('/', '-')：",everyDay)
						//everyDay.replace(/[年月]/g, '.').replace(/[日上下午]/g, '');
	                   // dates.push(everyDay);
						 let datelist = ['周日','周一','周二','周三','周四','周五','周六',]
								 let weekDay=null
								 switch (i){
								 	case 0:
									 weekDay= '(今天)';
								 		break;
									case 1:
									 weekDay= '(明天)';
										break;
									case 2:
									 weekDay= '(后天)';
										break;
								 	default:
									 //weekDay= datelist[new Date(everyDay).getDay()];
									 weekDay= '';
								 		break;
								 }
								  let ev={name: everyDay+weekDay ,value:everyDay}
						    dates.push(ev)  //获取未来7天内的日期
	                }
					
					return dates;
}
export const uploadFile=(filePath,dataInfo)=>{
	return new Promise((resolve,reject)=>{
				uni.showLoading({
					title: '上传中'
				})
				uni.uploadFile({       
					url:  uni.$u.http.config.baseURL+'/file/upload',
					//url:  uni.$u.http.config.baseURL+'/prod-api/file/upload',
					filePath: filePath,
					isUploading: false,
					header: { Authorization: "wx "+uni.getStorageSync('token') },
					name: 'file',
					success:(res) => {
						uni.hideLoading()
						let result =  JSON.parse(res.data)
						resolve(result)
					},
					fail:(error) => {
						uni.hideLoading()
						uni.showToast({
							title: '网络加载超时，请检查网络设置或重新提交',
							icon: "none"
						})
					}
				})
				})
}
export const callPhone=(phone)=>{
				uni.makePhoneCall({
					// 手机号
					phoneNumber: phone,
					// 成功回调
					success: (res) => {
						console.log('调用成功!')
					},
					// 失败回调
					fail: (res) => {
						console.log('调用失败!')
						//this.call_phone();//重复调用一次
					}
				});
			}
export const isPhone=(phone)=>{
	return /^1\d{10}$/.test(phone)
}
export const nullTo0=(num)=>{
	return num = num || 0;
}
export const locationAuth=(locationKey)=> { //1. uniapp弹窗弹出获取授权（地理，个人微信信息等授权信息）弹窗
				uni.authorize({
					scope: "scope.userLocation",
					success(res) { //1.1 允许授权
						uni.getLocation({
							type: 'wgs84',
							success(res) {
								// uni.onLocationChange(function(res) {
								// 	console.log('纬度：' + res.latitude);
								// 	console.log('经度：' + res.longitude);
								// });
								let latitude, longitude;
								latitude = res.latitude.toString();
								longitude = res.longitude.toString();
								uni.request({
									header: {
										"Content-Type": "application/text"
									},
									url: 'https://apis.map.qq.com/ws/geocoder/v1/?location=' + latitude + ',' +
										longitude + '&key=' + locationKey,
									success(re) {
										uni.setStorageSync('location', re.data.result)
										if (re.statusCode === 200) {
											console.log("获取中文街道地理位置成功")
										} else {
											console.log("获取信息失败，请重试！")
										}
									},
									fail(res) {
										uni.$u.toast(res.errMsg)
									}
						
								});
							}
						});
					},
					fail() { //1.2 拒绝授权
						console.log("你拒绝了授权，无法获得周边信息")
					}
				})
			}
// 生成海报
export const generatePoster=(qr)=> {
	// 这里是创建 canvas 绘图上下文
	let context = uni.createCanvasContext('myCanvas');
	
	// 这里可以根据自己的需求显示加载动画
	uni.showToast({
		title: '正在生成海报，请稍后',
		icon: 'none',
		duration: 3000
	});
	// 小程序码图片，下面可以放一个请求，来保存小程序码。然后赋值到qrImg这个变量上面
	let qrImg = '';
	// 给整个canvas填充白色背景（这个如果不加上的话，在APP端生成的海报没有白色背景）
	// context.setFillStyle('#ffffff');
	// context.set
	// context.fillRect(0, 0, 500, 900);
	// context.draw();
	uni.downloadFile({
		url: qr.picUrl,
		success: function(res) {
			console.log(res)
			context.drawImage(res.tempFilePath, 0, 0, 280, 475);
			context.draw(true);
		}
	});
	// 绘制用户昵称
	// context.setFontSize(14);
	// context.setFillStyle('#000000');
	// // 这里根据自己的项目填写用户昵称的字段
	// context.fillText('用户的昵称', 100, 48);
	// context.setFontSize(12);
	// context.setFillStyle('#999999');
	// context.fillText('的分享', 100, 68);
	// // 绘制价格
	// context.setFontSize(18);
	// context.setFillStyle('red');
	// context.fillText(`￥199`, 20, 366);
	// // 绘制商品名称，这里是调用一个方法，按字符串长度进行分割换行。【可以做一个优化】
	// drawText('守居生活服务', 20, 379, context);
	// 绘制头像
	uni.downloadFile({
		url: qr.userUrl,
		success: function(res) {
		    context.save();
		    // 这个就是绘制圆形头像
            context.beginPath();
			context.arc(50, 50, 30, 0, 2 * Math.PI)
            context.clip();
			context.drawImage(res.tempFilePath, 20, 20, 60, 60);
			context.restore();
			context.draw(true);
		}
	});
	// 绘制商品详情
	uni.downloadFile({
		url: qr.url,
		success: function(res) {
			context.drawImage(res.tempFilePath, 25, 110, 220, 220);
			context.draw(true);
		}
	});
	// 绘制小程序码
	// uni.downloadFile({
	// 	// 这个qrImg就是上面获取的小程序码
	// 	url: qrUrl,
	// 	success: function(res) {
	// 		context.drawImage(res.tempFilePath, 165, 360, 100, 100);
	// 		context.draw(true);
	// 	}
	// });
	// 绘制完成，让canvas显示【这里看自己项目，是否有loading动画】
	//this.posterInfo.status = true;
}
// 商品名称文字换行
function drawText(context, x, y, canvas) {
	let strArr = [];
	let n = 11;
	for (let i = 0, l = context.length; i < l / n; i++) {
		let a = context.slice(n * i, n * (i + 1));
		strArr.push(a);
	}
	strArr.forEach((item, index) => {
		// 限制只能显示4行文字
		if (index > 3) {
			return;
		}
		y += 20;
		canvas.setFontSize(12);
		canvas.setFillStyle('#333333');
		canvas.fillText(item, x, y);
	});
}

/**
* 参数处理
* @param {*} params  参数
*/
export function tansParams(params) {
	console.log(params,"params...")
  let result = ''
  for (const propName of Object.keys(params)) {
    const value = params[propName];
    var part = encodeURIComponent(propName) + "=";
    if (value !== null && value !== "" && typeof (value) !== "undefined") {
      if (typeof value === 'object') {
        for (const key of Object.keys(value)) {
          if (value[key] !== null && value[key] !== "" && typeof (value[key]) !== 'undefined') {
            let params = propName + '[' + key + ']';
            var subPart = encodeURIComponent(params) + "=";
            result += subPart + encodeURIComponent(value[key]) + "&";
          }
        }
      } else {
        result += part + encodeURIComponent(value) + "&";
      }
    }
  }
  console.log(result,"result...")
  return result
}

// date 代表指定的日期，格式：2018-09-27
// day 传-1表始前一天，传1表始后一天
// JS获取指定日期的前一天，后一天
export const getDay=(date,day)=> {　

	　　var dd = new Date(date);
	　　dd.setDate(dd.getDate() + day);
	　　var y = dd.getFullYear();
	　　var m = dd.getMonth() + 1 < 10 ? "0" + (dd.getMonth() + 1) : dd.getMonth() + 1;
	　　var d = dd.getDate() < 10 ? "0" + dd.getDate() : dd.getDate();
	　　return y + "-" + m + "-" + d;
};

	//将时分秒转为时间戳
export const timeToSec=(time)=>{
        if (time !== null) {
            var s = "";
            var hour = time.split(":")[0];
            var min = time.split(":")[1];
            var sec = time.split(":")[2];
            s = Number(hour * 3600) + Number(min * 60) + Number(sec);
            return s;
        }
}

/**
 * 通用js方法封装处理
 * Copyright (c) 2019 ruoyi
 */

// 日期格式化
export function parseTime(time, pattern) {
  if (arguments.length === 0 || !time) {
    return null
  }
  const format = pattern || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if ((typeof time === 'string') && (/^[0-9]+$/.test(time))) {
      time = parseInt(time)
    } else if (typeof time === 'string') {
      time = time.replace(new RegExp(/-/gm), '/').replace('T', ' ').replace(new RegExp(/\.[\d]{3}/gm), '');
    }
    if ((typeof time === 'number') && (time.toString().length === 10)) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value] }
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

export function timeSlotChange (val) {
  let startTime, endTime;
  let now = new Date(); //当前日期 
  let nowDayOfWeek = now.getDay(); //今天本周的第几天 
  let nowDay = now.getDate(); //当前日 
  let nowMonth = now.getMonth(); //当前月 
  let nowYear = now.getFullYear(); //当前年 
  let jd=Math.ceil((nowMonth + 1) / 3)
  switch (val) {
    case "本周":
      startTime = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek)
      endTime = new Date(nowYear, nowMonth, nowDay + 6 - nowDayOfWeek)
      break;
    case "本月":
      startTime = new Date(nowYear, nowMonth, 1)
      endTime = new Date(nowYear, nowMonth + 1, 0)
      break;
    case "本季":
      startTime = new Date(nowYear, (jd-1)*3, 1)
      endTime = new Date(nowYear, jd*3, 0)
      break
      case "本年":
      startTime = new Date(nowYear, 0, 1)
      endTime = new Date(nowYear, 11, 31)
      break
  }
  return [startTime, endTime]
}

//data:base64图片格式字符串
//filename：文件名称
 export function  base64toFile(data, fileName) {
          const dataArr = data.split(",");
          const byteString = atob(dataArr[1]);
          const options = {
            type: "image/jpeg",
            endings: "native"
          };
          const u8Arr = new Uint8Array(byteString.length);
          for (let i = 0; i < byteString.length; i++) {
            u8Arr[i] = byteString.charCodeAt(i);
          }
          return new File([u8Arr], fileName + ".jpg", options);//返回文件流
}

export function trim(str, char) {
  if (char) {
    str=str.replace(new RegExp('^\\'+char+'+|\\'+char+'+$', 'g'), '');
  }
  return str.replace(/^\s+|\s+$/g, '');
}

// 时间戳转换函数
export function timestampToTime(timestamp,i) {
  // 如果是秒级时间戳，转换为毫秒级
  if (timestamp.toString().length === 10) {
    timestamp *= 1000;
  }
  
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = addZero(date.getMonth() + 1); // 月份从0开始，需加1
  const day = addZero(date.getDate());
  const hour = addZero(date.getHours());
  const minute = addZero(date.getMinutes());
  const second = addZero(date.getSeconds());
  // 返回格式化的时间字符串
  if(i=='day'){
	return `${year}-${month}-${day}`;  
  }else{
	return `${year}-${month}-${day} ${hour}:${minute}:${second}`;  
  }
  
  
}

// 补零函数，确保个位数前加0
function addZero(num) {
  return num < 10 ? '0' + num : num;
}





			


	
	 