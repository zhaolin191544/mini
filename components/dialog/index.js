Component({  
  properties: {  
    visible: {  
      type: Boolean,  
      value: true  
    },  
    title: {  
      type: String,  
      value: '提示'  
    },  
    message: {  
      type: String,  
      value: ''  
    },  
    confirmUrl: {  
      type: String,  
      value: ''  
    },
    column: {  
      type: String,  
      value: ''  
    },
    laFlag: {  
      type: String,  
      value: ''  
    }  
  },  
  methods: {  
    onCancel() {  
      this.setData({  
        visible: false  
      });  
      this.triggerEvent('cancel');  
    },  
    onConfirm() {  
      if (this.data.confirmUrl) {  
        wx.reLaunch({
          url: this.data.confirmUrl  
        })
      }  
      this.setData({  
        visible: false  
      });  
      this.triggerEvent('confirm');  
    }  
  }  
});
