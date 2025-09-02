// app.js
import {
  initEid
} from './mp_ecard_sdk/main'
App({
  globalData: {
    _navigateOrigin: ''
  },
  onLaunch: function () {
    initEid();

    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager();

      // 检查新版本
      updateManager.onCheckForUpdate(res => {
        if (res.hasUpdate) {
          console.log('发现新版本，开始下载');
        }
      });

      // 新版本下载完成
      updateManager.onUpdateReady(() => {
        wx.showModal({
          title: '更新提示',
          content: '新版本已准备好，是否重启应用？',
          success: res => {
            if (res.confirm) {
              // 应用新版本并重启
              updateManager.applyUpdate();
            }
          }
        });
      });

      // 更新失败处理
      updateManager.onUpdateFailed(() => {
        wx.showModal({
          title: '更新失败',
          content: '新版本下载失败，请检查网络后重试',
          showCancel: false
        });
      });

    } else {
      wx.showModal({
        title: '提示',
        content: '当前微信版本过低，无法自动更新，请升级微信后重试',
        showCancel: false
      });
    }
  }
})