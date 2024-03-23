import { observer } from 'mobx-react-lite';
import { Text, View } from '@tarojs/components';
import ImageComp from '@/components/Image';
import TagComp from '@/components/Tag';
import { CommonUtil } from '@/utils/CommonUtil';
import './index.less';
import '@/pages/tabbar/landlord/home/index.less';

interface IProps {
  key?: number;
  houseName: string;
  landlordImg: string;
  landlordName: string;
  toLookHouse?: Function;
  houseImg: string;
  housePrice: number;
  date: Date;
  dateText: string;
  address: string;
  isSlot?: boolean;
  FooterSlotComponent?: JSX.Element;
  statusText: string;
  statusBg: string;
}

function TenantHouseCard(props: IProps) {
  const {
    key,
    houseName,
    landlordImg,
    landlordName,
    toLookHouse,
    houseImg,
    housePrice,
    date,
    dateText,
    address,
    isSlot,
    FooterSlotComponent,
    statusText,
    statusBg
  } = props;

  /**
   * 点击房屋详情内容
   */
  const clickHouseContent = () => {
    toLookHouse && toLookHouse();
  };

  return (
    <View className='house-card' key={ key }>
      <View className='house-name'>{ houseName }</View>
      <View className='tenant-home-landlord-info'>
        <View className='flex items-center'>
          <ImageComp
            src={ landlordImg }
            className='landlord-head-img'
          />
          <Text className='landlord-text'>{ landlordName }</Text>
        </View>
      </View>
      <View className='house-content' onClick={ clickHouseContent }>
        <View className='img-wrap'>
          <ImageComp src={ houseImg }/>
        </View>
        <View className='info-wrap'>
          <View className='info-item'>
            <Text className='label'>状态：</Text>
            <TagComp
              content={ statusText }
              bgColor={ statusBg }
            />
          </View>
          <View className='info-item'>
            <Text className='label'>租金：</Text>
            <Text className='price font-bold'>￥{ housePrice }</Text>
          </View>
          <View className='info-item'>
            <Text className='label'>{ dateText }</Text>
            <Text>{ CommonUtil.formatUtcTime(date) }</Text>
          </View>
          <View className='info-item'>
            <Text className='label'>地址：</Text>
            <Text className='info-address'>{ address }</Text>
          </View>
        </View>
      </View>
      { isSlot ? FooterSlotComponent : null }
    </View>
  );
}

export default observer(TenantHouseCard);