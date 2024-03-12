import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import TenantBusiness from '@/business/TenantBussiness';
import leaseStore from '@/stores/LeaseStore';
import Navbar from '@/components/Navbar';
import { Image, Text, View } from '@tarojs/components';
import ImageConstant from '@/constant/ImageConstant';
import TagComp from '@/components/Tag';
import { CommonUtil } from '@/utils/CommonUtil';
import ButtonComp from '@/components/Button';
import Forbid from '@/static/images/icon/forbid.png';
import authenticateStore from '@/stores/AuthStore';
import { LeaseEntity } from '@/entities/LeaseEntity';
import '../../landlord/home/index.less';
import './index.less';
import { makePhoneCall, navigateTo } from '@tarojs/taro';
import systemStore from '@/stores/SystemStore';

const TenantHomeComp = () => {
  const {leaseHouseList, setLeaseHouse, setCurrentLeaseHouse} = leaseStore;
  const {isLogin} = authenticateStore;
  /**
   * 获取用户的租赁房屋
   */
  const getUserLeaseHouse = async () => {
    const res: any = await TenantBusiness.getTenantLeaseHouse();
    setLeaseHouse(res);
  };

  useEffect(() => {
    getUserLeaseHouse();
  }, []);

  /**
   * 去看租赁房屋
   * @param leaseHouse 租赁房屋信息
   */
  const toLookLease = (leaseHouse: LeaseEntity.IHouseLease) => {
    setCurrentLeaseHouse(leaseHouse);
    navigateTo({url: '/pages/tenantLookLeaseHouse/index'});
  };

  return (
    <Navbar
      mode='home'
      title='已租赁房屋'
      bgColor='var(--mini-first)'
      color='var(--font-second)'
    >
      <View className='home-container' style={ {height: systemStore.haveNavbarContainerHeight} }>
        {
          leaseHouseList?.length && isLogin
            ? (
              <View className='house-list-container'>
                {
                  leaseHouseList.map((item: LeaseEntity.IHouseLease, idx: number) => {
                    return (
                      <View className='house-card' key={ idx }>
                        <View className='house-name'>{ item.houseName }</View>
                        <View className='tenant-home-landlord-info'>
                          <View className='flex items-center'>
                            <Image
                              src={ `${ ImageConstant.SERVER_ROOT }/${ item.landlordImg || '/common/male.png' }` }
                              className='landlord-head-img'/>
                            <Text className='landlord-text'>{ item.landlordName }</Text>
                          </View>
                        </View>
                        <View className='house-content' onClick={ () => toLookLease(item) }>
                          <View className='img-wrap'>
                            <Image src={ `${ ImageConstant.SERVER_ROOT }/${ JSON.parse(item.houseImg)[0] }` }
                                   mode='aspectFill'/>
                          </View>
                          <View className='info-wrap'>
                            <View className='info-item'>
                              <Text className='label'>状态：</Text>
                              <TagComp
                                content={
                                  item.status == 1 || item.status == 4 ?
                                    '待租' : item.status == 2 ?
                                      '已租' : '删除'
                                }
                                bgColor={
                                  item.status == 1 || item.status == 4 ?
                                    'var(--mini-third)' : item.status == 2 ?
                                      'var(--mini-first)' : 'var(--mini-fifth)'
                                }
                              />
                              <TagComp
                                content={
                                  item.status == 4 ? '已发布' : '未发布'
                                }
                                bgColor={ item.status == 4 ? 'var(--mini-first)' : 'var(--mini-third)' }/>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>租金：</Text>
                              <Text className='price font-bold'>￥{ item.price }</Text>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>租赁时间：</Text>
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
                          <ButtonComp
                            title='联系房东'
                            bgColor='var(--mini-third)'
                            onClick={ () => makePhoneCall({phoneNumber: item.landlordPhone}) }
                          />
                          <ButtonComp
                            title='房间报修'
                            onClick={ () => navigateTo({url: `/pages/report/index?houseId=${ item.houseId }&landlordId=${ item.landlordId }`}) }
                          />
                          <ButtonComp title='退租' bgColor='var(--mini-fifth)'/>
                        </View>
                      </View>
                    )
                      ;
                  })
                }
              </View>
            )
            : (
              <View className='no-login-wrap'>
                <Image src={ Forbid } className='forbid-icon'/>
                <Text className='text'>
                  { isLogin ? '暂无租赁房屋，去房屋市场看看吧！' : '请登陆后查看' }
                </Text>
              </View>)
        }
      </View>
    </Navbar>
  );
};

export default observer(TenantHomeComp);
