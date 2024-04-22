export declare namespace CommentEntity {
  interface IAddComment {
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
     * 租赁id
     */
    leaseId: number;
    /**
     * 房屋评分
     */
    houseScore: number;
    /**
     * 房东评分
     */
    landlordScore: number;
    /**
     * 评价
     */
    comment: string;
    /**
     * 图片地址
     */
    image: string;
  }

  interface IComment extends IAddComment {
    /**
     * 评论id
     */
    id: number;
    createdAt: Date;
    updatedAt: Date;
  }
}