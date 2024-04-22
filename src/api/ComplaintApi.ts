import BusinessConstant from '@/constant/BusinessConstant';
import request from '@/request';
import { ComplaintEntity } from '@/entities/ComplaintEntity';

const PREFIX = BusinessConstant.ROOT_SERVER + '/complaint';

export default class ComplaintApi {
  /**
   * 添加投诉记录
   * @param data
   */
  static addComplaint(data: ComplaintEntity.IAddComplaint) {
    return request({
      method: 'POST',
      url: `${ PREFIX }`,
      data,
    });
  }

  /**
   * 通过租客id获取维修信息
   * @param complaintId
   * @param identity
   */
  static getComplaint(complaintId: number, identity: number) {
    return request({
      method: 'GET',
      url: `${ PREFIX }?complaintId=${ complaintId }&identity=${ identity }`
    });
  }

  /**
   * 通过房东id获取维修信息
   * @param tenantId
   */
  static getComplaintByLandlordId(landlordId: number) {
    return request({
      method: 'GET',
      url: `${ PREFIX }/landlord?landlordId=${ landlordId }`
    });
  }

  /**
   * 更新维修状态
   * @param reportId 维修id
   * @param status 状态
   */
  static updateComplaintStatus(reportId: number, status: number) {
    return request({
      method: 'PUT',
      url: PREFIX,
      data: {
        reportId,
        status,
      }
    });
  }
}