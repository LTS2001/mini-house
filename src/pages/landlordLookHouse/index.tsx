import Navbar from '@/auxiliary/components/navbar';
import './index.less';
import houseStore from '@/stores/HouseStore';
import HouseImageList from '@/components/HouseImageList';
import ShowCollectFees from '@/components/ShowCollectFees';
import ShowHouseMessage from '@/components/ShowHouseMessage';
import { useEffect, useState } from 'react';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';

export default function HouseInfo() {
  // 房屋信息
  const [houses, setHouses] = useState<HouseInfoEntity.IResultHouseInfos>();

  useEffect(() => {
    const houses: HouseInfoEntity.IResultHouseInfos = houseStore.currentHouses;
    houses && setHouses(houses);

    return () => {
      houseStore.clearEditorCurHouses();
    };
  }, []);

  return (
    <Navbar
      mode='back'
      bgColor='var(--mini-third)'
      color='var(--font-second)'
      title={ houses?.name }
      className='landlord-look-container'
    >
      <HouseImageList houses={ houses }/>
      <ShowCollectFees houses={ houses }/>
      <ShowHouseMessage houses={ houses }/>
    </Navbar>
  );
}