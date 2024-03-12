import { observer } from 'mobx-react-lite';
import Navbar from '@/components/Navbar';
import HouseImageList from '@/components/HouseImageList';
import { Image, Text, View } from '@tarojs/components';
import ImageConstant from '@/constant/ImageConstant';
import PhoneImg from '@/static/images/icon/phone.png';
import ChartImg from '@/static/images/icon/chat.png';
import ButtonComp from '@/components/Button';
import ShowCollectFees from '@/components/ShowCollectFees';
import ShowHouseMessage from '@/components/ShowHouseMessage';
import leaseStore from '@/stores/LeaseStore';
import { makePhoneCall, navigateTo } from '@tarojs/taro';
import { CommonUtil } from '@/utils/CommonUtil';
import './index.less';
import TagComp from '@/components/Tag';
import systemStore from '@/stores/SystemStore';
import collectedImg from '@/static/images/icon/collected.png';
import collectImg from '@/static/images/icon/collect.png';
import { useEffect, useState } from 'react';
import useCollect from '@/hooks/useCollect';

const TenantLookLeaseHouse = () => {
  const {currentLeaseHouse} = leaseStore;
  const {changeCollectStatus, getHouseCollectStatus} = useCollect();
  // 已收藏
  const [collected, setCollected] = useState(false);
  /**
   * 打电话
   */
  const phoneLandlord = () => {
    currentLeaseHouse.landlordPhone && makePhoneCall({
      phoneNumber: currentLeaseHouse.landlordPhone
    });
  };

  /**
   * 房屋报修
   */
  const toReportHouse = () => {
    navigateTo({
      url: `/pages/report/index?houseId=${ currentLeaseHouse.houseId }&landlordId=${ currentLeaseHouse.landlordId }`
    });
  };

  /**
   * 获取当前房屋的收藏状态
   */
  const getCurrentHouseCollectStatus = async () => {
    if (currentLeaseHouse?.houseId) {
      const status: number | null = await getHouseCollectStatus(currentLeaseHouse.houseId);
      status && setCollected(Boolean(status));
    }
  };

  /**
   * 去改变房屋的收藏状态
   */
  const toChangeHouseCollectStatus = async () => {
    // 改变房屋的收藏状态
    await changeCollectStatus(currentLeaseHouse.houseId, currentLeaseHouse.landlordId, Number(!collected));
    setCollected(!collected);
  };

  useEffect(() => {
    getCurrentHouseCollectStatus();
  }, []);

  return (
    <Navbar
      mode='back'
      bgColor='var(--mini-third)'
      color='var(--font-second)'
      title={ currentLeaseHouse.houseName }
    >
      <View className='tenant-look-lease-house-container' style={ {height: systemStore.notTabbarContainerHeight} }>
        <HouseImageList imgList={ JSON.parse(currentLeaseHouse.houseImg || '[]') }/>
        <View className='contact-landlord-wrap'>
          <View className='landlord-info'>
            <View className='flex items-center'>
              <Image
                src={ `${ ImageConstant.SERVER_ROOT }/${ currentLeaseHouse.landlordImg || '/common/male.png' }` }
                className='landlord-head-img'/>
              <Text className='landlord-text'>{ currentLeaseHouse.landlordName }</Text>
            </View>
            <View>
              <Image
                src={ collected ? collectedImg : collectImg }
                className='icon'
                mode='heightFix'
                style={ {marginRight: '24px'} }
                onClick={ toChangeHouseCollectStatus }
              />
              <Image
                src={ PhoneImg }
                className='icon'
                mode='heightFix'
                onClick={ phoneLandlord }
                style={ {marginRight: '20px'} }
              />
              <Image src={ ChartImg } className='icon' mode='heightFix' style={ {width: '37px'} }/>
            </View>
          </View>
          <View className='time-wrap'>
            <View className='move-into-time'>
              <Text>入住时间</Text>
              <Text>{ CommonUtil.formatUtcTime(currentLeaseHouse.createdAt) }</Text>
            </View>
            <View className='already-time'>
              <Text>已入住</Text>
              <View className='flex items-center'>
                <TagComp
                  content={ CommonUtil.getDayNum(currentLeaseHouse.createdAt) }
                  bgColor='var(--mini-first)'
                />
                <Text>天</Text>
              </View>
            </View>
          </View>
          <ButtonComp
            title='房间报修'
            className='maintenance-btn'
            bgColor='var(--mini-third)'
            onClick={ toReportHouse }
          />
        </View>
        <ShowCollectFees houses={ currentLeaseHouse }/>
        <ShowHouseMessage houses={ currentLeaseHouse }/>
      </View>
    </Navbar>
  );
};

export default observer(TenantLookLeaseHouse);