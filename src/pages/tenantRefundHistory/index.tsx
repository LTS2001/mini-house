import { observer } from 'mobx-react-lite';
import Navbar from '@/components/Navbar';
import systemStore from '@/stores/SystemStore';
import { View } from '@tarojs/components';
import { useEffect, useState } from 'react';
import HouseLeaseBusiness from '@/business/HouseLeaseBusiness';
import userStore from '@/stores/UserStore';
import { LeaseEntity } from '@/entities/LeaseEntity';
import EmptyComp from '@/components/Empty';
import TenantHouseCard from '@/components/TenantHouseCard';
import './index.less';

function TenantRefundHistory() {
  const {user} = userStore;
  const [leaseRefundList, setLeaseRefundList] = useState<LeaseEntity.IHouseLease[]>();
  const getRefundHistory = async (tenantId: number) => {
    // 获取退租的租赁信息
    const leaseRefundList: any = await HouseLeaseBusiness.getTenantRefundHistory(tenantId);
    setLeaseRefundList(leaseRefundList);
  };
  useEffect(() => {
    user?.id && getRefundHistory(user.id);
  }, []);

  return (
    <Navbar
      title='租房历史'
      mode='back'
      bgColor='var(--mini-first)'
      color='var(--font-second)'
    >
      <View
        className='tenant-refund-history-container home-container'
        style={ {height: systemStore.haveNavbarNotTabbarHeight} }
      >
        {
          leaseRefundList?.length ?
            leaseRefundList?.map((leaseRefund: LeaseEntity.IHouseLease, idx: number) => {
              const {
                houseName,
                landlordImg,
                landlordName,
                houseImg,
                price,
                updatedAt,
                provinceName,
                cityName,
                areaName,
                addressInfo
              } = leaseRefund;
              return (
                <TenantHouseCard
                  key={ idx }
                  houseName={ houseName }
                  landlordImg={ landlordImg }
                  landlordName={ landlordName }
                  houseImg={ JSON.parse(houseImg)[0] }
                  housePrice={ price }
                  date={ updatedAt }
                  dateText='退租时间：'
                  statusText='已退租'
                  statusBg='var(--mini-fifth)'
                  address={ `${ provinceName }${ cityName }${ areaName }${ addressInfo }` }
                />
              );
            }) : <EmptyComp text='暂无租房历史'/>
        }
      </View>
    </Navbar>
  );
}


export default observer(TenantRefundHistory);