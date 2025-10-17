var siteinfo = {
	"uniacid": "1",
	"siteroot": "https://wj.qianaicm.cn"
};
if (process.env.NODE_ENV == 'development') {
	// 开发环境
	siteinfo.siteroot = '/api'
}
module.exports = siteinfo;