import { useEffect, useState } from 'react';
import Taro, { showToast } from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import {
  Form,
  Input,
  Radio,
  TextArea,
  Uploader,
  Button,
} from '@nutui/nutui-react-taro';
import { Checklist, Location } from '@nutui/icons-react-taro';
import TagComp from '@/components/tag';
import M from './index.module.less';
import './index.less';
import Navbar from '@/auxiliary/components/navbar';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import HouseInfoBusiness from '@/auxiliary/business/HouseInfoBusiness';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import Authentication from '@/auxiliary/constant/Authentication';
import ResponseCode from '@/auxiliary/constant/ResponseCode';
import CustomEvent from '@/auxiliary/constant/CustomEvent';
import houseStore from '@/stores/HouseStore';
import { Observer } from 'mobx-react';

function EnterHouse() {
  // 是否是编辑
  const [isEditor, setIsEditor] = useState(false);
  // 房屋id
  const [houseId, setHouseId] = useState<number>();
  // 地址id
  const [addressId, setAddressId] = useState<number>();
  // 默认值
  const [defaultHouseName, setDefaultHouseName] = useState<string>();
  const [defaultPrice, setDefaultPrice] = useState<number>();
  const [defaultWaterFee, setDefaultWaterFee] = useState<number>();
  const [defaultElectricityFee, setDefaultElectricityFee] = useState<number>();
  const [defaultInternetFee, setDefaultInternetFee] = useState<number>();
  const [defaultFuelFee, setDefaultFuelFee] = useState<number>();
  const [defaultArea, setDefaultArea] = useState<number>();
  const [defaultFloor, setDefaultFloor] = useState<number>();
  const [defaultDepositNumber, setDefaultDepositNumber] = useState(1);
  const [defaultPriceNumber, setDefaultPriceNumber] = useState(1);
  const [defaultToward, setDefaultToward] = useState(3);
  const [defaultToilet, setDefaultToilet] = useState(2);
  const [defaultBalcony, setDefaultBalcony] = useState(2);
  const [defaultKitchen, setDefaultKitchen] = useState(2);
  const [defaultNote, setDefaultNote] = useState<string>();
  const [defaultHouseImg, setDefaultHouseImg] = useState<Array<any>>([]);

  // 地址
  const [address, setAddress] = useState('');
  // 详细地址
  const [addressDetail, setAddressDetail] = useState('');
  // 经纬度
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);
  // 房屋图片列表
  const [houseImgList, setHouseImgList] = useState<Array<string>>([]);

  /**
   * 校验成功触发的函数
   */
  const handleFinish = async (values: Partial<HouseInfoEntity.IBaseHouseInfo> = {}) => {
    const {
      name = defaultHouseName,
      price = defaultPrice,
      waterFee = defaultWaterFee,
      electricityFee = defaultElectricityFee,
      internetFee = defaultInternetFee,
      fuelFee = defaultFuelFee,
      depositNumber = defaultDepositNumber,
      priceNumber = defaultPriceNumber,
      area = defaultArea,
      floor = defaultFloor,
      toward = defaultToward,
      toilet = defaultToilet,
      balcony = defaultBalcony,
      kitchen = defaultKitchen,
      note
    } = values;
    if (!name)
      return showToast({
        title: '名称不能为空！',
        icon: 'error'
      });
    if (!price)
      return showToast({
        title: '租金不能为空！',
        icon: 'error'
      });
    if (!waterFee || !electricityFee || !internetFee || !fuelFee)
      return showToast({
        title: '其他费用不能为空！',
        icon: 'error'
      });
    if (!depositNumber || !priceNumber)
      return showToast({
        title: '付款方式不能为空！',
        icon: 'error'
      });
    if (!area || !floor)
      return showToast({
        title: '实体信息不能为空！',
        icon: 'error'
      });
    if (houseImgList.length === 0)
      return showToast({
        title: '至少上传一张图片！',
        icon: 'error'
      });

    const houseReq: HouseInfoEntity.IAddHouseReq = {
      name,
      area,
      price,
      depositNumber,
      priceNumber,
      floor,
      toward,
      toilet,
      kitchen,
      balcony,
      waterFee,
      electricityFee,
      internetFee,
      fuelFee,
      addressName: address,
      addressDetail,
      latitude,
      longitude,
      headImg: JSON.stringify(houseImgList),
      note,
    };

    if (!isEditor) { // 添加房屋
      try {
        await HouseInfoBusiness.addHouseInfo(houseReq);
        Taro.navigateTo({url: '/pages/tabbar/index'});
      } catch (_) {
        showToast({title: '添加失败！', icon: 'error'});
      }
    } else { // 更新房屋
      try {
        await HouseInfoBusiness.updateHouseInfo({
          ...houseReq,
          houseId: houseId!,
          addressId: addressId!
        });
        Taro.navigateTo({url: '/pages/tabbar/index'});
      } catch (_) {
        showToast({title: '更新失败！', icon: 'error'});
      }
    }
  };

  /**
   * 点击编辑时的房屋数据
   */
  const updateData = (houseInfo: HouseInfoEntity.IResultHouseInfos) => {
    setIsEditor(true);
    setHouseId(houseInfo.houseId);
    setAddressId(houseInfo.addressId);
    setDefaultHouseName(houseInfo.name);
    setDefaultPrice(houseInfo.price);
    setDefaultWaterFee(houseInfo.waterFee);
    setDefaultElectricityFee(houseInfo.electricityFee);
    setDefaultInternetFee(houseInfo.internetFee);
    setDefaultFuelFee(houseInfo.fuelFee);
    setDefaultDepositNumber(houseInfo.depositNumber);
    setDefaultPriceNumber(houseInfo.priceNumber);
    setDefaultArea(houseInfo.area);
    setDefaultFloor(houseInfo.floor);
    setDefaultToward(houseInfo.toward);
    setDefaultToilet(houseInfo.toilet);
    setDefaultKitchen(houseInfo.kitchen);
    setDefaultBalcony(houseInfo.balcony);
    setAddress(houseInfo.addressName);
    setAddressDetail(houseInfo.provinceName + houseInfo.cityName + houseInfo.areaName + houseInfo.addressInfo);
    setLatitude(houseInfo.latitude);
    setLongitude(houseInfo.longitude);
    setDefaultNote(houseInfo.note || '');
    setHouseImgList(JSON.parse(houseInfo.headImg || '[]'));
    setDefaultHouseImg(JSON.parse(houseInfo.headImg || '[]').map(u => {
      return {
        status: 'success',
        url: `${ ImgUrl.serverRoot }/${ u }`,
        type: 'image',
      };
    }));
  };

  // 监听自定义事件（传递房屋数据）
  Taro.eventCenter.on(CustomEvent.transferHouseInfo, updateData);

  useEffect(() => {
    const houses = houseStore.currentHouses;
    houses && updateData(houses);

    return () => {
      houseStore.clearEditorCurHouses();
    };
  }, []);

  /**
   *  处理地址位置选择
   */
  const handleSelectAddress = () => {
    Taro.chooseLocation({
      success(res) {
        const {address, name, latitude, longitude} = res;
        setAddress(name);
        setAddressDetail(address);
        setLongitude(longitude);
        setLatitude(latitude);
      },
      fail() {
        Taro.showToast({
          title: '位置获取失败！',
          icon: 'error',
        });
      },
    });
  };

  /**
   * 房屋图片上传成功回调
   */
  const houseImgUploadSuccess = ({responseText}) => {
    const res: any = JSON.parse(responseText.data);
    if (res.code !== ResponseCode.success) {
      showToast({title: '图片上传失败！', icon: 'error'});
      return;
    }
    showToast({title: '图片上传成功！', icon: 'success'});
    setHouseImgList(houseImgList => [...houseImgList, res.data]);
  };

  /**
   * 房屋图片上传失败回调
   */
  const houseImgUploadFail = () => {
    showToast({title: '图片上传失败！', icon: 'error'});
  };

  /**
   * 删除图片时触发的回调
   */
  const houseImgDelete = async ({url}: any) => {
    const strArr = url.split('/');
    const imgName = strArr[strArr.length - 1];
    setHouseImgList(houseImgList => houseImgList.filter(i => i !== imgName));
    setDefaultHouseImg(defaultHouseImg => defaultHouseImg.filter(i => i.url !== `${ ImgUrl.serverRoot }/${ imgName }`));
  };

  /**
   * 自定义上传组件
   * @constructor
   */
  const CustomUploader = () => {
    return (
      <Uploader
        url={ ImgUrl.houseImgUrl }
        maxCount={ 6 }
        multiple={ true }
        defaultValue={ defaultHouseImg }
        headers={ {authorization: Taro.getStorageSync(Authentication.Token)} }
        onSuccess={ houseImgUploadSuccess }
        onFailure={ houseImgUploadFail }
        onDelete={ houseImgDelete }
      />
    );
  };

  return (
    <Observer>
      {
        () => (<Navbar
          className='add-house-container'
          title={ isEditor ? '编辑房屋' : '添加房屋' }
          mode='back'
          bgColor='var(--mini-first)'
          color='var(--font-second)'
        >
          <Form
            labelPosition='right'
            onFinish={ handleFinish }
            footer={
              <View className='add-house-btn-group'>
                <Button formType='submit' type='info'
                        className='release-btn'>
                  发布
                </Button>
                <Button formType='submit' type='primary'
                        className='submit-btn'>
                  提交
                </Button>
              </View>
            }
            className={ M['form-wrap'] }
          >
            <View className='form-item'>
              <Text className='input-text'>名称：</Text>
              <View className='input-wrap'>
                <Form.Item name='name'
                           initialValue={ defaultHouseName }>
                  <Input placeholder='请输入'/>
                </Form.Item>
              </View>
            </View>

            <View className='form-item'>
              <Text className='input-text'>租金：</Text>
              <View className='input-wrap'>
                <TagComp content='￥'
                         bgColor='var(--mini-first)'/>
                <Form.Item name='price'
                           initialValue={ defaultPrice }>
                  <Input placeholder='请输入' type='number'/>
                </Form.Item>
              </View>
            </View>
            <View className='form-item'>
              <Text className='input-text'>图片：</Text>
              <Form.Item name='houseImg'>
                <CustomUploader/>
              </Form.Item>
            </View>


            {/* 其他费用 */ }
            <View className='little-title'>其他费用：</View>
            <View
              className={ `flex ${ M['enterHouse-little-wrap'] }` }>
              <View className='form-item'>
                <View className='input-wrap'>
                  <TagComp content='水'
                           bgColor='var(--mini-first)'/>
                  <Form.Item name='waterFee' className='flex-1'
                             initialValue={ defaultWaterFee }>
                    <Input type='number' placeholder=' '
                           align='right'/>
                  </Form.Item>
                  <Text className='input-unit-text'>元/吨</Text>
                </View>
              </View>

              <View className='form-item'>
                <View className='input-wrap'>
                  <TagComp content='电'
                           bgColor='var(--mini-third)'/>
                  <Form.Item name='electricityFee'
                             className='flex-1'
                             initialValue={ defaultElectricityFee }>
                    <Input type='number' placeholder=' '
                           align='right'/>
                  </Form.Item>
                  <Text className='input-unit-text'>元/度</Text>
                </View>
              </View>
            </View>
            <View
              className={ `flex ${ M['enterHouse-little-wrap'] }` }>
              <View className='form-item'>
                <View className='input-wrap'>
                  <TagComp content='网'
                           bgColor='var(--mini-fourth)'/>
                  <Form.Item name='internetFee'
                             className='flex-1'
                             initialValue={ defaultInternetFee }>
                    <Input type='number' placeholder=' '
                           align='right'/>
                  </Form.Item>
                  <Text className='input-unit-text'>元/年</Text>
                </View>
              </View>

              <View className='form-item'>
                <View className='input-wrap'>
                  <TagComp content='气'
                           bgColor='var(--mini-fifth)'/>
                  <Form.Item name='fuelFee' className='flex-1'
                             initialValue={ defaultFuelFee }>
                    <Input type='number' placeholder=' '
                           align='right'/>
                  </Form.Item>
                  <Text className='input-unit-text'>元/月</Text>
                </View>
              </View>
            </View>
            {/* 付款方式 */ }
            <View className='little-title'>付款方式：</View>
            <View
              className={ `flex ${ M['enterHouse-little-wrap'] }` }>
              <View className='form-item'>
                <View className='input-wrap'>
                  <Text className='text-light-grey'>押：</Text>
                  <Form.Item name='depositNumber'
                             className='flex-1'
                             initialValue={ defaultDepositNumber }>
                    <Input
                      type='number'
                      placeholder=' '
                      align='right'
                    />
                  </Form.Item>
                  <TagComp
                    content='月'
                    bgColor='var(--mini-first)'
                    style={ {margin: '0 0 0 4px'} }
                  />
                </View>
              </View>
              <View className='form-item'>
                <View className='input-wrap'>
                  <Text className='text-light-grey'>付：</Text>
                  <Form.Item name='priceNumber'
                             className='flex-1'
                             initialValue={ defaultPriceNumber }>
                    <Input
                      type='number'
                      placeholder=' '
                      align='right'
                    />
                  </Form.Item>
                  <TagComp
                    content='月'
                    bgColor='var(--mini-third)'
                    style={ {margin: '0 0 0 4px'} }
                  />
                </View>
              </View>
            </View>
            {/* 实体信息 */ }
            <View className='little-title'>实体信息：</View>
            <View
              className={ `flex ${ M['enterHouse-little-wrap'] }` }>
              <View className=' form-item'>
                <View className='input-wrap'>
                  <Text className='text-light-grey'>面积：</Text>
                  <Form.Item name='area' className='flex-1'
                             initialValue={ defaultArea }>
                    <Input type='number' placeholder=' '
                           align='right'/>
                  </Form.Item>
                  <TagComp
                    content='方'
                    bgColor='var(--mini-first)'
                    style={ {margin: '0 0 0 4px'} }
                  />
                </View>
              </View>
              <View className='form-item'>
                <View className='input-wrap'>
                  <Text className='text-light-grey'>楼层：</Text>
                  <Form.Item name='floor' className='flex-1'
                             initialValue={ defaultFloor }>
                    <Input type='number' placeholder=' '
                           align='right'/>
                  </Form.Item>
                  <TagComp
                    content='层'
                    bgColor='var(--mini-third)'
                    style={ {margin: '0 0 0 4px'} }
                  />
                </View>
              </View>
            </View>
            <View className='form-item'>
              <Text className='input-text'>朝向：</Text>
              <Form.Item name='toward'
                         initialValue={ defaultToward }>
                <Radio.Group direction='horizontal'>
                  <Radio value={ 1 }
                         activeIcon={ <Checklist/> }>
                    东
                  </Radio>
                  <Radio value={ 2 }
                         activeIcon={ <Checklist/> }>
                    西
                  </Radio>
                  <Radio value={ 3 }
                         activeIcon={ <Checklist/> }>
                    南
                  </Radio>
                  <Radio value={ 4 }
                         activeIcon={ <Checklist/> }>
                    北
                  </Radio>
                </Radio.Group>
              </Form.Item>
            </View>
            <View className='form-item'>
              <Text className='input-text'>卫生间：</Text>
              <Form.Item name='toilet'
                         initialValue={ defaultToilet }>
                <Radio.Group direction='horizontal'>
                  <Radio value={ 1 }
                         activeIcon={ <Checklist/> }>
                    没有
                  </Radio>
                  <Radio value={ 2 }
                         activeIcon={ <Checklist/> }>
                    独立
                  </Radio>
                  <Radio value={ 3 }
                         activeIcon={ <Checklist/> }>
                    公用
                  </Radio>
                </Radio.Group>
              </Form.Item>
            </View>
            <View className='form-item'>
              <Text className='input-text'>厨房：</Text>
              <Form.Item name='kitchen'
                         initialValue={ defaultKitchen }>
                <Radio.Group direction='horizontal'>
                  <Radio value={ 1 }
                         activeIcon={ <Checklist/> }>
                    没有
                  </Radio>
                  <Radio value={ 2 }
                         activeIcon={ <Checklist/> }>
                    独立
                  </Radio>
                  <Radio value={ 3 }
                         activeIcon={ <Checklist/> }>
                    公用
                  </Radio>
                </Radio.Group>
              </Form.Item>
            </View>
            <View className='form-item'>
              <Text className='input-text'>阳台：</Text>
              <Form.Item name='balcony'
                         initialValue={ defaultBalcony }>
                <Radio.Group direction='horizontal'>
                  <Radio value={ 1 }
                         activeIcon={ <Checklist/> }>
                    有
                  </Radio>
                  <Radio value={ 2 }
                         activeIcon={ <Checklist/> }>
                    无
                  </Radio>
                </Radio.Group>
              </Form.Item>
            </View>
            <View className='form-item address-wrap'>
              <Text className='input-text'>地址：</Text>
              <Input
                placeholder=' '
                value={ address }
                onFocus={ handleSelectAddress }
              />
              <Location
                color='var(--font-fourth)'
                onClick={ handleSelectAddress }
                style={ {padding: '0 16px'} }
              />
            </View>
            <View className='form-item address-wrap'>
              <Text className='input-text'>详细地址：</Text>
              <Input
                name='addressDetail'
                placeholder=' '
                value={ addressDetail }
                onChange={ (val) => setAddressDetail(val) }
              />
            </View>
            <View className='form-item'>
              <Text className='input-text'>备注：</Text>
              <Form.Item name='note'
                         initialValue={ defaultNote }>
                <TextArea showCount maxLength={ 200 }
                          className='text-area'/>
              </Form.Item>
            </View>
          </Form>
        </Navbar>)
      }
    </Observer>

  );
}

export default EnterHouse;
