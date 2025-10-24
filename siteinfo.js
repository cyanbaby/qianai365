var siteinfo = {
	"uniacid": "1",
	"siteroot": "https://wj.qianaicm.cn"
};
// #ifdef H5
if (process.env.NODE_ENV == 'development') {
	// H5开发环境
	siteinfo.siteroot = '/api'
	//siteinfo.siteroot = 'https://wj.qianaicm.cn'
	
}
// #endif
module.exports = siteinfo;