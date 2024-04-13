export declare namespace ComplaintEntity {
  interface IBaseComplaint {
    complaintId: number;
    identity: number;
  }

  interface IAddComplaint extends IBaseComplaint {
    reason: string;
    image: string;
    video: string;
  }

  interface IComplaint extends IAddComplaint {
    status: number;
    createdAt: Date;
    updatedAt: Date;
  }
}