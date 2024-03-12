import HouseLeaseApi from '@/api/HouseLeaseApi';

export default class HouseLeaseBusiness {
  /**
   * 添加租赁记录
   * @param data
   */
  static addLease(data: { houseId: number, tenantId: number, landlordId: number }) {
    return HouseLeaseApi.addLease(data);
  }

  /**
   * 获取租赁记录状态
   * @param houseId 房屋id
   * @param tenantId 租客id
   */
  static getLeaseStatus(houseId: number, tenantId: number) {
    return HouseLeaseApi.getLeaseStatus(houseId, tenantId);
  }
}