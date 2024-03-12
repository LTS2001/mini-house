import request from '@/request';
import BusinessConstant from '@/constant/BusinessConstant';

const PREFIX = BusinessConstant.ROOT_SERVER + '/lease';

export default class HouseLeaseApi {
  /**
   * 添加租赁记录
   * @param data
   */
  static addLease(data: { houseId: number, tenantId: number, landlordId: number }) {
    return request({
      method: 'POST',
      url: `${ PREFIX }`,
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
      url: `${ PREFIX }?houseId=${ houseId }&tenantId=${ tenantId }`,
    });
  }
}