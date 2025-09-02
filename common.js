module.exports = {
  // 如 : 图标库地址
  // 如: api 基础路径地址, 在项目中使用组合的方式组合出 api 路径，便于后期 api 的接口更换及维护
  // apiServer: 'https://uniapp.dcloud.io/',
  // appid: 'wx01c1886dcbb25f30',
  // apiServer: 'http://192.168.10.107:8980/js/', // http://192.168.10.107:8980/js/ 兆洲
  // apiServer: 'http://192.168.10.128:8981/js/', // http://192.168.10.107:8980/js/ 梓阳
  // apiServer: 'http://192.168.10.110:8980/js/', // http://192.168.10.107:8980/js/  皓瑜
  // apiServer: 'https://aiezl.cn/js/',  // 线上环境
  apiServer:'https://jhpt.hc-77.com/syzljs/', // 测试环境
  // apiServer: 'http://43.138.167.194/js/',  // syzl
  // apiServer: 'https://qc.hc-77.com/jzlz/',
  // apiServer: 'https://430.hc-77.com/',
  // easyMockApi: 'https://www.easy-mock.com/mock/5d63b7b54b596a7593907388/education/',
  token: 'sdfjlsLG8SQV77q57loM5nejxoufyj',
  appid: "wx01c1886dcbb25f30", //wx01c1886dcbb25f30
  tmplIds: ['PQOt_Ft5-iACsKwTMs1NP4dglZ6Jop5ZD-_9T8QCfnw'], // 订阅消息模板id
  magicNumber: "nomagic1_0_9",
  platformId: 90001,
  court: "hc",
  // 如 : 其他一些公共的变量及函数
  myfun: function () {
    console.log('常用函数扩展示例');
  },
  datacl: function (result, succ) {
    if (result.statusCode === 200) {
      if (result.data.status === '0') {
        succ(result.data.result)
      } else {
        wx.showModal({
          title: '错误',
          content: '访问服务出现错误：' + result.data.reason,
        });
      }
    } else {
      wx.showModal({
        title: '错误',
        content: '访问服务出现错误：' + result.errorMsg,
      });
    }
  },
  throttle: function (fn, delay, immediate = false) {
    let timer = null
    let isLeading = immediate; //第一次是否需要执行
    return function () {
      let contxt = this,
        arge = arguments
      if (isLeading) {
        fn.apply(contxt, arge)
        isLeading = false;
        return;
      }
      if (!timer) {
        timer = setTimeout(() => {
          fn.apply(contxt, arge)
          timer = null
        }, delay)
      }
    }
  },
  debounce: function (fn, delay, immediate = false) {
    let timer = null
    return function () {
      let contxt = this,
        args = arguments
      const later = function () {
        timer = null;
        if (!immediate) fn.apply(contxt, args)
      }
      let callNow = immediate && !timer
      clearTimeout(timer);
      timer = setTimeout(later, delay)
      if (callNow) fn.apply(contxt, args);
    }
  }
}