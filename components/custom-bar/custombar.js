Component({
  properties: {
    title: {
      type: 'String',
      title: ''
    },
    scrorllTop: {
      type: Number,
      title: 0
    },
    arr: {
      type: String,
      title: ''
    },
    home: {
      type: Boolean,
      title: ''
    },
    isBack: {
      type: Boolean,
      title: ''
    },
    showImg: {
      type: Boolean,
      title: ''
    },
    laSqinfo: {
      type: String,
      title: ''
    },
  },
  methods: {
    banckClick() {
      console.log(this.data, getCurrentPages());
      if (this.data.isBack) {
        wx.navigateBack({
          delta: 1,
          success() {
            const pages = getCurrentPages();
            const targetPage = pages[pages.length - 1];
            if (targetPage) {
              targetPage.setData({
                isBack: true
              })
            }
          }
        })
      } else if (this.data.isBack == false) {
        wx.navigateBack({
          delta: 1,
          fail: (err) => {
            console.log(err);
            const pages = getCurrentPages();
            if (pages[0].route.includes('dsrLaxx/index'))
              wx.switchTab({
                url: '/pages/person/index',
              })
          }
        })
      }
      if (this.data.laSqinfo) {
        const pages = getCurrentPages()
        if (pages.length > 1) {
          const prevPage = pages[pages.length - 2]
          const route = prevPage.route
          if (route === 'pages/home/index') {
            wx.navigateBack({
              delta: 2
            })
          } else if (route === 'pages/dsrLaXz/index') {
            wx.navigateBack({
              delta: 1
            })
          }
        }
      }
    },
    banckClickHome() {
      wx.reLaunch({
        url: '/pages/home/index',
      })
    }
  },
})