import { LeaseEntity } from '@/entities/LeaseEntity';

export declare namespace CollectEntity {
  interface IHouseCollect extends Omit<LeaseEntity.IHouseLease, 'leaseId' | 'status'> {
    /**
     * 收藏id
     */
    collectId: number;
    /**
     * 收藏状态：0（未收藏）1（已收藏）
     */
    status: number;
  }
}