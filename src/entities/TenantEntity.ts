import { LandlordEntity } from "./LandlordEntity";

export declare namespace TenantEntity {
  interface ITenant {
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

  interface IChatSessionTenant extends ITenant {
    /**
     * chat session中的对方id
     */
    otherId: string;
  }

  interface ITenantVerification extends LandlordEntity.ILandlordVerification{

  }
}