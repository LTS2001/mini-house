export declare namespace UserLandlordEntity {
  interface IUserLandlord {
    id: number;
    /**
     * 用户名称
     */
    name: string;
    /**
     * 备注
     */
    remark: string | null;
    /**
     * 手机号
     */
    phone: string;
    /**
     * 微信openId
     */
    openId: string | null;
    /**
     * 微信unionId
     */
    unionId: string | null;
    /**
     * 微信sessionKey
     */
    sessionKey: string | null;
    /**
     * 用户来源->1：微信
     */
    sourceType: number | null;
    /**
     * 状态->1：正常，2：停用，3：删除
     */
    status: number | null;
    /**
     * 头像
     */
    headImg: string | null;
    /**
     * 创建日期
     */
    createdAt: Date | null;
    /**
     * 最近更新日期
     */
    updatedAt: Date | null;
  }
}