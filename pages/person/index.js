var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
import {
  USER_PAGE
} from '../../config/common'
Page({
  data: {
    user: '',
    userInfoType: '',
    showReset: false,
    avatarUrl: '',
    nickName: '',
    userInfo: '',
    modalVisible: false,
    DotCount: 0
  },
  // 
  showModal() {
    this.setData({
      modalVisible: true
    });
  },
  onModalCancel() {

    this.setData({
      modalVisible: false
    });
  },
  onModalConfirm() {
    wx.navigateTo({
      url: '/pages/index/index',
    })
    // wx.setStorageSync('user', null)
    // wx.setStorageSync('role', null)
    setTimeout(() => {
      wx.showToast({
        title: '切换角色成功',
      })
    }, 1000);
    //确认操作
  },
  // 
  onClick(event) {
    this.setData({
      showShare: true
    });
  },

  onClose() {
    this.setData({
      showShare: false
    });
  },

  onSelect(event) {
    Toast(event.detail.name);
    this.onClose();
  },
  mytest(e) {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    const roleType = e.currentTarget.dataset.role
    if (roleType == 1) {
      wx.reLaunch({
        url: '/pages/zhuliPetition/index',
      })
    } else if (roleType == 0 || roleType == 2) {
      wx.reLaunch({
        url: '/pages/myPetition/index',
      })
    }
  },
  mytestTwo(ev) {
    const roleChange = ev.currentTarget.dataset.role
    if (roleChange == 0) {
      wx.reLaunch({
        url: '/pages/calendar/index',
      })
    } else if (roleChange == 2) {
      wx.reLaunch({
        url: '/pages/dsrLaxx/index',
      })
    } else if (roleChange == 1) {
      wx.reLaunch({
        url: '/pages/zhuliMyTask/index',
      })
    }

  },
  mytestTwoTj() {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    wx.reLaunch({
      url: '/pages/myPetition/index',
    })
  },
  personToAj() {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    wx.reLaunch({
      url: '/pages/dsrLaxx/index',
    })
  },
  mytestTwoSd(ev) {
    wx.reLaunch({
      url: '/pages/dsrMySending/index',
    })
  },
  mytestTwoSds(ev) {
    wx.navigateTo({
      url: '/pages/dsrPensonInfo/pensonInfo',
    })
  },
  mytestTwoSdsBn(ev) {
    wx.navigateTo({
      url: '/pages/dsrUpdateRecord/updateRecord',
    })
  },
  mytestQuestion(ev) {
    // wx.navigateTo({
    //   url: '/pages/dsrProblemFeed/index',
    // })

  },
  mymessage(e) {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    const roleChangeNext = e.currentTarget.dataset.role
    if (roleChangeNext == 0) {
      wx.reLaunch({
        url: '/pages/spList/index',
      })
    } else if (roleChangeNext == 2) {
      wx.reLaunch({
        url: '/pages/dsrDzqr/index',
      })
    } else if (roleChangeNext == 1) {
      wx.reLaunch({
        url: '/pages/zhuliMyKtCalendar/index',
      })
    }
  },
  getMyInfo() {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    wx.navigateTo({
      url: '/pages/myMessageInfo/index',
    })
  },
  onLoad(options) {
    // this.myMessageFun()
    const pageName = wx.getStorageSync('user')

    this.setData({
      userInfoType: pageName.type,
      // avatarUrl: res.userInfo.avatarUrl,
      nickName: pageName.name
    })
    // this.onChooseAvatar();
    this.usrUrl()
  },
  usrUrl() {
    const err = wx.getStorageSync('userInfo')

    this.setData({
      avatarUrl: err.avatarUrl
    })
  },

  // 
  myMessageFun() {
    const _this = this
    const reuqest = new sendRequest({})
    reuqest.send("a/xf/oaLog/getMsgUnReadNum", "POST", function (res) {
      console.log('xxxx', res);
      _this.setData({
        DotCount: res
      })
    })
  },

  resetCancel() {
    this.setData({
      showReset: false
    });
  },

  onShow() {
    const pageName = wx.getStorageSync('user')

    this.setData({
      user: pageName,
      userInfoType: pageName.type,
      // avatarUrl: res.userInfo.avatarUrl,
      nickName: pageName.name
    })
    // this.onChooseAvatar();

    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        this.getTabBar().setData({
          selected: 4,
          list: USER_PAGE.memberTabbarList
        })
      } else if (roldId.type == 2) {
        this.getTabBar().setData({
          selected: 4,
          list: USER_PAGE.adminTabbarList
        })
      } else if (roldId.type == 1) {
        this.getTabBar().setData({
          selected: 4,
          list: USER_PAGE.zhuliTabbarList
        })
      } else if (roldId.type == 3) {
        this.getTabBar().setData({
          selected: 4,
          list: USER_PAGE.zhuliTabbarList
        })
      }

    }
    // this.myMessageFun()
  }
});