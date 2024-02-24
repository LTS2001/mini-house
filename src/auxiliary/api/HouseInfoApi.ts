import request from "@/auxiliary/request";
import {HouseInfoEntity} from "@/auxiliary/entities/HouseInfoEntity";

const prefix = '/house/info';

export default class HouseInfoApi {
  /**
   * 添加房屋信息
   * @param houseReq 房屋信息
   */
  static addHouseInfo(houseReq: HouseInfoEntity.IAddHouseReq) {
    return request({
      method: 'POST',
      url: prefix,
      data: houseReq,
    })
  }

  /**
   * 更新房屋信息
   * @param houseReq 房屋信息
   */
  static updateHouseInfo(houseReq: HouseInfoEntity.IUpdateHouseReq) {
    return request({
      method: 'PUT',
      url: prefix,
      data: houseReq,
    })
  }

  /**
   * 获取房屋信息
   */
  static getHouseInfo() {
    return request({
      method: 'GET',
      url: prefix,
      data: null,
    })
  }

  /**
   * 删除房屋图片
   * @param data data
   */
  static delHouseImg(data: { houseId: number, imgName: string }) {
    return request({
      method: 'DELETE',
      url: prefix + '/img',
      data,
    })
  }
}