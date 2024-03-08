import { Text, View } from '@tarojs/components';
import { HouseInfoConstant } from '@/auxiliary/constant/HouseInfoConstant';
import './index.less';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';

interface IProps {
  houses?: HouseInfoEntity.IResultHouseInfos;
}

const ShowHouseMessage = (props: IProps) => {
  const {houses} = props;
  // 房屋信息展示字段
  const houseMessage = ['area', 'floor', 'toward', 'toilet', 'kitchen', 'balcony', 'addressName', 'addressInfo', 'note'];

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

  return (
    <>
      <View className='house-message-container'>
        <View className='title font-bold'>房屋信息</View>
        {
          houseMessage.map((item: string, idx: number) => {
            return (
              <View key={ idx } className='info-item'>
                <Text className='text'>{ HouseInfoConstant.FieldToNameMap[item] }</Text>
                <View>
                  <Text className='house-message-content'>
                    { infoConvert(item, houses?.[item]) }
                  </Text>
                  <Text className='unit'>{ HouseInfoConstant.FieldToUnit[item] }</Text>
                </View>
              </View>
            );
          })
        }
      </View>
    </>
  );
};

export default ShowHouseMessage;