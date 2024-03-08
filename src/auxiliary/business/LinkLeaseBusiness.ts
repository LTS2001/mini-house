import LinkLeaseApi from '@/auxiliary/api/LinkLeaseApi';

export default class LinkLeaseBusiness {
  /**
   * 添加租赁记录
   * @param data
   */
  static addLease(data: { houseId: number, tenantId: number }) {
    return LinkLeaseApi.addLease(data);
  }

  /**
   * 获取租赁记录状态
   * @param houseId 房屋id
   * @param tenantId 租客id
   */
  static getLeaseStatus(houseId: number, tenantId: number) {
    return LinkLeaseApi.getLeaseStatus(houseId, tenantId);
  }
}