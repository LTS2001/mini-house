export declare namespace ReportEntity {
  interface IBaseReport {
    /**
     * 房屋id
     */
    houseId: number;
    /**
     * 房东id
     */
    landlordId: number;
    /**
     * 租客id
     */
    tenantId: number;
    /**
     * 报修原因
     */
    reason: string;
    /**
     * 报修图片地址
     */
    image: string;
    /**
     * 报修视频地址
     */
    video: string;
  }

  interface IReport extends IBaseReport {
    /**
     * id
     */
    id: number;
    /**
     * 状态：0(未处理)，1(已处理)
     */
    status: number;
    /**
     * 申请报修时间
     */
    createdAt: Date;
    /**
     * 完成维修时间
     */
    updatedAt: Date;
  }

  interface IAddReportReq extends IBaseReport {

  }
}