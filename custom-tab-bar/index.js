import {
  USER_PAGE
} from '../config/common'
Component({
  data: {
    selected: 0,
    color: "#7A7E83",
    selectedColor: "#438feb",
    "list": []
  },
  attached() {
    let userType = wx.getStorageSync('user');
    if (userType?.type == 0) {
      this.setData({
        list: USER_PAGE.memberTabbarList
      })
    } else if (userType?.type == 2) {
      this.setData({
        list: USER_PAGE.adminTabbarList
      })
    } else if (userType?.type == 1) {
      this.setData({
        list: USER_PAGE.zhuliTabbarList
      })
    }
  },
  methods: {
    switchTabs(e) {
      console.log(e);
      const data = e.currentTarget.dataset
      const url = data.path
      if (['/pages/myPetition/index', '/pages/dsrDzqr/index'].includes(url)) {
        return wx.showToast({
          title: '功能暂未开放',
          icon: 'none'
        })
      }
      wx.switchTab({
        url
      })
    }
  }
})