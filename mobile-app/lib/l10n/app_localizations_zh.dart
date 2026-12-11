// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Chinese (`zh`).
class AppLocalizationsZh extends AppLocalizations {
  AppLocalizationsZh([String locale = 'zh']) : super(locale);

  @override
  String get appName => '体育商店';

  @override
  String get home => '主页';

  @override
  String get products => '产品';

  @override
  String get categories => '分类';

  @override
  String get cart => '购物车';

  @override
  String get profile => '个人资料';

  @override
  String get login => '登录';

  @override
  String get logout => '登出';

  @override
  String get register => '注册';

  @override
  String get email => '电子邮件';

  @override
  String get password => '密码';

  @override
  String get confirmPassword => '确认密码';

  @override
  String get fullName => '全名';

  @override
  String get phoneNumber => '电话号码';

  @override
  String get forgotPassword => '忘记密码？';

  @override
  String get dontHaveAccount => '没有账户？';

  @override
  String get alreadyHaveAccount => '已有账户？';

  @override
  String get signUp => '注册';

  @override
  String get signIn => '登录';

  @override
  String get search => '搜索';

  @override
  String get searchProducts => '搜索产品...';

  @override
  String get allCategories => '所有分类';

  @override
  String get featuredProducts => '精选产品';

  @override
  String get newArrivals => '新品上市';

  @override
  String get bestSellers => '畅销商品';

  @override
  String get viewAll => '查看全部';

  @override
  String get addToCart => '加入购物车';

  @override
  String get buyNow => '立即购买';

  @override
  String get productDetails => '产品详情';

  @override
  String get description => '描述';

  @override
  String get specifications => '规格';

  @override
  String get reviews => '评论';

  @override
  String get relatedProducts => '相关产品';

  @override
  String get price => '价格';

  @override
  String get quantity => '数量';

  @override
  String get size => '尺寸';

  @override
  String get color => '颜色';

  @override
  String get selectSize => '选择尺寸';

  @override
  String get selectColor => '选择颜色';

  @override
  String get inStock => '有货';

  @override
  String get outOfStock => '缺货';

  @override
  String get cartEmpty => '您的购物车是空的';

  @override
  String get continueShopping => '继续购物';

  @override
  String get subtotal => '小计';

  @override
  String get shipping => '运费';

  @override
  String get tax => '税费';

  @override
  String get total => '总计';

  @override
  String get checkout => '结账';

  @override
  String get proceedToCheckout => '前往结账';

  @override
  String get shippingAddress => '送货地址';

  @override
  String get billingAddress => '账单地址';

  @override
  String get paymentMethod => '付款方式';

  @override
  String get placeOrder => '下订单';

  @override
  String get orderSummary => '订单摘要';

  @override
  String get myOrders => '我的订单';

  @override
  String get orderHistory => '订单历史';

  @override
  String get orderDetails => '订单详情';

  @override
  String get trackOrder => '追踪订单';

  @override
  String get orderNumber => '订单号';

  @override
  String get orderDate => '订单日期';

  @override
  String get orderStatus => '订单状态';

  @override
  String get pending => '待处理';

  @override
  String get processing => '处理中';

  @override
  String get shipped => '已发货';

  @override
  String get delivered => '已送达';

  @override
  String get cancelled => '已取消';

  @override
  String get myAccount => '我的账户';

  @override
  String get editProfile => '编辑资料';

  @override
  String get changePassword => '更改密码';

  @override
  String get addresses => '地址';

  @override
  String get wishlist => '愿望清单';

  @override
  String get settings => '设置';

  @override
  String get language => '语言';

  @override
  String get currency => '货币';

  @override
  String get notifications => '通知';

  @override
  String get helpCenter => '帮助中心';

  @override
  String get contactUs => '联系我们';

  @override
  String get about => '关于';

  @override
  String get termsConditions => '条款和条件';

  @override
  String get privacyPolicy => '隐私政策';

  @override
  String get returnPolicy => '退货政策';

  @override
  String get faq => '常见问题';

  @override
  String get customerSupport => '客户支持';

  @override
  String get save => '保存';

  @override
  String get cancel => '取消';

  @override
  String get delete => '删除';

  @override
  String get edit => '编辑';

  @override
  String get update => '更新';

  @override
  String get apply => '应用';

  @override
  String get clear => '清除';

  @override
  String get filter => '筛选';

  @override
  String get sortBy => '排序方式';

  @override
  String get priceHighToLow => '价格：从高到低';

  @override
  String get priceLowToHigh => '价格：从低到高';

  @override
  String get newest => '最新';

  @override
  String get popular => '热门';

  @override
  String get rating => '评分';

  @override
  String get discount => '折扣';

  @override
  String get sale => '促销';

  @override
  String get free => '免费';

  @override
  String get selectAll => '全选';

  @override
  String get deselectAll => '取消全选';

  @override
  String itemsInCart(int count) {
    return '购物车中有 $count 件商品';
  }

  @override
  String priceAmount(String amount) {
    return '\$$amount';
  }

  @override
  String get invalidEmail => '请输入有效的电子邮件';

  @override
  String get passwordTooShort => '密码必须至少6个字符';

  @override
  String get passwordsDoNotMatch => '密码不匹配';

  @override
  String get fieldRequired => '此字段为必填项';

  @override
  String get loginSuccess => '登录成功';

  @override
  String get loginFailed => '登录失败。请检查您的凭据';

  @override
  String get registrationSuccess => '注册成功';

  @override
  String get registrationFailed => '注册失败。请重试';

  @override
  String get addedToCart => '已加入购物车';

  @override
  String get removedFromCart => '已从购物车中移除';

  @override
  String get errorOccurred => '发生错误。请重试';

  @override
  String get noInternetConnection => '无网络连接';

  @override
  String get loadingProducts => '加载产品中...';

  @override
  String get noProductsFound => '未找到产品';

  @override
  String get tryAgain => '重试';

  @override
  String get refresh => '刷新';

  @override
  String get men => '男士';

  @override
  String get women => '女士';

  @override
  String get kids => '儿童';

  @override
  String get accessories => '配件';

  @override
  String get shoes => '鞋类';

  @override
  String get clothing => '服装';

  @override
  String get equipment => '设备';

  @override
  String get brands => '品牌';

  @override
  String get shopByCategory => '按分类购物';

  @override
  String get shopByBrand => '按品牌购物';

  @override
  String get topRated => '高评分';

  @override
  String get trending => '流行趋势';

  @override
  String get deals => '优惠';

  @override
  String get clearance => '清仓';
}
