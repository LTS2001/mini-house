import WechatApi from "@/api/WechatApi";

export default class WechatBusiness {
  /**
   * 获取微信的openid
   * @param 微信wx.login接口返回的code
   */
  static getWechatOPenId(code: string) {
    return WechatApi.getWechatOPenId(code);
  }
}
