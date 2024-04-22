export declare namespace ComplaintEntity {
  interface IBaseComplaint {
    complaintId: number;
    identity: number;
  }

  interface IAddComplaint extends IBaseComplaint {
    phone: string;
    reason: string;
    image: string;
    video: string;
  }

  interface IComplaint extends IAddComplaint {
    id: number;
    status: number;
    createdAt: Date;
    updatedAt: Date;
  }
}
