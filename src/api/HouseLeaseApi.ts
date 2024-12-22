import request from '@/request';
import BusinessConstant from '@/constant/BusinessConstant';

const PREFIX = BusinessConstant.ROOT_SERVER + '/lease';

export default class HouseLeaseApi {
  /**
   * 添加租赁记录
   * @param data
   */
  static addLease(data: { houseId: number, tenantId: number, landlordId: number, leaseMonths: number }) {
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

  /**
   * 获取租客的租赁申请（待处理）
   */
  static getTenantLeasePendingTodoByLandlordId() {
    return request({
      method: 'GET',
      url: `${ PREFIX }/pending`
    });
  }

  /**
   * 更新租赁记录状态
   * @param data
   */
  static updateLeaseStatus(data: { landlordId: number, tenantId: number, houseId: number, status: number }) {
    return request({
      method: 'PUT',
      url: PREFIX,
      data
    });
  }

  /**
   * 租客退租
   * @param leaseId
   */
  static tenantRefund(leaseId: number) {
    return request({
      method: 'PUT',
      url: `${ PREFIX }/refund`,
      data: {
        leaseId
      }
    });
  }

  /**
   * 获取租客退租历史
   * @param tenantId
   */
  static getTenantRefundHistory(tenantId: number) {
    return request({
      method: 'GET',
      url: `${ PREFIX }/refund?tenantId=${ tenantId }`
    });
  }

  /**
   * 获取房屋的租赁状态（返回租赁的租客信息）
   * @param houseId
   */
  static getLeaseByHouseId(houseId: number) {
    return request({
      method: 'GET',
      url: `${ PREFIX }/houseId?houseId=${ houseId }`
    });
  }
}