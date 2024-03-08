import { Text, View } from '@tarojs/components';
import { HouseInfoConstant } from '@/auxiliary/constant/HouseInfoConstant';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import './index.less';

interface IProps {
  houses?: HouseInfoEntity.IResultHouseInfos;
}

const ShowCollectFees = (props: IProps) => {
  const {houses} = props;
  // 房屋收费标准展示字段
  const collectFees = ['price', 'waterFee', 'electricityFee', 'internetFee', 'fuelFee', 'depositNumber', 'priceNumber'];

  return (
    <>
      <View className='collect-fees-container'>
        <View className='title font-bold'>收费标准</View>
        {
          collectFees.map((item: string, idx: number) => {
            return (
              <View key={ idx } className='info-item'>
                <Text className='text'>{ HouseInfoConstant.FieldToNameMap[item] }</Text>
                <View>
                  <Text className='collect-fees-content'>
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
    </>
  );
};

export default ShowCollectFees;