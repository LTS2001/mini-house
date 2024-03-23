import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Image, Text, View } from '@tarojs/components';
import Forbid from '@/static/images/icon/forbid.png';
import Navbar from '@/components/Navbar';
import './index.less';
import Taro, { useDidShow } from '@tarojs/taro';
import HouseBusiness from '@/business/HouseBusiness';
import TagComp from '@/components/Tag';
import { CommonUtil } from '@/utils/CommonUtil';
import ButtonComp from '@/components/Button';
import ImageConstant from '@/constant/ImageConstant';
import AlterComp from '@/components/Alter';
import houseStore from '@/stores/HouseStore';
import { HouseEntity } from '@/entities/HouseEntity';
import authenticateStore from '@/stores/AuthStore';
import systemStore from '@/stores/SystemStore';
import { HouseConstant } from '@/constant/HouseConstant';

function Home() {
  const {allHouseInfo: houseList, setAllHouseInfo, setHouseNumberTotal, setEditorCurHouses} = houseStore;
  const {isLogin} = authenticateStore;

  // 删除房屋提示框
  const [delHouseAlterVisible, setDelHouseAlterVisible] = useState(false);

  /**
   * 获取房屋信息
   */
  const getHouseInfo = async () => {
    if (!isLogin) return;
    // 获取房屋信息
    const res: any = await HouseBusiness.getHouse();
    setAllHouseInfo(res);
    setHouseNumberTotal(res?.length || 0);
  };

  // 登录成功后获取房屋信息
  useEffect(() => {
    getHouseInfo();
  }, [isLogin]);

  // 从添加房屋页面跳转过来时获取房屋
  useDidShow(getHouseInfo);

  /**
   * 添加一个房子
   */
  const addHouse = () => {
    Taro.navigateTo({
      url: '/pages/enterHouse/index',
    });
  };

  /**
   * 处理编辑逻辑
   * @param houseInfo 房屋信息
   */
  const toEditor = (houseInfo: HouseEntity.IResultHouse) => {
    Taro.navigateTo({
      url: '/pages/enterHouse/index',
    });
    // 将当前点击编辑的房屋信息存入store里面
    setEditorCurHouses(houseInfo);
  };

  /**
   * 关闭删除房屋提示
   */
  const closeDelAlter = () => {
    setDelHouseAlterVisible(false);
  };

  /**
   * 打开删除房屋提示
   */
  const openDelAlter = () => {
    setDelHouseAlterVisible(true);
  };

  /**
   * 确认删除房屋
   */
  const confirmDelHouse = () => {
    closeDelAlter();
    Taro.showToast({
      title: '删除成功！',
      icon: 'success'
    });
  };

  /**
   * 查看当前房屋详情信息
   * @param houses 当前房屋信息
   */
  const toHouseInfo = (houses: HouseEntity.IResultHouse) => {
    Taro.navigateTo({
      url: '/pages/landlordLookHouse/index',
    });
    // 将当前点击编辑的房屋信息存入store里面
    setEditorCurHouses(houses);
  };

  return (
    <Navbar
      mode='home'
      title='全部房屋'
      bgColor='var(--mini-first)'
      color='var(--font-second)'
      className={ houseList?.length ? 'login-home' : '' }
    >
      <View className='home-container' style={ {height: systemStore.haveNavbarHaveTabbarHeight} }>
        {
          houseList?.length && isLogin
            ? (
              <View className='house-list-container'>
                {
                  houseList.map((item: HouseEntity.IResultHouse, idx: number) => {
                    return (
                      <View className='house-card' key={ idx }>
                        <View className='house-name'>{ item.name }</View>
                        <View className='house-content'>
                          <View className='img-wrap'>
                            <Image
                              src={ `${ ImageConstant.SERVER_ROOT }/${ JSON.parse(item.houseImg)[0] }` }
                              mode='aspectFill'
                            />
                          </View>
                          <View className='info-wrap'>
                            <View className='info-item'>
                              <Text className='label'>状态：</Text>
                              <TagComp
                                content={
                                  item.status == HouseConstant.HouseToStatusMap.notLeaseNotReleased || item.status == HouseConstant.HouseToStatusMap.notLeaseReleased ?
                                    '待租' : item.status == HouseConstant.HouseToStatusMap.release ?
                                      '已租' : '删除'
                                }
                                bgColor={
                                  item.status == HouseConstant.HouseToStatusMap.notLeaseNotReleased || item.status == HouseConstant.HouseToStatusMap.notLeaseReleased ?
                                    'var(--mini-third)' : item.status == HouseConstant.HouseToStatusMap.release ?
                                      'var(--mini-first)' : 'var(--mini-fifth)'
                                }
                              />
                              <TagComp
                                content={
                                  item.status == HouseConstant.HouseToStatusMap.release || item.status == HouseConstant.HouseToStatusMap.notLeaseReleased ? '已发布' : '未发布'
                                }
                                bgColor={ item.status == HouseConstant.HouseToStatusMap.release || item.status == HouseConstant.HouseToStatusMap.notLeaseReleased ? 'var(--mini-first)' : 'var(--mini-third)' }/>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>租金：</Text>
                              <Text className='price font-bold'>￥{ item.price }</Text>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>创建时间：</Text>
                              <Text>{ CommonUtil.formatUtcTime(item.createdAt) }</Text>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>地址：</Text>
                              <Text
                                className='info-address'>
                                { `${ item.provinceName }${ item.cityName }${ item.areaName }${ item.addressName }` }
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View className='btn-group'>
                          <ButtonComp title='查看' bgColor='var(--mini-third)' onClick={ () => toHouseInfo(item) }/>
                          <ButtonComp title='编辑' onClick={ () => toEditor(item) }/>
                          <ButtonComp title='删除' bgColor='var(--mini-fifth)' onClick={ () => openDelAlter() }/>
                        </View>
                      </View>
                    );
                  })
                }
              </View>
            )
            : (
              <View className='no-login-wrap'>
                <Image src={ Forbid } className='forbid-icon'/>
                <Text className='text'>
                  { isLogin ? '暂无房屋，点击右下角新增一个吧' : '请登陆后查看' }
                </Text>
              </View>)
        }
        {
          isLogin ? (
            <View className='add-home' onClick={ addHouse }>
              +
            </View>
          ) : null
        }
      </View>
      <AlterComp
        visible={ delHouseAlterVisible }
        onClose={ closeDelAlter }
        onConfirm={ confirmDelHouse }
        content='你确定要删除该房屋吗？'
      />
    </Navbar>
  );
}

export default observer(Home);
