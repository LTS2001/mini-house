import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { makePhoneCall, navigateTo, useDidShow, showToast } from '@tarojs/taro';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import houseStore from '@/stores/HouseStore';
import Navbar from '@/auxiliary/components/navbar';
import HouseImageList from '@/components/HouseImageList';
import ShowCollectFees from '@/components/ShowCollectFees';
import ShowHouseMessage from '@/components/ShowHouseMessage';
import './index.less';
import { Image, Text, View } from '@tarojs/components';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import { UserLandlordEntity } from '@/auxiliary/entities/UserLandlordEntity';
import userStore from '@/stores/UserStore';
import collectImg from '@/static/images/icon/collect.png';
import collectedImg from '@/static/images/icon/collected.png';
import PhoneImg from '@/static/images/icon/phone.png';
import ButtonComp from '@/components/Button';
import authenticateStore from '@/stores/AuthenticateStore';
import MainBusinessConstant from '@/auxiliary/constant/MainBusinessConstant';
import LinkCollectBusiness from '@/auxiliary/business/LinkCollectBusiness';
import LinkLeaseBusiness from '@/auxiliary/business/LinkLeaseBusiness';
import AlterComp from '@/components/Alter';

const TenantLookHouse = () => {
  // 房屋信息
  const [houses, setHouses] = useState<HouseInfoEntity.IResultHouseInfos>();
  // 房东信息
  const [landlord, setLandlord] = useState<UserLandlordEntity.IUserLandlord>();
  // 已收藏
  const [collected, setCollected] = useState(false);
  // 租赁申请提示框
  const [leasePopupVisible, setLeasePopupVisible] = useState(false);
  // 租赁状态
  const [leaseState, setLeaseState] = useState(0);

  useEffect(() => {
    const houses: HouseInfoEntity.IResultHouseInfos = houseStore.currentHouses;
    houses && setHouses(houses);

    const landlord: UserLandlordEntity.IUserLandlord = userStore.currentLandlord;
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
   * 收藏/取消收藏房屋
   */
  const collectHouse = async () => {
    // 判断是否登录，未登录则跳到登录页面
    !authenticateStore.isLogin && navigateTo({
      url: `/pages/login/index?execute=${ MainBusinessConstant.EXECUTE_BACK }`
    });
    await LinkCollectBusiness.addCollect({
      houseId: houses?.houseId!,
      tenantId: userStore.user.id,
      status: Number(!collected)
    });
    setCollected(!collected);
  };

  /**
   * 获取当前房屋的收藏状态
   */
  const getCurrentHouseCollectStatus = async () => {
    // 未登录
    if (!authenticateStore.isLogin) return;
    if (houses?.houseId && userStore.user.id) {
      const res: any = await LinkCollectBusiness.getCollectStatus(houses?.houseId, userStore.user.id);
      res?.status && setCollected(Boolean(res.status));
    }
  };

  /**
   * 获取当前房屋的租赁状态
   */
  const getCurrentHouseLeaseStatue = async () => {
    // 未登录
    if (!authenticateStore.isLogin) return;
    if (houses?.houseId && userStore.user.id) {
      const res: any = await LinkLeaseBusiness.getLeaseStatus(houses?.houseId, userStore.user.id);
      res?.status && setLeaseState(res.status);
    }
  };

  useDidShow(() => {
    getCurrentHouseCollectStatus();
  });

  useEffect(() => {
    getCurrentHouseCollectStatus();
    getCurrentHouseLeaseStatue();
  }, [houses?.houseId, userStore.user.id]);

  /**
   * 去租赁
   */
  const toLease = async () => {
    // connectSocket({
    //   url: `ws://echo.websocket.org/echo`,
    //   header: {
    //     'content-type': 'application/json'
    //   },
    //   success() {
    //     console.log('socket链接成功');
    //   }
    // });
    if (houses?.houseId && userStore.user.id) {
      const res: any = await LinkLeaseBusiness.addLease({
        houseId: houses?.houseId,
        tenantId: userStore.user.id
      });
      if (!res.status) return;
      setLeaseState(res.status);
      showToast({
        title: '申请发送成功，等待处理！'
      });
      setLeasePopupVisible(false);
    }
  };
  return (
    <Navbar
      mode='back'
      bgColor='var(--mini-third)'
      color='var(--font-second)'
      title={ houses?.name }
      className='tenant-look-container'
    >
      <HouseImageList houses={ houses }/>
      <View className='contact-landlord-wrap'>
        <View className='landlord-info'>
          <View className='flex items-center'>
            <Image
              src={ `${ ImgUrl.SERVER_ROOT }/${ landlord?.headImg || 'male.png' }` }
              className='landlord-head-img'/>
            <Text className='landlord-text'>{ landlord?.name }</Text>
          </View>
          <View>
            <Image
              src={ collected ? collectedImg : collectImg }
              className='icon'
              style={ {marginRight: '20px'} }
              onClick={ collectHouse }
            />
            <Image src={ PhoneImg } className='icon' onClick={ phoneLandlord }/>
          </View>
        </View>
        {
          leaseState === 0 ?
            <ButtonComp
              title='租赁'
              className='lease-btn'
              bgColor='var(--mini-third)'
              onClick={ () => setLeasePopupVisible(true) }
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
    </Navbar>
  );
};

export default observer(TenantLookHouse);