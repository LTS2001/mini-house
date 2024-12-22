import { showToast } from "@tarojs/taro";
import { View, Text } from "@tarojs/components";
import Navbar from "@/components/Navbar";
import leaseStore from "@/stores/LeaseStore";
import houseStore from "@/stores/HouseStore";
import { observer } from "mobx-react-lite";
import { useEffect, useMemo, useState } from "react";
import TenantBusiness from "@/business/TenantBussiness";
import "./index.less";
import { HouseConstant } from "@/constant/HouseConstant";
import {
  DatePicker,
  Form,
  Input,
  PickerOption,
  Button,
} from "@nutui/nutui-react-taro";
import { HouseEntity } from "@/entities/HouseEntity";

const FillRentBill = () => {
  const { currentRentBillTenant } = leaseStore;
  const { landlordHouseList } = houseStore;
  const { houseName, tenantId } = currentRentBillTenant;
  // 正在收租的房屋信息
  const [currentHouse, setCurrentHouse] = useState<HouseEntity.IBaseHouse>(
    {} as HouseEntity.IBaseHouse
  );
  // 当前被收租的租客信息
  const [currentTenant, setCurrentTenant] = useState({} as any);
  const [billDateVisible, setBillDateVisible] = useState(false);
  const [showBillDate, setShowBillDate] = useState("X年X月");
  const [billDate, setBillDate] = useState("");
  useEffect(() => {
    (async function () {
      const [tenant] = (await TenantBusiness.getTenantByIdList(
        `${tenantId}`
      )) as any;
      setCurrentTenant(tenant);
    })();
  }, [tenantId]);

  /**
   * 展示的基础信息
   */
  const fillBillItems = useMemo(() => {
    const { identityName } = currentTenant;
    const { houseAddress, houseId } = currentRentBillTenant;
    const currentHouse =
      landlordHouseList?.find((h) => h.houseId === houseId) || {};
    setCurrentHouse(currentHouse);
    const { waterFee, electricityFee, price, internetFee, fuelFee } =
      currentHouse;
    const { FieldToNameMap, FieldToUnit } = HouseConstant;
    const fillBillArr = [
      {
        text: "姓名：",
        content: identityName,
      },
      {
        text: "房屋地址：",
        content: houseAddress,
      },
      {
        text: `${FieldToNameMap.price}：`,
        content: `${price}${FieldToUnit.price}`,
      },
      {
        text: `${FieldToNameMap.waterFee}：`,
        content: `${waterFee}${FieldToUnit.waterFee}`,
      },
      {
        text: `${FieldToNameMap.electricityFee}：`,
        content: `${electricityFee}${FieldToUnit.electricityFee}`,
      },
    ];
    if (internetFee > 0) {
      fillBillArr.push({
        text: `${FieldToNameMap.internetFee}：`,
        content: `${internetFee}${FieldToUnit.internetFee}`,
      });
    }
    if (fuelFee > 0) {
      fillBillArr.push({
        text: `${FieldToNameMap.fuelFee}：`,
        content: `${fuelFee}${FieldToUnit.fuelFee}`,
      });
    }
    return fillBillArr;
  }, [currentTenant, currentRentBillTenant, landlordHouseList]);

  /**
   * 账单日期选择
   * @param selectedOptions
   * @param selectedValue
   */
  const onBillDateConfirm = (
    selectedOptions: PickerOption[],
    selectedValue: (string | number)[]
  ) => {
    setShowBillDate(selectedOptions.map((i) => i.text).join(""));
    setBillDate(selectedValue.join("-"));
    // 发送请求获取上个月的水、电、燃气表的记录值
  };

  /**
   * 确定收租按钮
   * @param values
   */
  const finishFillBill = (values) => {
    console.log(values);
    // 验证是否已选择要收租的时间
    if (!billDate) {
      showToast({ title: "请点击X年X月来选择你要收租的月份", icon: "none" });
    }
  };

  return (
    <Navbar mode="back" title={houseName} bgColor="var(--mini-first)">
      <View className="fill-rent-bill-container">
        <View>
          {fillBillItems.map((item) => {
            return (
              <View className="fill-bill-item">
                <Text>{item.text}</Text>
                <Text>{item.content}</Text>
              </View>
            );
          })}
        </View>
        <View className="fill-bill-wrap">
          <View className="bill-date" onClick={() => setBillDateVisible(true)}>
            <Text>我要收</Text>
            <Text>{showBillDate}</Text>
            <Text>的租</Text>
          </View>
          <Form
            labelPosition="left"
            footer={
              <Button
                className="confirm-bill-btn"
                nativeType="submit"
                type="primary"
              >
                确定收租
              </Button>
            }
            onFinish={finishFillBill}
          >
            <Form.Item
              label="当前月份电表记录值："
              rules={[
                {
                  required: true,
                  message: "必填项",
                },
              ]}
              name="electricityMeter"
            >
              <Input placeholder="请输入电表记录值" type="number"></Input>
            </Form.Item>
            <Form.Item
              label="当前月份水表记录值："
              rules={[
                {
                  required: true,
                  message: "必填项",
                },
              ]}
              name="waterMeter"
            >
              <Input placeholder="请输入水表记录值" type="number"></Input>
            </Form.Item>
            {currentHouse.fuelFee > 0 && (
              <Form.Item
                label="当前月份燃气表记录值："
                rules={[
                  {
                    required: true,
                    message: "必填项",
                  },
                ]}
                name="fuelMeter"
              >
                <Input placeholder="请输入燃气表记录值" type="number"></Input>
              </Form.Item>
            )}
          </Form>
        </View>
        <DatePicker
          showChinese
          type="year-month"
          visible={billDateVisible}
          onClose={() => setBillDateVisible(false)}
          onConfirm={onBillDateConfirm}
        />
      </View>
    </Navbar>
  );
};

export default observer(FillRentBill);
