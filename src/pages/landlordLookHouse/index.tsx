import Navbar from '@/components/Navbar';
import './index.less';
import houseStore from '@/stores/HouseStore';
import HouseImageList from '@/components/HouseImageList';
import ShowCollectFees from '@/components/ShowCollectFees';
import ShowHouseMessage from '@/components/ShowHouseMessage';
import { useEffect, useState } from 'react';
import { HouseEntity } from '@/entities/HouseEntity';

export default function HouseInfo() {
  // 房屋信息
  const [houses, setHouses] = useState<HouseEntity.IResultHouse>();

  useEffect(() => {
    const houses: HouseEntity.IResultHouse = houseStore.currentHouses;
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
      <HouseImageList imgList={ JSON.parse(houses?.houseImg || '[]') }/>
      <ShowCollectFees houses={ houses }/>
      <ShowHouseMessage houses={ houses }/>
    </Navbar>
  );
}