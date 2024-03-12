import Navbar from '@/components/Navbar';
import { redirectTo, showToast } from '@tarojs/taro';
import { Image, Text, View } from '@tarojs/components';
import arrowImg from '@/static/images/icon/arrow-right.png';
import './index.less';
import { useState } from 'react';
import ImageConstant from '@/constant/ImageConstant';
import { CommonUtil } from '@/utils/CommonUtil';
import { Form, ImagePreview, Input, Popup, Uploader } from '@nutui/nutui-react-taro';
import CodeConstant from '@/constant/CodeConstant';
import useIdentity from '@/hooks/useIdentity';
import authStore from '@/stores/AuthStore';
import userStore from '@/stores/UserStore';
import { observer } from 'mobx-react-lite';
import ButtonComp from '@/components/Button';

function selfInfo() {
  const {user, setUser} = userStore;
  // 用户头像预览
  const [imagePreview, setImagePreview] = useState(false);
  // 修改名字popup
  const [modifyNameVisible, setModifyNameVisible] = useState(false);
  // form表单实例
  const [form] = Form.useForm();

  const {getUserInfo, uploadUserHeadImgUrl, updateUser} = useIdentity();

  /**
   * 获取用户信息
   */
  const getUser = async () => {
    // 获取用户信息
    const res: any = await getUserInfo();
    setUser(res);
  };

  /**
   * 获取状态标签的背景色
   */
  const getStatusBgColor = (status: number) => {
    switch (status) {
      case 1:
        return 'normal';
      case 2:
        return 'stop-using';
      case 3:
        return 'delete';
    }
  };

  /**
   * 上传头像成功回调
   */
  const headImgUploadSuccess = ({responseText}) => {
    const res = JSON.parse(responseText.data);
    if (res.code !== CodeConstant.SUCCESS) {
      showToast({title: '头像上传失败！', icon: 'error'});
      return;
    }
    // 发送请求获取用户信息
    getUser();
    showToast({title: '头像上传成功！', icon: 'success'});
  };

  /**
   * 处理确定修改名字
   */
  const handleConfirm = async () => {
    let updateUserName: string;
    try {
      updateUserName = form.getFieldValue('name');
    } catch (_) { // 值跟原来一样会报错
      showToast({title: '保存成功', icon: 'success'});
      setModifyNameVisible(false);
      return;
    }
    const res: any = await updateUser({name: updateUserName});
    setUser(res);
    setModifyNameVisible(false);
    showToast({title: '保存成功', icon: 'success'});
  };

  /**
   * 切换身份
   */
  const switchIdentity = () => {
    // 切换身份之前保存当前身份作为上一次身份
    authStore.setPreIdentityState(authStore.identity);
    authStore.clearIdentityState();
    redirectTo({
      url: '/pages/identity/index',
    });
  };

  return (
    <Navbar
      mode='back'
      title='个人中心'
      bgColor='var(--mini-first)'
      color='var(--font-second)'
      className='self-info-container'
    >
      <View className='show-wrap'>
        <View className='info-item header-img-item'>
          <Uploader
            url={ uploadUserHeadImgUrl }
            maxCount={ 1 }
            headers={ {authorization: authStore.token} }
            onSuccess={ headImgUploadSuccess }
            className='uploader-wrap'
          >
            <Text className='text'>头像</Text>
            <Image
              src={ user?.headImg ? `${ ImageConstant.SERVER_ROOT }/${ user?.headImg }` : '' }
              onTap={ () => setImagePreview(true) }
              className='header-img'
            />
            <Image src={ arrowImg } className='arrow-icon'/>
          </Uploader>
        </View>
        <View className='info-item' onTap={ () => setModifyNameVisible(true) }>
          <Text className='text'>名字</Text>
          <Text className='item-content'>{ user?.name }</Text>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
        <View className='info-item'>
          <Text className='text'>手机号</Text>
          <Text className='item-content'>{ user?.phone }</Text>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
      </View>
      <View className='info-wrap'>
        <View className='info-item'>
          <Text className='text'>状态</Text>
          <View className='item-content'>
            <View className={ `status-tag ${ getStatusBgColor(user?.status!) }` }>正常</View>
          </View>
        </View>
        <View className='info-item'>
          <Text className='text'>注册时间</Text>
          <Text className='item-content'>{ CommonUtil.formatUtcTime(user?.createdAt) }</Text>
        </View>
        <View className='info-item'>
          <Text className='text'>最近修改时间</Text>
          <Text className='item-content'>{ CommonUtil.formatUtcTime(user?.updatedAt) }</Text>
        </View>
      </View>
      <View className='flex justify-center'>
        <ButtonComp
          title='切换身份'
          size='large'
          className='switch-identity'
          onClick={ switchIdentity }
        />
      </View>
      <ImagePreview
        images={ [{src: `${ ImageConstant.SERVER_ROOT }/${ user?.headImg }`}] }
        visible={ imagePreview }
        onClose={ () => setImagePreview(false) }
      />
      <Popup
        visible={ modifyNameVisible }
        onClose={ () => setModifyNameVisible(false) }
        style={ {height: '80vh'} }
        position='bottom'
        className='modify-name-popup-container'
      >
        <View className='head-wrap'>
          <View className='cancel' onTap={ () => setModifyNameVisible(false) }>取消</View>
          <View className='title font-bold'>更改名字</View>
          <View className='confirm' onTap={ handleConfirm }>确定</View>
        </View>
        <Form form={ form }>
          <Form.Item name='name' initialValue={ user?.name }>
            <Input placeholder='请输入你的名字' type='text'></Input>
          </Form.Item>
        </Form>
        <View className='explain'>好的名字可以让你的租客更容易记住你。</View>
      </Popup>
    </Navbar>
  );
}

export default observer(selfInfo);