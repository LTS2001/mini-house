export declare namespace RentBillEntity {
  interface IAddRentBillReq {
    /**
     * 房东id
     */
    landlordId: number;
    /**
     * 租客id
     */
    tenantId: number;
    /**
     * 房屋id
     */
    houseId: number;
    /**
     * 上个月的电表记录值
     */
    lastElectricityMeter: number;
    /**
     * 电表记录值
     */
    electricityMeter: number;
    /**
     * 上个月的水表记录值
     */
    lastWaterMeter: number;
    /**
     * 水表记录值
     */
    waterMeter: number;
    /**
     * 上个月的燃气表记录值
     */
    lastFuelMeter: number;
    /**
     * 燃气表记录值
     */
    fuelMeter: number;
    /**
     * 账单年月份
     */
    billDate: string;
    /**
     * 账单的总钱数
     */
    totalPrice: number;
  }

  interface IRentBill extends IAddRentBillReq {
    /**
     * 账单id
     */
    id: number;
    /**
     * 账单创建时间
     */
    createdAt: string | Date;
    /**
     * 账单更新时间
     */
    updatedAt: string | Date;
  }

  interface IRentBillDateReq {
    /**
     * 房东id
     */
    landlordId: number;
    /**
     * 租客id
     */
    tenantId: number;
    /**
     * 房屋id
     */
    houseId: number;
    /**
     * 账单年月份
     */
    billDate: string;
  }
}
