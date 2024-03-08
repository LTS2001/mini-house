import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import Navbar from '@/auxiliary/components/navbar';
import { Location, Search } from '@nutui/icons-react-taro';
import { Image, Text, View } from '@tarojs/components';
import { Input } from '@nutui/nutui-react-taro';
import Taro, { showToast } from '@tarojs/taro';
import MapBusiness from '@/auxiliary/business/MapBusiness';
import './index.less';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import locationStore from '@/stores/LocationStore';
import HouseInfoBusiness from '@/auxiliary/business/HouseInfoBusiness';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import UserLandlordBusiness from '@/auxiliary/business/UserLandlordBusiness';
import { UserLandlordEntity } from '@/auxiliary/entities/UserLandlordEntity';
import houseStore from '@/stores/HouseStore';
import userStore from '@/stores/UserStore';
import LinkCollectBusiness from '@/auxiliary/business/LinkCollectBusiness';

const SlotComp = () => {
  const handleSelectAddress = () => {

  };
  return (
    <View
      onClick={ handleSelectAddress }
      className='slot-comp-container'
    >
      <View className='item-wrap location-wrap'>
        <Location
          color='var(--font-first)'
          size={ 16 }
        />
        <Text className='location-text'>{ locationStore.title }</Text>
      </View>
      <View className='item-wrap search-wrap'>
        <Search
          size={ 16 }
        />
        <Input placeholder='房屋名称/房东名称/地址'/>
      </View>
    </View>
  );
};

const TenantMarketComp = () => {
  const {setEditorCurHouses} = houseStore;
  const {setCurrentLandlord} = userStore;
  // 房屋列表
  const [houses, setHouses] = useState<Array<HouseInfoEntity.IResultHouseInfos>>([]);
  // 房东列表
  const [landlordList, setLandlordList] = useState<Array<UserLandlordEntity.IUserLandlord>>([]);
  // 收藏列表
  const [collectedList, setCollectList] = useState<Array<{ houseId: number, count: number }>>([]);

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
    const res: any = await HouseInfoBusiness.getHousesByPage();
    if (res instanceof Array) {
      setHouses(res);
      const landlordIds: number[] = res.map(item => item.landlordId);
      // 获取房东信息
      const landlordList: any = await UserLandlordBusiness.getUsersByIds([...new Set(landlordIds)].join(','));
      landlordList instanceof Array && setLandlordList(l => [...l, ...landlordList]);

    }
  };

  /**
   * 获取房屋收藏信息
   */
  const getHouseCollectNum = async () => {
    if (houses instanceof Array && houses[0]?.houseId) {
      const collectList: any = await LinkCollectBusiness.getCollectHouseNum(
        houses.map(house => house?.houseId).join(',')!
      );
      setCollectList(collect => [...collect, ...collectList]);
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
  const toHouseInfo = (houses: HouseInfoEntity.IResultHouseInfos) => {
    // 将当前点击查看的房屋信息存入store里面
    setEditorCurHouses(houses);
    // 将当前房屋的房东存储store里面
    setCurrentLandlord(getLandlordInfo(houses.landlordId));
    Taro.navigateTo({
      url: '/pages/tenantLookHouse/index',
    });
  };

  /**
   * 获取当前房屋的收藏数量
   * @param houseId 房屋id
   */
  const getCurrentHouseCollectNum = (houseId: number) => {
    return collectedList.find(c => c.houseId === houseId)?.count || 0;
  };

  return (
    <Navbar
      isSlot={ true }
      bgColor='var(--mini-first)'
      mode='home'
      SlotComp={ SlotComp }
      className='market-container'
    >
      <View className='market-main'>
        {
          houses?.map((house, idx: number) => {
            return (
              <View className='market-card' key={ idx } onTap={ () => toHouseInfo(house) }>
                <Image
                  src={ `${ ImgUrl.SERVER_ROOT }/${ getHouseFirstImg(house.headImg) || 'female.png' }` }
                  mode='aspectFill'
                  className='card-img'
                />
                <View className='house-info'>
                  <View className='house-name'>{ house.name }</View>
                  <View className='info'>
                    <View className='collect'>
                      <Text>{ getCurrentHouseCollectNum(house.houseId) }</Text>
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
                      src={ `${ ImgUrl.SERVER_ROOT }/${ getLandlordInfo(house.landlordId)?.headImg || 'male.png' }` }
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
