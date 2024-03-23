import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { makePhoneCall, navigateTo, showToast } from '@tarojs/taro';
import { HouseEntity } from '@/entities/HouseEntity';
import houseStore from '@/stores/HouseStore';
import Navbar from '@/components/Navbar';
import HouseImageList from '@/components/HouseImageList';
import ShowCollectFees from '@/components/ShowCollectFees';
import ShowHouseMessage from '@/components/ShowHouseMessage';
import './index.less';
import { Image, Text, View } from '@tarojs/components';
import ImageConstant from '@/constant/ImageConstant';
import { LandlordEntity } from '@/entities/LandlordEntity';
import userStore from '@/stores/UserStore';
import collectImg from '@/static/images/icon/collect.png';
import collectedImg from '@/static/images/icon/collected.png';
import PhoneImg from '@/static/images/icon/phone.png';
import ButtonComp from '@/components/Button';
import authStore from '@/stores/AuthStore';
import BusinessConstant from '@/constant/BusinessConstant';
import HouseLeaseBusiness from '@/business/HouseLeaseBusiness';
import AlterComp from '@/components/Alter';
import { HouseConstant } from '@/constant/HouseConstant';
import systemStore from '@/stores/SystemStore';
import useCollect from '@/hooks/useCollect';
import socketStore from '@/stores/SocketStore';
import AuthConstant from '@/constant/AuthConstant';

const TenantLookHouse = () => {
  const {updateHouseCollectList} = houseStore;
  const {leaseSocket} = socketStore;
  const {changeCollectStatus, getHouseCollectStatus} = useCollect();

  // 房屋信息
  const [houses, setHouses] = useState<HouseEntity.IResultHouse>();
  // 房东信息
  const [landlord, setLandlord] = useState<LandlordEntity.ILandlord>();
  // 已收藏
  const [collected, setCollected] = useState(false);
  // 租赁申请提示框
  const [leasePopupVisible, setLeasePopupVisible] = useState(false);
  // 租赁状态
  const [leaseState, setLeaseState] = useState(0);

  useEffect(() => {
    const houses: HouseEntity.IResultHouse = houseStore.currentHouses;
    houses && setHouses(houses);

    const landlord: LandlordEntity.ILandlord = userStore.currentLandlord;
    landlord && setLandlord(landlord);

    return () => {
      houseStore.clearEditorCurHouses();
    };
  }, []);

  /**
   * 打电话
   */
  const phoneLandlord = () => {
    landlord?.phone && makePhoneCall({
      phoneNumber: landlord.phone
    });
  };

  /**
   * 去改变房屋的收藏状态
   */
  const toChangeHouseCollectStatus = async () => {
    const res: any = await changeCollectStatus(houses?.houseId!, landlord?.id!, Number(!collected));
    setCollected(!collected);
    updateHouseCollectList(res.houseId, res.status);
  };

  /**
   * 获取当前房屋的收藏状态
   */
  const getCurrentHouseCollectStatus = async () => {
    if (houses?.houseId) {
      const status: number | null = await getHouseCollectStatus(houses.houseId);
      status && setCollected(Boolean(status));
    }
  };

  /**
   * 获取当前房屋的租赁状态
   */
  const getCurrentHouseLeaseStatue = async () => {
    // 未登录
    if (!authStore.isLogin) return;
    if (houses?.houseId && userStore.user?.id) {
      const res: any = await HouseLeaseBusiness.getLeaseStatus(houses?.houseId, userStore.user?.id);
      res?.status && setLeaseState(res.status);
    }
  };

  // 租客未登录进来，点击收藏或者租赁
  useEffect(() => {
    getCurrentHouseCollectStatus();
    getCurrentHouseLeaseStatue();
  }, [houses?.houseId, userStore.user?.id]);

  /**
   * 去租赁
   */
  const toLease = async () => {
    if (houses?.houseId && userStore.user?.id) {
      const res: any = await HouseLeaseBusiness.addLease({
        houseId: houses?.houseId,
        landlordId: landlord?.id!,
        tenantId: userStore.user?.id
      });
      if (!res.status) return;
      setLeaseState(res.status);
      showToast({
        title: '申请发送成功，等待处理！'
      });
      setLeasePopupVisible(false);
      leaseSocket.send({
        data: JSON.stringify({
          toIdentity: AuthConstant.LANDLORD,
          toId: landlord?.id!,
        }),
      });
    }
  };

  /**
   * 处理点击租赁按钮事件
   */
  const handleClickLeaseBtn = () => {
    if (!authStore.isLogin) {
      navigateTo({
        url: `/pages/login/index?execute=${ BusinessConstant.EXECUTE_BACK }`
      });
      return;
    }
    setLeasePopupVisible(true);
  };

  return (
    <Navbar
      mode='back'
      bgColor='var(--mini-third)'
      color='var(--font-second)'
      title={ houses?.name }
    >
      <View className='tenant-look-container' style={ {height: systemStore.haveNavbarNotTabbarHeight} }>
        <HouseImageList imgList={ JSON.parse(houses?.houseImg || '[]') }/>
        <View className='contact-landlord-wrap'>
          <View className='landlord-info'>
            <View className='flex items-center'>
              <Image
                src={ `${ ImageConstant.SERVER_ROOT }/${ landlord?.headImg || '/common/male.png' }` }
                className='landlord-head-img'/>
              <Text className='landlord-text'>{ landlord?.name }</Text>
            </View>
            <View>
              <Image
                src={ collected ? collectedImg : collectImg }
                className='icon'
                style={ {marginRight: '20px'} }
                onClick={ toChangeHouseCollectStatus }
              />
              <Image src={ PhoneImg } className='icon' onClick={ phoneLandlord }/>
            </View>
          </View>
          {
            leaseState === HouseConstant.HouseToLeaseMap.rejected || leaseState === HouseConstant.HouseToLeaseMap.rented ?
              <ButtonComp
                title='租赁'
                className='lease-btn'
                bgColor='var(--mini-third)'
                onClick={ handleClickLeaseBtn }
              /> :
              <View className='already-leased'>
                <View className='line'></View>
                <Text className='text'>已向房东发送租赁请求</Text>
                <View className='line'></View>
              </View>
          }
        </View>
        <ShowCollectFees houses={ houses }/>
        <ShowHouseMessage houses={ houses }/>
        <AlterComp
          visible={ leasePopupVisible }
          onClose={ () => setLeasePopupVisible(false) }
          onConfirm={ toLease }
          content='您的信息将会提供给房东，是否继续？'
        />
      </View>
    </Navbar>
  );
};

export default observer(TenantLookHouse);