import request from '../request';
import MainBusinessConstant from '@/auxiliary/constant/MainBusinessConstant';

const ROOT = MainBusinessConstant.ROOT_SERVER;
const PREFIX = '/user/landlord';

export default class UserLandlordApi {

  /**
   * 登录
   * @param phone 手机号
   */
  static login(phone: string) {
    return request({
      method: 'POST',
      url: `${ ROOT }${ PREFIX }/login`,
      data: {
        phone,
      },
    });
  }

  /**
   * 获取用户信息
   */
  static getUser() {
    return request({
      method: 'GET',
      url: `${ ROOT }${ PREFIX }`,
      data: null,
    });
  }

  /**
   * 更新用户
   * @param data 需要更新的数据
   */
  static updateUser(data: { name?: string, remark?: string }) {
    return request({
      method: 'PUT',
      url: `${ ROOT }${ PREFIX }`,
      data,
    });
  }

  /**
   * 通过id列表获取用户信息列表
   * @param ids
   */
  static getUsersByIds(ids: string) {
    return request({
      method: 'GET',
      url: `${ ROOT }${ PREFIX }/list?ids=${ ids }`,
      data: null
    });
  }
}