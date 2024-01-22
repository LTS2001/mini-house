import request from "../request";


const prefix = '/landlord';

export default class UserLandlordApi {

  /**
   * 登录
   * @param phone 手机号
   */
  static login(phone: string) {
    return request({
      method: 'POST',
      url: `${prefix}/login`,
      data: {
        phone,
      },
    })
  }

  /**
   * 获取用户信息
   */
  static getUser() {
    return request({
      method: 'GET',
      url: `${prefix}/user`,
      data: null,
    })
  }
}