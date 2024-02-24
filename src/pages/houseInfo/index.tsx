import { Observer } from 'mobx-react';
import Navbar from '@/auxiliary/components/navbar';
import { Image, Text, View } from '@tarojs/components';
import { useEffect, useState } from 'react';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import houseStore from '@/stores/HouseStore';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import { HouseInfoConstant } from '@/auxiliary/constant/HouseInfoConstant';
import './index.less';
import { ImagePreview } from '@nutui/nutui-react-taro';

export default function HouseInfo() {
  // 房屋信息
  const [houses, setHouses] = useState<HouseInfoEntity.IResultHouseInfos>();

  // 房屋收费标准展示字段
  const collectFees = ['price', 'waterFee', 'electricityFee', 'internetFee', 'fuelFee', 'depositNumber', 'priceNumber'];

  // 房屋信息展示字段
  const houseMessage = ['area', 'floor', 'toward', 'toilet', 'kitchen', 'balcony', 'addressName', 'addressInfo', 'note'];

  // 图片预览
  const [showPreview, setShowPreview] = useState(false);
  const [previewPoint, setPreviewPoint] = useState(1);

  useEffect(() => {
    const houses: HouseInfoEntity.IResultHouseInfos = houseStore.currentHouses;
    houses && setHouses(houses);

    return () => {
      houseStore.clearEditorCurHouses();
    };
  }, []);

  /**
   * 信息转换
   * @param field 字段
   * @param info 信息
   */
  const infoConvert = (field: string, info: string | number) => {
    if (field === 'toward') {
      return HouseInfoConstant.TowardToNameMap[info];
    } else if (field === 'toilet') {
      return HouseInfoConstant.ToiletToNameMap[info];
    } else if (field === 'kitchen') {
      return HouseInfoConstant.KitchenToNameMap[info];
    } else if (field === 'balcony') {
      return HouseInfoConstant.BalconyToNameMap[info];
    } else if (field === 'addressInfo') {
      return `${ houses?.provinceName }${ houses?.cityName }${ houses?.areaName }${ info }`;
    }
    return info;
  };

  /**
   * 设置图片预览
   */
  const openShowPreview = (idx: number) => {
    setPreviewPoint(idx + 1);
    setShowPreview(true);
  };

  return (
    <Observer>
      {
        () => (
          <Navbar
            mode='back'
            bgColor='var(--mini-third)'
            color='var(--font-second)'
            title={ houses?.name }
            className='house-info-container'
          >
            <View className='house-img-container'>
              {
                JSON.parse(houses?.headImg || '[]').map((url: string, idx: number) => {
                  return (
                    <View
                      onClick={ () => openShowPreview(idx) }
                      key={ idx }
                      className={ `house-img ${ JSON.parse(houses?.headImg || '[]').length === 1 ? 'one-img' : '' }` }
                    >
                      <Image src={ `${ ImgUrl.serverRoot }/${ url }` } mode='aspectFill'/>
                    </View>
                  );
                })
              }
            </View>
            <View className='collect-fees'>
              <View className='title font-bold'>收费标准</View>
              {
                collectFees.map((item: string, idx: number) => {
                  return (
                    <View key={ idx } className='info-item'>
                      <Text className='text'>{ HouseInfoConstant.FieldToNameMap[item] }</Text>
                      <View>
                        <Text className='collect-fees-content font-bold'>
                          { item !== 'priceNumber' && item !== 'depositNumber' ? '￥' : null }
                          { houses?.[item] }
                        </Text>
                        <Text className='unit'>{ HouseInfoConstant.FieldToUnit[item] }</Text>
                      </View>
                    </View>
                  );
                })
              }
            </View>
            <View className='house-message'>
              <View className='title font-bold'>房屋信息</View>
              {
                houseMessage.map((item: string, idx: number) => {
                  return (
                    <View key={ idx } className='info-item'>
                      <Text className='text'>{ HouseInfoConstant.FieldToNameMap[item] }</Text>
                      <View>
                        <Text className='house-message-content font-bold'>
                          { infoConvert(item, houses?.[item]) }
                        </Text>
                        <Text className='unit'>{ HouseInfoConstant.FieldToUnit[item] }</Text>
                      </View>
                    </View>
                  );
                })
              }
            </View>
            <ImagePreview
              images={ JSON.parse(houses?.headImg || '[]').map((src: string) => ({src: `${ ImgUrl.serverRoot }/${ src }`})) }
              visible={ showPreview }
              defaultValue={ previewPoint }
              onClose={ () => setShowPreview(false) }
            />
          </Navbar>
        )
      }
    </Observer>
  );
}