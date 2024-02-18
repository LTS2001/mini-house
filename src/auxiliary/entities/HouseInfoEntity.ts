export declare namespace HouseInfoEntity {
  interface IHouseInfo {
    id: number;
    /**
     * 房屋名称
     */
    name: string;
    /**
     * 房屋面积
     */
    area: number;
    /**
     * 价格
     */
    price: number;
    /**
     * 押金月数
     */
    depositNumber: number;
    /**
     * 付月数
     */
    priceNumber: number;
    /**
     * 楼层
     */
    floor: number;
    /**
     * 朝向 -> 1：东，2：西，3：南，4：北
     */
    toward: number;
    /**
     * 卫生间 -> 0：没有，1：独立，2：公用
     */
    toilet: number;
    /**
     * 厨房 -> 0：没有，1：独立，2：公用
     */
    kitchen: number;
    /**
     * 阳台 -> 1：有，0：没有
     */
    balcony: number;
    /**
     * 水费
     */
    waterFee: number;
    /**
     * 电费
     */
    electricityFee: number;
    /**
     * 网费
     */
    internetFee: number;
    /**
     * 燃气费
     */
    fuelFee: number;
    /**
     * 房东id
     */
    landlordId: number;
    /**
     * 地址id
     */
    addressId: number;
    /**
     * 上级房间id
     */
    parentId?: number;
    /**
     * 备注
     */
    note?: string;
    /**
     * 房屋图片
     */
    headImg?: string;
    /**
     * 状态 ->1：待租，2：已租，3：删除
     */
    status: number;
    /**
     * 创建时间
     */
    createdAt: Date;
    /**
     * 最近更新时间
     */
    updatedAt: Date;
  }
}

export declare namespace HouseRequest {
  interface IHouseReq {
    /**
     * 房屋名称
     */
    name: string;
    /**
     * 房屋面积
     */
    area: number;
    /**
     * 价格
     */
    price: number;
    /**
     * 押金月数
     */
    depositNumber: number;
    /**
     * 付月数
     */
    priceNumber: number;
    /**
     * 楼层
     */
    floor: number;
    /**
     * 朝向 -> 1：东，2：西，3：南，4：北
     */
    toward: number;
    /**
     * 卫生间 -> 0：没有，1：独立，2：公用
     */
    toilet: number;
    /**
     * 厨房 -> 0：没有，1：独立，2：公用
     */
    kitchen: number;
    /**
     * 阳台 -> 1：有，0：没有
     */
    balcony: number;
    /**
     * 水费
     */
    waterFee: number;
    /**
     * 电费
     */
    electricityFee: number;
    /**
     * 网费
     */
    internetFee: number;
    /**
     * 燃气费
     */
    fuelFee: number;
    /**
     * 上级房间id
     */
    parentId?: number;
    /**
     * 备注
     */
    note?: string;
    /**
     * 房屋图片
     */
    headImg?: string;
    /**
     * 状态 ->1：待租，2：已租，3：删除
     */
    status?: number;
    /**
     * 地址名称
     */
    addressName: string;
    /**
     * 地址信息
     */
    addressInfo: string;
    /**
     * 经度
     */
    longitude: number;
    /**
     * 纬度
     */
    latitude: number;
  }
}