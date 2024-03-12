import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import Navbar from '@/components/Navbar';
import { Location, Search } from '@nutui/icons-react-taro';
import { Image, Text, View } from '@tarojs/components';
import { Input } from '@nutui/nutui-react-taro';
import Taro, { showToast } from '@tarojs/taro';
import MapBusiness from '@/business/MapBusiness';
import './index.less';
import ImageConstant from '@/constant/ImageConstant';
import locationStore from '@/stores/LocationStore';
import HouseBusiness from '@/business/HouseBusiness';
import { HouseEntity } from '@/entities/HouseEntity';
import LandlordBusiness from '@/business/LandlordBusiness';
import { UserLandlordEntity } from '@/entities/LandlordEntity';
import houseStore from '@/stores/HouseStore';
import userStore from '@/stores/UserStore';
import HouseCollectBusiness from '@/business/HouseCollectBusiness';
import systemStore from '@/stores/SystemStore';

const SlotComp = () => {
  const handleSelectAddress = () => {

  };
  return (
    <View
      onClick={ handleSelectAddress }
      className='slot-comp-container'
      id='navbar-comp'
    >
      <View className='item-wrap location-wrap'>
        <Location
          color='var(--font-first)'
          size={ 16 }
        />
        <Text className='location-text'>{ locationStore.title }</Text>
      </View>
    </View>
  );
};

const TenantMarketComp = () => {
  const {setEditorCurHouses, setHouseCollectList, houseCollectList} = houseStore;
  const {setCurrentLandlord} = userStore;
  // 房屋列表
  const [houses, setHouses] = useState<Array<HouseEntity.IResultHouse>>([]);
  // 房东列表
  const [landlordList, setLandlordList] = useState<Array<UserLandlordEntity.IUserLandlord>>([]);

  useEffect(() => {
    Taro.getFuzzyLocation({
      type: 'gcj02',
      success(res) {
        MapBusiness.getLocationName(res.latitude, res.longitude);
      },
      fail(_) {
        showToast({
          title: '获取位置失败！',
          icon: 'error'
        });
      }
    });
    getHouses();
  }, []);

  /**
   * 获取全部房屋
   */
  const getHouses = async () => {
    const res: any = await HouseBusiness.getHousesByPage();
    if (res instanceof Array) {
      setHouses(res);
      const landlordIds: number[] = res.map(item => item.landlordId);
      // 获取房东信息
      const landlordList: any = await LandlordBusiness.getLandlordByIds([...new Set(landlordIds)].join(','));
      landlordList instanceof Array && setLandlordList(l => [...l, ...landlordList]);
    }
  };

  /**
   * 获取房屋收藏信息
   */
  const getHouseCollectNum = async () => {
    if (houses instanceof Array && houses[0]?.houseId) {
      const collectList: any = await HouseCollectBusiness.getCollectHouseNum(
        houses.map(house => house?.houseId).join(',')!
      );
      setHouseCollectList([...houseCollectList, ...collectList]);
    }
  };
  useEffect(() => {
    getHouseCollectNum();
  }, [houses]);

  useEffect(() => {
    Taro.connectSocket({
      url: 'ws://192.168.1.5:7002',
      header: {'content-type': 'application/json'},
      protocols: ['protocol1'],
      success: function () {
        console.log('connect success');
      }
    }).then(task => {
      task.onOpen(function () {
        console.log('onOpen');
        task.send({data: 'xxx'});
      });
      task.onMessage(function (msg) {
        console.log('onMessage: ', msg);
        // task.close()
      });
      task.onError(function (e) {
        console.log('onError', e);
      });
      task.onClose(function (e) {
        console.log('onClose: ', e);
      });
    });

    // const socket = io('ws://192.168.1.5:7002/tenant');
    // socket.on('connect', () => {
    //   console.log('connect');
    // });

  }, []);
  /**
   * 获取房东信息
   * @param landlordId 房东id
   */
  const getLandlordInfo = (landlordId?: number) => {
    return landlordList?.find(item => item.id === landlordId);
  };

  /**
   * 获取房屋第一张图片
   * @param imgList
   */
  const getHouseFirstImg = (imgList: string = '') => {
    return JSON.parse(imgList)[0];
  };

  /**
   * 查看当前房屋详情信息
   * @param houses 当前房屋信息
   */
  const toHouseInfo = (houses: HouseEntity.IResultHouse) => {
    // 将当前点击查看的房屋信息存入store里面
    setEditorCurHouses(houses);
    // 将当前房屋的房东存储store里面
    setCurrentLandlord(getLandlordInfo(houses.landlordId));
    Taro.navigateTo({
      url: '/pages/tenantLookHouse/index',
    });
  };

  return (
    <Navbar
      isSlot={ true }
      bgColor='var(--mini-first)'
      mode='home'
      SlotComp={ SlotComp }
      className='market-container'
    >
      <View className='search-wrap'>
        <View className='input-wrap'>
          <Search
            size={ 16 }
          />
          <Input placeholder='房屋名称/房东名称/地址'/>
        </View>
      </View>
      <View className='market-main' style={ {height: `calc(${ systemStore.haveNavbarContainerHeight } - 40px)`} }>
        {
          houses?.map((house, idx: number) => {
            return (
              <View className='market-card' key={ idx } onTap={ () => toHouseInfo(house) }>
                <Image
                  src={ `${ ImageConstant.SERVER_ROOT }/${ getHouseFirstImg(house.houseImg) || 'female.png' }` }
                  mode='aspectFill'
                  className='card-img'
                />
                <View className='house-info'>
                  <View className='house-name'>{ house.name }</View>
                  <View className='info'>
                    <View className='collect'>
                      <Text>{ houseCollectList.find(c => c.houseId === house.houseId)?.count }</Text>
                      <Text>收藏</Text>
                    </View>
                    <View className='price font-bold'>
                      <Text>￥</Text>
                      <Text>{ house.price }</Text>
                      <Text>/月</Text>
                    </View>
                  </View>
                  <View className='landlord-info'>
                    <Image
                      src={ `${ ImageConstant.SERVER_ROOT }/${ getLandlordInfo(house.landlordId)?.headImg || '/common/male.png' }` }
                      className='landlord-head-img'
                    />
                    <Text className='landlord-text'>{ getLandlordInfo(house.landlordId)?.name }</Text>
                  </View>
                </View>
              </View>
            );
          })
        }

      </View>
    </Navbar>
  );
};

export default observer(TenantMarketComp);
