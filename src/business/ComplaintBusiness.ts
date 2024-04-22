import ComplaintApi from '@/api/ComplaintApi';
import { ComplaintEntity } from '@/entities/ComplaintEntity';

export default class ComplaintBusiness {
  /**
   * 添加投诉记录
   * @param data
   */
  static addComplaint(data: ComplaintEntity.IAddComplaint) {
    return ComplaintApi.addComplaint(data);
  }

  /**
   * 通过租客id获取维修信息
   * @param tenantId
   */
  static getComplaint(complaintId: number, identity: number) {
    return ComplaintApi.getComplaint(complaintId, identity);
  }

  /**
   * 通过房东id获取维修信息
   * @param tenantId
   */
  static getComplaintByLandlordId(landlordId: number) {
    return ComplaintApi.getComplaintByLandlordId(landlordId);
  }

  /**
   * 更新维修状态
   * @param reportId 维修id
   * @param status 状态
   */
  static updateComplaintStatus(reportId: number, status: number) {
    return ComplaintApi.updateComplaintStatus(reportId, status);
  }
}