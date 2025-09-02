// pages/zhuliPetition/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
import {
  USER_PAGE
} from '../../config/common'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    zhuliPetitionList: [], //案件列表数据
    pageNo: 1,
    pageSize: 20,
    listCount: '', //案件列表数量
    hasMore: true,
    isRefreshing: false,
    zhuliSearchinfo: '', //助理端搜索值
    writtenListData: [], //文书数据
    list: [], //案件列表数据
    loading: false,
    refreshing: false,
    hasMore: true,
    bgcMap: {
      3: '#c4deff',
      5: '#e5fbf1',
      9: '#f8e1e4',
    },
    colorMap: {
      3: '#438feb',
      5: '#1bab6a',
      9: '#F95566',
    },
    bqWz: {
      3: '送达中',
      5: '送达成功',
      9: '送达失败',
    },
    tmplIds: ['PQOt_Ft5-iACsKwTMs1NP4dglZ6Jop5ZD-_9T8QCfnw'], // 订阅消息模板id
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.isWxDsrQm().then((res) => {
      console.log("[当前用户已签名]", res)
      this.petitonRequest()
      this.passWdInput = common.throttle(this.passWdInput, 1000)
    }).catch((err) => {
      console.log("[当前用户未签名]err", err)
      wx.navigateTo({
        url: '/pages/dsrQm/index?type=updateInfo&url=/pages/dsrMySending/index',
      })
    });
  },

  // 判断是否已签名 0-未签名，1-已签名
  isWxDsrQm(){
    return new Promise((resolve, reject) => {
      const openid = wx.getStorageSync('role').openid
      wx.request({
        method: 'post',
        data: {
          openid
        },
        url: common.apiServer + 'wx/user/isWxDsrQM',
        header: {
          'content-type': 'application/x-www-form-urlencoded' // 默认值
        },
        success: (res) => {
          const { data } = res;
          if (data.result == '1') {
            resolve(data);
          } else {
            reject(false)
          }
        },
        fail: (err) => {
          reject(err);
        }
      })
    });
  },

  petitonRequest(serachData) {
    const _this = this;
    return new Promise(( resolve, reject ) => {
      let obj = {
        pageNo: _this.data.pageNo,
        pageSize: _this.data.pageSize,
        ah: serachData ? serachData : '',
        sdfs:'3'
      }
      let reuqest = new sendRequest(obj)
      reuqest.send("a/xf/sdInfo/getAjjbxxPage", "POST", function (res) {
        const newZhuliPetitionList = _this.data.isRefreshing ? [..._this.data.list, ...res.list] : res.list
        const hasMore = res.list?.hasMore || (res.list?.length === 0)
        console.log(res,'res');
        _this.setData({
          list: newZhuliPetitionList,
          pageNo: _this.data.pageNo + 1,
          pageSize: _this.data.pageSize,
          hasMore: hasMore,
          isRefreshing: false,
          loading: false,
          ah: serachData ? serachData : '',
        })
        resolve(true);
      })
    })
  },
  // 案件点击后回到顶部按钮
  ajlbTopClick() {
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 400
    })
  },
  // 搜索框模糊搜索
  setPageZhuli() {
    this.setData({
      pageNo: 1,
      zhuliPetitionList: [],
      isRefreshing: false
    })
  },
  ZhuliSearchInfoFun(e) {
    const searchInfoDate = e.detail.value
    this.setPageZhuli()
    this.setData({
      zhuliSearchinfo: searchInfoDate,
    })
    this.petitonRequest(this.data.zhuliSearchinfo)
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const _this = this
    console.log("this.isWxDsrQmStatus", this.isWxDsrQmStatus)
    if (typeof _this.getTabBar === 'function' && _this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.memberTabbarList
        })
      } else if (roldId.type == 2) {
        _this.getTabBar().setData({
          selected: 2,
          list: USER_PAGE.adminTabbarList
        })
      } else if (roldId.type == 1) {
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.zhuliTabbarList
        })
      }
    }
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.setData({
      isRefreshing: true,
    })
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {


  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})