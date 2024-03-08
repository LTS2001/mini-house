import request from '@/auxiliary/request';
import MainBusinessConstant from '@/auxiliary/constant/MainBusinessConstant';

const ROOT = MainBusinessConstant.ROOT_SERVER;
const PREFIX = '/lease';

export default class LinkLeaseApi {
  /**
   * 添加租赁记录
   * @param data
   */
  static addLease(data: { houseId: number, tenantId: number }) {
    return request({
      method: 'POST',
      url: `${ ROOT }${ PREFIX }`,
      data
    });
  }


  /**
   * 获取租赁记录状态
   * @param houseId 房屋id
   * @param tenantId 租客id
   */
  static getLeaseStatus(houseId: number, tenantId: number) {
    return request({
      method: 'GET',
      url: `${ ROOT }${ PREFIX }?houseId=${ houseId }&tenantId=${ tenantId }`,
      data: null
    });
  }
}