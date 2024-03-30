import { observer } from 'mobx-react-lite';
import Navbar from '@/components/Navbar';
import './index.less';
import houseStore from '@/stores/HouseStore';
import HouseImageList from '@/components/HouseImageList';
import ShowCollectFees from '@/components/ShowCollectFees';
import ShowHouseMessage from '@/components/ShowHouseMessage';
import { useEffect } from 'react';

function LandlordLookHouse() {
  const {currentHouse} = houseStore;

  useEffect(() => {
    return () => {
      houseStore.clearEditorCurrentHouse();
    };
  }, []);

  return (
    <Navbar
      mode='back'
      bgColor='var(--mini-third)'
      color='var(--font-second)'
      title={ currentHouse?.name }
      className='landlord-look-container'
    >
      <HouseImageList imgList={ JSON.parse(currentHouse?.houseImg || '[]') }/>
      <ShowCollectFees houses={ currentHouse }/>
      <ShowHouseMessage houses={ currentHouse }/>
    </Navbar>
  );
}

export default observer(LandlordLookHouse);