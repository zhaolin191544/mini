var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
import {
  USER_PAGE
} from '../../config/common'
Page({

  data: {
    bgcMap: {
      3: '#ffe8c5',
      5: '#e2e9fc',
      11: '#e6e2e2',
      13: '#e5fbf1',
      14: '#f8e1e4',
      12: '#c4deff',
    },
    colorMap: {
      3: '#fa9835',
      5: '#011a58',
      11: '#323233',
      13: '#1bab6a',
      14: '#f95566',
      12: '#438feb',
    },
    bqWz: {
      3: '待审批',
      5: '退回',
      11: '未调节',
      13: '调解成功',
      14: '调解失败',
      12: '调解中',
    },
    action: 1, // 3 待审批 4已结案 5被退回 6
    petitionStatus: '3',
    returnType: '',
    searchStr: '',
    orderBy: 'a.update_date desc',
    clerk: '',
    dept: '',
    spList: []
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let user = wx.getStorageSync('user')
    for (let i = 0; i < user.roles?.length; i++) {
      if (user.roles[i] === 'clerk') {
        this.data.clerk = user.roles[i]
      }
      if (user.roles[i] === 'dept') {
        this.data.dept = user.roles[i]
      }
    }
    this.passWdInput = common.throttle(this.passWdInput, 1000)

    this.setData({
      clerk: this.data.clerk,
      dept: this.data.dept
    })
  },
  // 分页查询调解记录
  getWxListAjPage() {
    let _this = this
    // const today = new Date();
    // const currentDate= today.getFullYear() + '-' + (today.getMonth()+1) + '-' + today.getDate()
    let obj = {
      petitionStatus: _this.data.petitionStatus,
      pageNo: 1,
      pageSize: 100,
      returnType: _this.data.returnType,
      auditStatus: this.data.action

      // pageSize: 6
    }
    if (_this.data.searchStr) {
      obj.searchStr = _this.data.searchStr
    }
    if (_this.data.orderBy) {
      obj.orderBy = _this.data.orderBy
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/xfOaAudit/wxListData", "POST", function (res) {

      // const list = res?.list
      // if(list.length > 0) {
      //   for(let i=0; i<list.length; i++) {
      //     list[i].oaMediation.mediationTime = list[i].oaMediation.mediationTime.slice(11,16)
      //   }
      // }
      console.log(res, '审批列表list');
      // const list =  res.data.list


      _this.setData({
        spList: res ? res.list.map(v => Object.assign(v?.petition, {
          id: v.id,
          type: v.type
        })) : []
      });
    });
  },
  handleSelect(e) {
    let _this = this
    _this.setData({
      action: e.target.dataset.index,
      petitionStatus: e.target.dataset.index == 6 ? 5 : e.target.dataset.index,
      returnType: e.target.dataset.index == 5 ? 0 : e.target.dataset.index == 6 ? 1 : ''
    })

    _this.getWxListAjPage()
  },
  passWdInput(e) {
    let _this = this
    _this.setData({
      searchStr: e.detail.value
    })
    _this.getWxListAjPage()
  },
  // 排序
  handleSort() {
    let _this = this
    _this.setData({
      orderBy: _this.data.orderBy == 'a.update_date desc' ? 'a.update_date' : 'a.update_date desc'
    })
    _this.getWxListAjPage()
  },
  handleLink(e) {

    let code = e.currentTarget.dataset.item.petitionCode
    const id = e.currentTarget.dataset.item.id;
    const type = e.currentTarget.dataset.item.type;

    wx.navigateTo({
      url: '../tjCondition/index?code=' + code + '&type=' + type + '&id=' + id,
    })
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
    this.getWxListAjPage();
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        this.getTabBar().setData({
          selected: 3,
          list: USER_PAGE.memberTabbarList
        })
      } else {
        this.getTabBar().setData({
          selected: 0,
          list: USER_PAGE.adminTabbarList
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