import { Button, View, Text } from "@tarojs/components";
import {
  Form,
  Input,
  Radio,
  TextArea,
  Uploader,
} from "@nutui/nutui-react-taro";
import { Checklist, ArrowRight } from "@nutui/icons-react-taro";
import TagComp from "@/components/tag";
import M from "./index.module.less";
import "./index.less";

function AddHouse() {
  /**
   * 校验成功触发的函数
   */
  const handleFinish = (values: any) => {
    console.log("values", values);
  };

  /**
   *
   */
  const handleSelectAddress = () => {};
  return (
    <View className='add-house-container light'>
      <Form
        divider
        labelPosition='right'
        onFinish={handleFinish}
        footer={
          <>
            <Button formType='reset'>重置</Button>
            <Button formType='submit' type='primary'>
              提交
            </Button>
          </>
        }
      >
        <Form.Item name='houseName'>
          <View className='flex items-center items-center'>
            <Text className='input-text'>名称：</Text>
            <View className='flex'>
              <Input />
            </View>
          </View>
        </Form.Item>
        <Form.Item name='externalRent'>
          <View className='flex items-center'>
            <Text className='input-text'>对外租金：</Text>
            <View className='flex input items-center'>
              <TagComp content='￥' bgColor='var(--mini-first)' />
              <Input placeholder='请输入' type='number' />
            </View>
          </View>
        </Form.Item>
        <Form.Item name='actualRent'>
          <View className='flex items-center'>
            <Text className='input-text'>实际租金：</Text>
            <View className='flex input items-center'>
              <TagComp content='￥' bgColor='var(--mini-first)' />
              <Input placeholder='请输入' type='number' />
              <Text className='text-light-grey'>租客不可见</Text>
            </View>
          </View>
        </Form.Item>
        <Form.Item name='houseImg'>
          <View className='flex items-center'>
            <Text className='input-text'>图片：</Text>
            <Uploader />
          </View>
        </Form.Item>
        <View className='little-title'>其他费用：</View>
        <View className={`flex ${M["addHouse-little-wrap"]}`}>
          <Form.Item name='water'>
            <View className='flex items-center'>
              <View className='flex input items-center'>
                <TagComp content='水' bgColor='var(--mini-first)' />
                <Input type='number' placeholder=' ' />
                <Text className='text-light-grey'>元/吨</Text>
              </View>
            </View>
          </Form.Item>
          <Form.Item name='electricity'>
            <View className='flex items-center'>
              <View className='flex input items-center'>
                <TagComp content='电' bgColor='var(--mini-third)' />
                <Input type='number' placeholder=' ' />
                <Text className='text-light-grey'>元/度</Text>
              </View>
            </View>
          </Form.Item>
        </View>
        <View className={`flex ${M["addHouse-little-wrap"]}`}>
          <Form.Item name='net'>
            <View className='flex items-center'>
              <View className='flex input items-center'>
                <TagComp content='网' bgColor='var(--mini-fourth)' />
                <Input type='number' placeholder=' ' />
                <Text className='text-light-grey'>元/年</Text>
              </View>
            </View>
          </Form.Item>
          <Form.Item name='gas'>
            <View className='flex items-center'>
              <View className='flex input items-center'>
                <TagComp content='气' bgColor='var(--mini-fifth)' />
                <Input type='number' placeholder=' ' />
                <Text className='text-light-grey'>元/月</Text>
              </View>
            </View>
          </Form.Item>
        </View>
        <View className='little-title'>付款方式：</View>
        <View className={`flex ${M["addHouse-little-wrap"]}`}>
          <Form.Item name='deposit'>
            <View className='flex input items-center'>
              <Text className='text-light-grey'>押：</Text>
              <Input
                type='number'
                placeholder=' '
                defaultValue='1'
                align='right'
              />
              <TagComp
                content='月'
                bgColor='var(--mini-first)'
                style={{ margin: "0 0 0 4px" }}
              />
            </View>
          </Form.Item>
          <Form.Item name='pay'>
            <View className='flex input items-center'>
              <Text className='text-light-grey'>付：</Text>
              <Input
                type='number'
                placeholder=' '
                defaultValue='1'
                align='right'
              />
              <TagComp
                content='月'
                bgColor='var(--mini-third)'
                style={{ margin: "0 0 0 4px" }}
              />
            </View>
          </Form.Item>
        </View>
        <View className='little-title'>实体信息：</View>
        <View className={`flex ${M["addHouse-little-wrap"]}`}>
          <Form.Item name='deposit'>
            <View className='flex input items-center'>
              <Text className='text-light-grey'>面积：</Text>
              <Input
                type='number'
                placeholder=' '
                defaultValue='1'
                align='right'
              />
              <TagComp
                content='方'
                bgColor='var(--mini-first)'
                style={{ margin: "0 0 0 4px" }}
              />
            </View>
          </Form.Item>
          <Form.Item name='pay'>
            <View className='flex input items-center'>
              <Text className='text-light-grey'>楼层：</Text>
              <Input
                type='number'
                placeholder=' '
                defaultValue='1'
                align='right'
              />
              <TagComp
                content='层'
                bgColor='var(--mini-third)'
                style={{ margin: "0 0 0 4px" }}
              />
            </View>
          </Form.Item>
        </View>
        <Form.Item name='toward'>
          <View className='flex'>
            <Text>朝向：</Text>
            <Radio.Group defaultValue={3} direction='horizontal'>
              <Radio value={1} activeIcon={<Checklist />}>
                东
              </Radio>
              <Radio value={2} activeIcon={<Checklist />}>
                西
              </Radio>
              <Radio value={3} activeIcon={<Checklist />}>
                南
              </Radio>
              <Radio value={4} activeIcon={<Checklist />}>
                北
              </Radio>
            </Radio.Group>
          </View>
        </Form.Item>
        <Form.Item name='toilet'>
          <View className='flex'>
            <Text>卫生间：</Text>
            <Radio.Group defaultValue={2} direction='horizontal'>
              <Radio value={1} activeIcon={<Checklist />}>
                没有
              </Radio>
              <Radio value={2} activeIcon={<Checklist />}>
                独立
              </Radio>
              <Radio value={3} activeIcon={<Checklist />}>
                公用
              </Radio>
            </Radio.Group>
          </View>
        </Form.Item>
        <Form.Item name='kitchen'>
          <View className='flex'>
            <Text>厨房：</Text>
            <Radio.Group defaultValue={2} direction='horizontal'>
              <Radio value={1} activeIcon={<Checklist />}>
                没有
              </Radio>
              <Radio value={2} activeIcon={<Checklist />}>
                独立
              </Radio>
              <Radio value={3} activeIcon={<Checklist />}>
                公用
              </Radio>
            </Radio.Group>
          </View>
        </Form.Item>
        <Form.Item name='balcony'>
          <View className='flex'>
            <Text>阳台：</Text>
            <Radio.Group defaultValue={2} direction='horizontal'>
              <Radio value={1} activeIcon={<Checklist />}>
                有
              </Radio>
              <Radio value={2} activeIcon={<Checklist />}>
                无
              </Radio>
            </Radio.Group>
          </View>
        </Form.Item>
        <Form.Item name='address'>
          <View className='flex' onTap={handleSelectAddress}>
            <Text>地址：</Text>
            <Input placeholder=' ' />
            <ArrowRight color='var(--font-fourth)' />
          </View>
        </Form.Item>
        <Form.Item name='detail-address'>
          <View className='flex'>
            <Text>详细地址：</Text>
            <Input placeholder=' ' />
          </View>
        </Form.Item>
        <Form.Item name='notes'>
          <TextArea />
        </Form.Item>
      </Form>
    </View>
  );
}

export default AddHouse;
