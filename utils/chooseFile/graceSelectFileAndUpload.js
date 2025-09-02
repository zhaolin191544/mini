// graceUI/components/graceSelectImgAndUpload.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    maxFileNumber: {
      type: Number,
      value: 9
    },
    btnName: {
      type: String,
      value: "添加文件"
    },
    items: {
      type: Array,
      value: []
    },
    uploading: {
      type: Boolean,
      value: false
    },
    uploadServerUrl: {
      type: String,
      value: ""
    },
    canadd: {
      type: Boolean,
      value: true
    }
  },
  data: {
    imgLists: [],
    uploadindex: 0,
    ext: ['png', 'jpg', 'jpeg', 'bmp', 'gif', 'webp', 'psd', 'svg', 'tiff'],
  },
  ready: function () {
    this.setData({ imgLists: this.data.items });
  },
  /**
   * 组件的方法列表
   */
  methods: {
    startUploading: function (param) {
      this.upload(this, 0, param);
    },
    upload: function (_self, index, param) {
      if (index > (_self.data.imgLists.length - 1)) {
        //全部上传完成
        var uploadedims = [];
        _self.data.imgLists.forEach(function (item, k) {
          uploadedims.push(item);
        });
        this.triggerEvent('uploaded', uploadedims);
        return;
      }
      var tmpImg = _self.data.imgLists[index];
      var self_url = tmpImg.url;
      if (tmpImg.url.indexOf("ok") != -1) {
        self_url = tmpImg.fileUrl;
      }
      if (tmpImg.progress != 0) { index++; _self.upload(_self, index, param); return; }
      // 检查上传域名
      if (_self.data.uploadServerUrl == '') { wx.showToast({ title: "请设置上传服务器地址", icon: "none" }); return; }
      // 创建上传对象
      const task = wx.uploadFile({
        url: _self.data.uploadServerUrl,
        filePath: self_url,
        name: 'img',
        formData: param,
        success: function (uploadRes) {
          uploadRes = JSON.parse(uploadRes.data);
          if (uploadRes.status != 'ok') {
            _self.resetprogress(index);
            wx.showToast({ title: uploadRes.data, icon: "none" });
            _self.uploadFail();
          } else {
            //上传图片成功
            _self.data.imgLists[index].fileId = uploadRes.fileId;
            _self.setData({ imgLists: _self.data.imgLists });
            setTimeout(function () { index++; _self.upload(_self, index, param); }, 200);

          }
        },
        fail: function (e) {
          _self.resetprogress(index);
          wx.showToast({ title: "上传图片失败,请重试", icon: "none" });
          _self.uploadFail();
        }
      });
      task.onProgressUpdate(function (res) {
        _self.data.imgLists[index].progress = res.progress;
        _self.setData({ imgLists: _self.data.imgLists });
      });
    },
    addImg: function () {
      var _self = this;
      var num = this.data.maxFileNumber - this.data.imgLists.length;
      if (num < 1) { return false; }
      wx.showLoading({ title: "" });

      wx.chooseMessageFile({
        count: num,
        type: 'file',
        success(res) {
          // tempFilePath可以作为img标签的src属性显示图片
          res.tempFiles.forEach(function (files, index) {
            var suffix = files.path.substr(files.path.lastIndexOf(".") + 1);
            if (_self.data.ext.indexOf(suffix.toLowerCase()) != -1) {
              _self.data.imgLists.push({
                url: files.path,
                progress: 0
              });
            } else {
              _self.data.imgLists.push({
                url: "../../libs/ok.png",
                fileUrl: files.path,
                progress: 0
              });
            }

          })
          _self.setData({ imgLists: _self.data.imgLists });
          _self.triggerEvent('change', _self.data.imgLists);
          wx.hideLoading();
        },
        fail: function () {
          wx.hideLoading();
        }
      })

    },
    removeImg: function (e) {
      var index = e.currentTarget.id.replace('grace-items-img-', '');
      this.data.imgLists.splice(index, 1);
      this.setData({ imgLists: this.data.imgLists });
      this.triggerEvent('change', this.data.imgLists);
    },
    uploadFail: function () {
      this.triggerEvent('uploaderror');
    },
    //重置进度
    resetprogress: function (index) {
      setTimeout(() => { this.data.imgLists[index].progress = 0; this.setData({ imgLists: this.data.imgLists }); }, 1000);
    }
  }
})
