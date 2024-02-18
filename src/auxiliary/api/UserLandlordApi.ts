import request from "../request";


const prefix = '/user/landlord';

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
      url: `${prefix}`,
      data: null,
    })
  }

  /**
   * 更新用户
   * @param data 需要更新的数据
   */
  static updateUser(data: { name?: string, remark?: string }) {
    return request({
      method: 'PUT',
      url: `${prefix}`,
      data,
    })
  }
}