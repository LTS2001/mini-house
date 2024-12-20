export declare namespace LandlordEntity {
  interface ILandlord {
    id: number;
    /**
     * 用户名称
     */
    name: string;
    /**
     * 备注
     */
    remark?: string;
    /**
     * 手机号
     */
    phone: string;
    /**
     * 微信openId
     */
    openId?: string;
    /**
     * 微信unionId
     */
    unionId?: string;
    /**
     * 微信sessionKey
     */
    sessionKey?: string;
    /**
     * 用户来源->1：微信
     */
    sourceType?: number;
    /**
     * 状态->1：正常，2：停用，3：删除
     */
    status?: number;
    /**
     * 头像
     */
    headImg?: string;
    /**
     * 创建日期
     */
    createdAt?: Date;
    /**
     * 最近更新日期
     */
    updatedAt?: Date;
  }

  interface IChatSessionLandlord extends ILandlord {
    /**
     * chat session中的对方id
     */
    otherId: string;
  }

  interface ILandlordVerification {
    identityName: string;
    identitySex: number;
    identityNation: string;
    identityBorn: string;
    identityAddress: string;
    identityNumber: string;
    identityImg: string;
  }
}
