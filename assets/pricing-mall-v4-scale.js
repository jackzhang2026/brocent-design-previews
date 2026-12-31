
(function () {
  const BASE = window.BROCENT_STORE_DATA;
  const MALL = window.BROCENT_MALL_V3;
  if (!BASE || !MALL) return;

  
  Object.assign(BASE.currencies, {
    "HKD": { "code": "HKD", "symbol": "HK$", "rateToUsd": 7.84, "decimals": 0, "label": { "zh": "港币", "zh-tw": "港幣", "en": "(HK$)", "ja": "香港ドル" } },
    "SGD": { "code": "SGD", "symbol": "S$", "rateToUsd": 1.28, "decimals": 2, "label": { "zh": "新币", "zh-tw": "新幣", "en": "(S$)", "ja": "SGドル" } },
    "CNY": { "code": "CNY", "symbol": "CN¥", "rateToUsd": 7.24, "decimals": 0, "label": { "zh": "人民币", "zh-tw": "人民幣", "en": "(CN¥)", "ja": "人民元" } },
    "USD": { "code": "USD", "symbol": "US$", "rateToUsd": 1.0, "decimals": 2, "label": { "zh": "美元", "zh-tw": "美元", "en": "(US$)", "ja": "米ドル" } },
    "EUR": { "code": "EUR", "symbol": "€", "rateToUsd": 0.9, "decimals": 2, "label": { "zh": "欧元", "zh-tw": "歐元", "en": "(€)", "ja": "ユーロ" } },
    "GBP": { "code": "GBP", "symbol": "£", "rateToUsd": 0.75, "decimals": 2, "label": { "zh": "英镑", "zh-tw": "英鎊", "en": "(£)", "ja": "英ポンド" } },
    "JPY": { "code": "JPY", "symbol": "¥", "rateToUsd": 158.3, "decimals": 0, "label": { "zh": "日元", "zh-tw": "日圓", "en": "(¥)", "ja": "日本円" } },
    "TWD": { "code": "TWD", "symbol": "NT$", "rateToUsd": 32.6, "decimals": 0, "label": { "zh": "新台币", "zh-tw": "新台幣", "en": "(NT$)", "ja": "台湾ドル" } },
    "MYR": { "code": "MYR", "symbol": "RM", "rateToUsd": 4.06, "decimals": 0, "label": { "zh": "马币", "zh-tw": "馬幣", "en": "(RM)", "ja": "リンギット" } },
    "THB": { "code": "THB", "symbol": "฿", "rateToUsd": 33.56, "decimals": 0, "label": { "zh": "泰铢", "zh-tw": "泰銖", "en": "(฿)", "ja": "タイバーツ" } },
    "VND": { "code": "VND", "symbol": "₫", "rateToUsd": 25588.0, "decimals": 0, "label": { "zh": "越南盾", "zh-tw": "越南盾", "en": "(₫)", "ja": "ベトナムドン" } },
    "IDR": { "code": "IDR", "symbol": "Rp", "rateToUsd": 18100.0, "decimals": 0, "label": { "zh": "印尼盾", "zh-tw": "印尼盾", "en": "(Rp)", "ja": "ルピア" } },
    "INR": { "code": "INR", "symbol": "₹", "rateToUsd": 93.92, "decimals": 0, "label": { "zh": "印度卢比", "zh-tw": "印度盧比", "en": "(₹)", "ja": "インドルピー" } },
    "KRW": { "code": "KRW", "symbol": "₩", "rateToUsd": 1358.7, "decimals": 0, "label": { "zh": "韩元", "zh-tw": "韓元", "en": "(₩)", "ja": "韓国ウォン" } },
    "MOP": { "code": "MOP", "symbol": "MOP$", "rateToUsd": 8.07, "decimals": 0, "label": { "zh": "澳门元", "zh-tw": "澳門元", "en": "(MOP$)", "ja": "マカオパタカ" } },
    "AED": { "code": "AED", "symbol": "AED ", "rateToUsd": 3.67, "decimals": 0, "label": { "zh": "迪拉姆", "zh-tw": "迪拉姆", "en": "(AED)", "ja": "ディルハム" } },
    "AUD": { "code": "AUD", "symbol": "A$", "rateToUsd": 1.46, "decimals": 2, "label": { "zh": "澳元", "zh-tw": "澳元", "en": "(A$)", "ja": "豪ドル" } },
    "BRL": { "code": "BRL", "symbol": "R$", "rateToUsd": 5.5, "decimals": 2, "label": { "zh": "雷亚尔", "zh-tw": "雷亞爾", "en": "(R$)", "ja": "レアル" } },
    "MXN": { "code": "MXN", "symbol": "MX$", "rateToUsd": 18.71, "decimals": 0, "label": { "zh": "比索", "zh-tw": "披索", "en": "(MX$)", "ja": "メキシコペソ" } }
  });

  
  const countries142 = [{"id": "HK", "iso3": "HKG", "name": {"en": "Hong Kong", "zh": "中国香港", "zh-tw": "中國香港", "ja": "香港"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 69.3, "localBilling": true, "currency": "HKD", "rate": 7.8373, "s6": 0.045, "hub": "HK-HUB", "tags": ""}, {"id": "SG", "iso3": "SGP", "name": {"en": "Singapore", "zh": "新加坡", "zh-tw": "新加坡", "ja": "シンガポール"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 69.5, "localBilling": true, "currency": "SGD", "rate": 1.2816, "s6": 0.1, "hub": "SG-HUB", "tags": ""}, {"id": "CN", "iso3": "CHN", "name": {"en": "Mainland China", "zh": "中国大陆", "zh-tw": "中國內地", "ja": "中国本土"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 56.7, "localBilling": true, "currency": "CNY", "rate": 6.6857, "s6": 0.056, "hub": "CN-SH/SZ", "tags": ""}, {"id": "JP", "iso3": "JPN", "name": {"en": "Japan", "zh": "日本", "zh-tw": "日本", "ja": "日本"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 113.0, "localBilling": true, "currency": "JPY", "rate": 158.3286, "s6": 0.133, "hub": "JP-TYO", "tags": ""}, {"id": "TW", "iso3": "TWN", "name": {"en": "Taiwan", "zh": "中国台湾", "zh-tw": "中國台灣", "ja": "台湾"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 70.0, "localBilling": true, "currency": "TWD", "rate": 32.5885, "s6": 0.091, "hub": "HK-HUB", "tags": ""}, {"id": "MY", "iso3": "MYS", "name": {"en": "Malaysia", "zh": "马来西亚", "zh-tw": "馬來西亞", "ja": "マレーシア"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 62.0, "localBilling": true, "currency": "MYR", "rate": 4.0586, "s6": 0.5, "hub": "SG-HUB", "tags": ""}, {"id": "VN", "iso3": "VNM", "name": {"en": "Vietnam", "zh": "越南", "zh-tw": "越南", "ja": "ベトナム"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 50.0, "localBilling": true, "currency": "VND", "rate": 25588.5397, "s6": 0.286, "hub": "SG-HUB", "tags": ""}, {"id": "TH", "iso3": "THA", "name": {"en": "Thailand", "zh": "泰国", "zh-tw": "泰國", "ja": "タイ"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 58.5, "localBilling": true, "currency": "THB", "rate": 33.5571, "s6": 0.286, "hub": "SG-HUB", "tags": ""}, {"id": "ID", "iso3": "IDN", "name": {"en": "Indonesia", "zh": "印度尼西亚", "zh-tw": "印尼", "ja": "インドネシア"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 45.0, "localBilling": true, "currency": "IDR", "rate": 18100.0, "s6": 0.2, "hub": "SG-HUB", "tags": ""}, {"id": "KR", "iso3": "KOR", "name": {"en": "South Korea", "zh": "韩国", "zh-tw": "南韓", "ja": "韓国"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 97.5, "localBilling": true, "currency": "KRW", "rate": 1358.7282, "s6": 0.077, "hub": "JP-TYO", "tags": ""}, {"id": "IN", "iso3": "IND", "name": {"en": "India", "zh": "印度", "zh-tw": "印度", "ja": "インド"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 24.0, "localBilling": true, "currency": "INR", "rate": 93.92, "s6": 0.333, "hub": "AE-DXB", "tags": ""}, {"id": "AU", "iso3": "AUS", "name": {"en": "Australia", "zh": "澳大利亚", "zh-tw": "澳洲", "ja": "オーストラリア"}, "continent": "oceania", "subregion": "australasia", "usdHr": 80.0, "localBilling": true, "currency": "AUD", "rate": 1.4558, "s6": 0.182, "hub": "AU-SYD", "tags": ""}, {"id": "AE", "iso3": "ARE", "name": {"en": "United Arab Emirates", "zh": "阿联酋", "zh-tw": "阿聯酋", "ja": "アラブ首長国連邦"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 82.5, "localBilling": true, "currency": "AED", "rate": 3.6727, "s6": 0.091, "hub": "AE-DXB", "tags": "M"}, {"id": "GB", "iso3": "GBR", "name": {"en": "United Kingdom", "zh": "英国", "zh-tw": "英國", "ja": "イギリス"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 94.0, "localBilling": true, "currency": "GBP", "rate": 0.747, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "DE", "iso3": "DEU", "name": {"en": "Germany", "zh": "德国", "zh-tw": "德國", "ja": "ドイツ"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 86.0, "localBilling": true, "currency": "EUR", "rate": 0.8955, "s6": 0.083, "hub": "EU-AMS", "tags": ""}, {"id": "US", "iso3": "USA", "name": {"en": "United States", "zh": "美国", "zh-tw": "美國", "ja": "アメリカ合衆国"}, "continent": "americas", "subregion": "northernAmerica", "usdHr": 94.5, "localBilling": true, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": ""}, {"id": "CA", "iso3": "CAN", "name": {"en": "Canada", "zh": "加拿大", "zh-tw": "加拿大", "ja": "カナダ"}, "continent": "americas", "subregion": "northernAmerica", "usdHr": 94.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": ""}, {"id": "FR", "iso3": "FRA", "name": {"en": "France", "zh": "法国", "zh-tw": "法國", "ja": "フランス"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 85.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.083, "hub": "EU-AMS", "tags": ""}, {"id": "NL", "iso3": "NLD", "name": {"en": "Netherlands", "zh": "荷兰", "zh-tw": "荷蘭", "ja": "オランダ"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 116, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.067, "hub": "EU-AMS", "tags": ""}, {"id": "PL", "iso3": "POL", "name": {"en": "Poland", "zh": "波兰", "zh-tw": "波蘭", "ja": "ポーランド"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 94.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.091, "hub": "EU-AMS", "tags": ""}, {"id": "BR", "iso3": "BRA", "name": {"en": "Brazil", "zh": "巴西", "zh-tw": "巴西", "ja": "ブラジル"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 56.7, "localBilling": true, "currency": "BRL", "rate": 5.5032, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "MX", "iso3": "MEX", "name": {"en": "Mexico", "zh": "墨西哥", "zh-tw": "墨西哥", "ja": "メキシコ"}, "continent": "americas", "subregion": "northernAmerica", "usdHr": 57.5, "localBilling": true, "currency": "MXN", "rate": 18.7111, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "AL", "iso3": "ALB", "name": {"en": "Albania", "zh": "阿尔巴尼亚", "zh-tw": "阿爾巴尼亞", "ja": "アルバニア"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "DZ", "iso3": "DZA", "name": {"en": "Algeria", "zh": "阿尔及利亚", "zh-tw": "阿爾及利亞", "ja": "アルジェリア"}, "continent": "africa", "subregion": "northernAfrica", "usdHr": 50.4, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "AD", "iso3": "AND", "name": {"en": "Andorra", "zh": "安道尔", "zh-tw": "安道爾", "ja": "アンドラ"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "AO", "iso3": "AGO", "name": {"en": "Angola", "zh": "安哥拉", "zh-tw": "安哥拉", "ja": "アンゴラ"}, "continent": "africa", "subregion": "middleAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "AR", "iso3": "ARG", "name": {"en": "Argentina", "zh": "阿根廷", "zh-tw": "阿根廷", "ja": "アルゼンチン"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 68.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "AM", "iso3": "ARM", "name": {"en": "Armenia", "zh": "亚美尼亚", "zh-tw": "亞美尼亞", "ja": "アルメニア"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "AT", "iso3": "AUT", "name": {"en": "Austria", "zh": "奥地利", "zh-tw": "奧地利", "ja": "オーストリア"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 75.6, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.083, "hub": "EU-AMS", "tags": ""}, {"id": "AZ", "iso3": "AZE", "name": {"en": "Azerbaijan", "zh": "阿塞拜疆", "zh-tw": "亞塞拜疆", "ja": "アゼルバイジャン"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "AE-DXB", "tags": ""}, {"id": "BS", "iso3": "BHS", "name": {"en": "Bahamas", "zh": "巴哈马", "zh-tw": "巴哈馬", "ja": "バハマ"}, "continent": "americas", "subregion": "caribbean", "usdHr": 69.3, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.364, "hub": "US-SJC", "tags": "L"}, {"id": "BH", "iso3": "BHR", "name": {"en": "Bahrain", "zh": "巴林", "zh-tw": "巴林", "ja": "バーレーン"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 88.2, "localBilling": false, "currency": "USD", "rate": 1, "s6": null, "hub": "AE-DXB", "tags": "M"}, {"id": "BD", "iso3": "BGD", "name": {"en": "Bangladesh", "zh": "孟加拉国", "zh-tw": "孟加拉", "ja": "バングラデシュ"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 45.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.167, "hub": "AE-DXB", "tags": ""}, {"id": "BB", "iso3": "BRB", "name": {"en": "Barbados", "zh": "巴巴多斯", "zh-tw": "巴巴多斯", "ja": "バルバドス"}, "continent": "americas", "subregion": "caribbean", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.222, "hub": "US-SJC", "tags": "L"}, {"id": "BE", "iso3": "BEL", "name": {"en": "Belgium", "zh": "比利时", "zh-tw": "比利時", "ja": "ベルギー"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 98.25, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.071, "hub": "EU-AMS", "tags": ""}, {"id": "BJ", "iso3": "BEN", "name": {"en": "Benin", "zh": "贝宁", "zh-tw": "貝寧", "ja": "ベナン"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.111, "hub": "AE-DXB", "tags": ""}, {"id": "BT", "iso3": "BTN", "name": {"en": "Bhutan", "zh": "不丹", "zh-tw": "不丹", "ja": "ブータン"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 31.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.2, "hub": "AE-DXB", "tags": ""}, {"id": "BO", "iso3": "BOL", "name": {"en": "Bolivia", "zh": "玻利维亚", "zh-tw": "玻利維亞", "ja": "ボリビア"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "BA", "iso3": "BIH", "name": {"en": "Bosnia & Herzegovina", "zh": "波斯尼亚和黑塞哥维那", "zh-tw": "波斯尼亞和黑塞哥維那", "ja": "ボスニア・ヘルツェゴビナ"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "EU-AMS", "tags": ""}, {"id": "BW", "iso3": "BWA", "name": {"en": "Botswana", "zh": "博茨瓦纳", "zh-tw": "博茨瓦納", "ja": "ボツワナ"}, "continent": "africa", "subregion": "southernAfrica", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.111, "hub": "AE-DXB", "tags": ""}, {"id": "BN", "iso3": "BRN", "name": {"en": "Brunei", "zh": "文莱", "zh-tw": "汶萊", "ja": "ブルネイ"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 50.4, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "SG-HUB", "tags": ""}, {"id": "BG", "iso3": "BGR", "name": {"en": "Bulgaria", "zh": "保加利亚", "zh-tw": "保加利亞", "ja": "ブルガリア"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.3, "hub": "EU-AMS", "tags": ""}, {"id": "BI", "iso3": "BDI", "name": {"en": "Burundi", "zh": "布隆迪", "zh-tw": "布隆迪", "ja": "ブルンジ"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "KH", "iso3": "KHM", "name": {"en": "Cambodia", "zh": "柬埔寨", "zh-tw": "柬埔寨", "ja": "カンボジア"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 50.4, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.125, "hub": "SG-HUB", "tags": ""}, {"id": "CM", "iso3": "CMR", "name": {"en": "Cameroon", "zh": "喀麦隆", "zh-tw": "喀麥隆", "ja": "カメルーン"}, "continent": "africa", "subregion": "middleAfrica", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "TD", "iso3": "TCD", "name": {"en": "Chad", "zh": "乍得", "zh-tw": "乍得", "ja": "チャド"}, "continent": "africa", "subregion": "middleAfrica", "usdHr": 88.2, "localBilling": false, "currency": "USD", "rate": 1, "s6": -0.071, "hub": "AE-DXB", "tags": ""}, {"id": "CL", "iso3": "CHL", "name": {"en": "Chile", "zh": "智利", "zh-tw": "智利", "ja": "チリ"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 61.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.111, "hub": "US-SJC", "tags": "L"}, {"id": "CO", "iso3": "COL", "name": {"en": "Colombia", "zh": "哥伦比亚", "zh-tw": "哥倫比亞", "ja": "コロンビア"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 61.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.111, "hub": "US-SJC", "tags": "L"}, {"id": "CR", "iso3": "CRI", "name": {"en": "Costa Rica", "zh": "哥斯达黎加", "zh-tw": "哥斯達黎加", "ja": "コスタリカ"}, "continent": "americas", "subregion": "centralAmerica", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "US-SJC", "tags": "L"}, {"id": "HR", "iso3": "HRV", "name": {"en": "Croatia", "zh": "克罗地亚", "zh-tw": "克羅地亞", "ja": "クロアチア"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 63.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.3, "hub": "EU-AMS", "tags": ""}, {"id": "CY", "iso3": "CYP", "name": {"en": "Cyprus", "zh": "塞浦路斯", "zh-tw": "塞浦路斯", "ja": "キプロス"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 56.7, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "CZ", "iso3": "CZE", "name": {"en": "Czechia", "zh": "捷克", "zh-tw": "捷克", "ja": "チェコ"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.2, "hub": "EU-AMS", "tags": ""}, {"id": "CD", "iso3": "COD", "name": {"en": "DR Congo", "zh": "刚果（金）", "zh-tw": "剛果（金）", "ja": "コンゴ民主共和国"}, "continent": "africa", "subregion": "middleAfrica", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.333, "hub": "AE-DXB", "tags": ""}, {"id": "DK", "iso3": "DNK", "name": {"en": "Denmark", "zh": "丹麦", "zh-tw": "丹麥", "ja": "デンマーク"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 81.9, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.077, "hub": "EU-AMS", "tags": ""}, {"id": "DM", "iso3": "DMA", "name": {"en": "Dominica", "zh": "多米尼克", "zh-tw": "多米尼克", "ja": "ドミニカ国"}, "continent": "americas", "subregion": "caribbean", "usdHr": 68.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.417, "hub": "US-SJC", "tags": "L"}, {"id": "DO", "iso3": "DOM", "name": {"en": "Dominican Republic", "zh": "多米尼加共和国", "zh-tw": "多米尼加共和國", "ja": "ドミニカ共和国"}, "continent": "americas", "subregion": "caribbean", "usdHr": 68.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.417, "hub": "US-SJC", "tags": "L"}, {"id": "EC", "iso3": "ECU", "name": {"en": "Ecuador", "zh": "厄瓜多尔", "zh-tw": "厄瓜多爾", "ja": "エクアドル"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 68.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "EG", "iso3": "EGY", "name": {"en": "Egypt", "zh": "埃及", "zh-tw": "埃及", "ja": "エジプト"}, "continent": "africa", "subregion": "northernAfrica", "usdHr": 88.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.125, "hub": "AE-DXB", "tags": "M"}, {"id": "SV", "iso3": "SLV", "name": {"en": "El Salvador", "zh": "萨尔瓦多", "zh-tw": "薩爾瓦多", "ja": "エルサルバドル"}, "continent": "americas", "subregion": "centralAmerica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "EE", "iso3": "EST", "name": {"en": "Estonia", "zh": "爱沙尼亚", "zh-tw": "愛沙尼亞", "ja": "エストニア"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 56.7, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "SZ", "iso3": "SWZ", "name": {"en": "Eswatini", "zh": "斯威士兰", "zh-tw": "斯威士蘭", "ja": "エスワティニ"}, "continent": "africa", "subregion": "southernAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "ET", "iso3": "ETH", "name": {"en": "Ethiopia", "zh": "埃塞俄比亚", "zh-tw": "埃塞俄比亞", "ja": "エチオピア"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 44.1, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "FJ", "iso3": "FJI", "name": {"en": "Fiji", "zh": "斐济", "zh-tw": "斐濟", "ja": "フィジー"}, "continent": "oceania", "subregion": "melanesia", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.167, "hub": "AU-SYD", "tags": ""}, {"id": "FI", "iso3": "FIN", "name": {"en": "Finland", "zh": "芬兰", "zh-tw": "芬蘭", "ja": "フィンランド"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 81.9, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.077, "hub": "EU-AMS", "tags": ""}, {"id": "GM", "iso3": "GMB", "name": {"en": "Gambia", "zh": "冈比亚", "zh-tw": "岡比亞", "ja": "ガンビア"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 94.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.067, "hub": "AE-DXB", "tags": ""}, {"id": "GE", "iso3": "GEO", "name": {"en": "Georgia", "zh": "格鲁吉亚", "zh-tw": "格魯吉亞", "ja": "ジョージア"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.3, "hub": "AE-DXB", "tags": ""}, {"id": "GH", "iso3": "GHA", "name": {"en": "Ghana", "zh": "加纳", "zh-tw": "加納", "ja": "ガーナ"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 94.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.231, "hub": "AE-DXB", "tags": ""}, {"id": "GR", "iso3": "GRC", "name": {"en": "Greece", "zh": "希腊", "zh-tw": "希臘", "ja": "ギリシャ"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 69.3, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.091, "hub": "EU-AMS", "tags": ""}, {"id": "GT", "iso3": "GTM", "name": {"en": "Guatemala", "zh": "危地马拉", "zh-tw": "危地馬拉", "ja": "グアテマラ"}, "continent": "americas", "subregion": "centralAmerica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "US-SJC", "tags": "L"}, {"id": "GG", "iso3": "GGY", "name": {"en": "Guernsey", "zh": "根西岛", "zh-tw": "根息", "ja": "ガーンジー"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 100.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.062, "hub": "EU-AMS", "tags": ""}, {"id": "HU", "iso3": "HUN", "name": {"en": "Hungary", "zh": "匈牙利", "zh-tw": "匈牙利", "ja": "ハンガリー"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "EU-AMS", "tags": ""}, {"id": "IS", "iso3": "ISL", "name": {"en": "Iceland", "zh": "冰岛", "zh-tw": "冰島", "ja": "アイスランド"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 88.2, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.071, "hub": "EU-AMS", "tags": ""}, {"id": "IE", "iso3": "IRL", "name": {"en": "Ireland", "zh": "爱尔兰", "zh-tw": "愛爾蘭", "ja": "アイルランド"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 63.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.1, "hub": "EU-AMS", "tags": ""}, {"id": "IL", "iso3": "ISR", "name": {"en": "Israel", "zh": "以色列", "zh-tw": "以色列", "ja": "イスラエル"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "AE-DXB", "tags": "M"}, {"id": "IT", "iso3": "ITA", "name": {"en": "Italy", "zh": "意大利", "zh-tw": "意大利", "ja": "イタリア"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 86.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.077, "hub": "EU-AMS", "tags": ""}, {"id": "JM", "iso3": "JAM", "name": {"en": "Jamaica", "zh": "牙买加", "zh-tw": "牙買加", "ja": "ジャマイカ"}, "continent": "americas", "subregion": "caribbean", "usdHr": 94.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.067, "hub": "US-SJC", "tags": "L"}, {"id": "JE", "iso3": "JEY", "name": {"en": "Jersey", "zh": "泽西岛", "zh-tw": "澤西島", "ja": "ジャージー"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "EU-AMS", "tags": ""}, {"id": "JO", "iso3": "JOR", "name": {"en": "Jordan", "zh": "约旦", "zh-tw": "約旦", "ja": "ヨルダン"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": "M"}, {"id": "KZ", "iso3": "KAZ", "name": {"en": "Kazakhstan", "zh": "哈萨克斯坦", "zh-tw": "哈薩克", "ja": "カザフスタン"}, "continent": "asia", "subregion": "centralAsia", "usdHr": 82.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "AE-DXB", "tags": ""}, {"id": "KE", "iso3": "KEN", "name": {"en": "Kenya", "zh": "肯尼亚", "zh-tw": "肯尼亞", "ja": "ケニア"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 68.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "XK", "iso3": "XKX", "name": {"en": "Kosovo", "zh": "科索沃", "zh-tw": "科索沃", "ja": "コソボ"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "EU-AMS", "tags": ""}, {"id": "KW", "iso3": "KWT", "name": {"en": "Kuwait", "zh": "科威特", "zh-tw": "科威特", "ja": "クウェート"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 81.9, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.077, "hub": "AE-DXB", "tags": "M"}, {"id": "KG", "iso3": "KGZ", "name": {"en": "Kyrgyzstan", "zh": "吉尔吉斯斯坦", "zh-tw": "吉爾吉斯", "ja": "キルギス"}, "continent": "asia", "subregion": "centralAsia", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "LV", "iso3": "LVA", "name": {"en": "Latvia", "zh": "拉脱维亚", "zh-tw": "拉脫維亞", "ja": "ラトビア"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 63.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.1, "hub": "EU-AMS", "tags": ""}, {"id": "LB", "iso3": "LBN", "name": {"en": "Lebanon", "zh": "黎巴嫩", "zh-tw": "黎巴嫩", "ja": "レバノン"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "AE-DXB", "tags": "M"}, {"id": "LR", "iso3": "LBR", "name": {"en": "Liberia", "zh": "利比里亚", "zh-tw": "利比里亞", "ja": "リベリア"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "AE-DXB", "tags": ""}, {"id": "LI", "iso3": "LIE", "name": {"en": "Liechtenstein", "zh": "列支敦士登", "zh-tw": "列支敦士登", "ja": "リヒテンシュタイン"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "EU-AMS", "tags": ""}, {"id": "LT", "iso3": "LTU", "name": {"en": "Lithuania", "zh": "立陶宛", "zh-tw": "立陶宛", "ja": "リトアニア"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 74.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "LU", "iso3": "LUX", "name": {"en": "Luxembourg", "zh": "卢森堡", "zh-tw": "盧森堡", "ja": "ルクセンブルク"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 88.2, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.143, "hub": "EU-AMS", "tags": ""}, {"id": "MO", "iso3": "MAC", "name": {"en": "Macau", "zh": "中国澳门", "zh-tw": "中國澳門", "ja": "マカオ"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 60.0, "localBilling": true, "currency": "MOP", "rate": 8.0746, "s6": 0.111, "hub": "HK-HUB", "tags": ""}, {"id": "MG", "iso3": "MDG", "name": {"en": "Madagascar", "zh": "马达加斯加", "zh-tw": "馬達加斯加", "ja": "マダガスカル"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 81.9, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.077, "hub": "AE-DXB", "tags": ""}, {"id": "MW", "iso3": "MWI", "name": {"en": "Malawi", "zh": "马拉维", "zh-tw": "馬拉維", "ja": "マラウイ"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 100.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "MV", "iso3": "MDV", "name": {"en": "Maldives", "zh": "马尔代夫", "zh-tw": "馬爾代夫", "ja": "モルディブ"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 50.4, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.125, "hub": "AE-DXB", "tags": ""}, {"id": "ML", "iso3": "MLI", "name": {"en": "Mali", "zh": "马里", "zh-tw": "馬里", "ja": "マリ"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 100.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "MT", "iso3": "MLT", "name": {"en": "Malta", "zh": "马耳他", "zh-tw": "馬耳他", "ja": "マルタ"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 100.8, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "MU", "iso3": "MUS", "name": {"en": "Mauritius", "zh": "毛里求斯", "zh-tw": "毛里裘斯", "ja": "モーリシャス"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 50.4, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.125, "hub": "AE-DXB", "tags": ""}, {"id": "MD", "iso3": "MDA", "name": {"en": "Moldova", "zh": "摩尔多瓦", "zh-tw": "摩爾多瓦", "ja": "モルドバ"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 50.4, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "MC", "iso3": "MCO", "name": {"en": "Monaco", "zh": "摩纳哥", "zh-tw": "摩納哥", "ja": "モナコ"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "EU-AMS", "tags": ""}, {"id": "MN", "iso3": "MNG", "name": {"en": "Mongolia", "zh": "蒙古", "zh-tw": "蒙古", "ja": "モンゴル"}, "continent": "asia", "subregion": "eastAsia", "usdHr": 44.1, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.143, "hub": "AE-DXB", "tags": ""}, {"id": "ME", "iso3": "MNE", "name": {"en": "Montenegro", "zh": "黑山", "zh-tw": "黑山", "ja": "モンテネグロ"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 69.3, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.091, "hub": "EU-AMS", "tags": ""}, {"id": "MA", "iso3": "MAR", "name": {"en": "Morocco", "zh": "摩洛哥", "zh-tw": "摩洛哥", "ja": "モロッコ"}, "continent": "africa", "subregion": "northernAfrica", "usdHr": 46.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.143, "hub": "AE-DXB", "tags": ""}, {"id": "MZ", "iso3": "MOZ", "name": {"en": "Mozambique", "zh": "莫桑比克", "zh-tw": "莫桑比克", "ja": "モザンビーク"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 100.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "NA", "iso3": "NAM", "name": {"en": "Namibia", "zh": "纳米比亚", "zh-tw": "納米比亞", "ja": "ナミビア"}, "continent": "africa", "subregion": "southernAfrica", "usdHr": 94.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.067, "hub": "AE-DXB", "tags": ""}, {"id": "NP", "iso3": "NPL", "name": {"en": "Nepal", "zh": "尼泊尔", "zh-tw": "尼泊爾", "ja": "ネパール"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 37.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "NZ", "iso3": "NZL", "name": {"en": "New Zealand", "zh": "新西兰", "zh-tw": "紐西蘭", "ja": "ニュージーランド"}, "continent": "oceania", "subregion": "australasia", "usdHr": 80.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.167, "hub": "AU-SYD", "tags": ""}, {"id": "NE", "iso3": "NER", "name": {"en": "Niger", "zh": "尼日尔", "zh-tw": "尼日爾", "ja": "ニジェール"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 88.2, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.071, "hub": "AE-DXB", "tags": ""}, {"id": "NG", "iso3": "NGA", "name": {"en": "Nigeria", "zh": "尼日利亚", "zh-tw": "尼日利亞", "ja": "ナイジェリア"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "AE-DXB", "tags": ""}, {"id": "MK", "iso3": "MKD", "name": {"en": "North Macedonia", "zh": "北马其顿", "zh-tw": "北馬其頓", "ja": "北マケドニア"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.25, "hub": "EU-AMS", "tags": ""}, {"id": "NO", "iso3": "NOR", "name": {"en": "Norway", "zh": "挪威", "zh-tw": "挪威", "ja": "ノルウェー"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 88.2, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.071, "hub": "EU-AMS", "tags": ""}, {"id": "OM", "iso3": "OMN", "name": {"en": "Oman", "zh": "阿曼", "zh-tw": "阿曼", "ja": "オマーン"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 75.6, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "AE-DXB", "tags": "M"}, {"id": "PK", "iso3": "PAK", "name": {"en": "Pakistan", "zh": "巴基斯坦", "zh-tw": "巴基斯坦", "ja": "パキスタン"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 41.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.222, "hub": "AE-DXB", "tags": ""}, {"id": "PA", "iso3": "PAN", "name": {"en": "Panama", "zh": "巴拿马", "zh-tw": "巴拿馬", "ja": "パナマ"}, "continent": "americas", "subregion": "centralAmerica", "usdHr": 71.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "US-SJC", "tags": "L"}, {"id": "PG", "iso3": "PNG", "name": {"en": "Papua New Guinea", "zh": "巴布亚新几内亚", "zh-tw": "巴布亞新畿內亞", "ja": "パプアニューギニア"}, "continent": "oceania", "subregion": "melanesia", "usdHr": 37.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.167, "hub": "AU-SYD", "tags": ""}, {"id": "PY", "iso3": "PRY", "name": {"en": "Paraguay", "zh": "巴拉圭", "zh-tw": "巴拉圭", "ja": "パラグアイ"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "PE", "iso3": "PER", "name": {"en": "Peru", "zh": "秘鲁", "zh-tw": "秘魯", "ja": "ペルー"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 64.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.111, "hub": "US-SJC", "tags": "L"}, {"id": "PH", "iso3": "PHL", "name": {"en": "Philippines", "zh": "菲律宾", "zh-tw": "菲律賓", "ja": "フィリピン"}, "continent": "asia", "subregion": "southeastAsia", "usdHr": 60.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.333, "hub": "SG-HUB", "tags": ""}, {"id": "PT", "iso3": "PRT", "name": {"en": "Portugal", "zh": "葡萄牙", "zh-tw": "葡萄牙", "ja": "ポルトガル"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 69.3, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.091, "hub": "EU-AMS", "tags": ""}, {"id": "PR", "iso3": "PRI", "name": {"en": "Puerto Rico", "zh": "波多黎各", "zh-tw": "波多黎各", "ja": "プエルトリコ"}, "continent": "americas", "subregion": "caribbean", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "US-SJC", "tags": "L"}, {"id": "QA", "iso3": "QAT", "name": {"en": "Qatar", "zh": "卡塔尔", "zh-tw": "卡塔爾", "ja": "カタール"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.3, "hub": "AE-DXB", "tags": "M"}, {"id": "RO", "iso3": "ROU", "name": {"en": "Romania", "zh": "罗马尼亚", "zh-tw": "羅馬尼亞", "ja": "ルーマニア"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 75.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.091, "hub": "EU-AMS", "tags": ""}, {"id": "RU", "iso3": "RUS", "name": {"en": "Russia", "zh": "俄罗斯", "zh-tw": "俄羅斯", "ja": "ロシア"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 83.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "EU-AMS", "tags": ""}, {"id": "RW", "iso3": "RWA", "name": {"en": "Rwanda", "zh": "卢旺达", "zh-tw": "盧旺達", "ja": "ルワンダ"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "SA", "iso3": "SAU", "name": {"en": "Saudi Arabia", "zh": "沙特阿拉伯", "zh-tw": "沙地阿拉伯", "ja": "サウジアラビア"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 79.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.091, "hub": "AE-DXB", "tags": "M"}, {"id": "SN", "iso3": "SEN", "name": {"en": "Senegal", "zh": "塞内加尔", "zh-tw": "塞內加爾", "ja": "セネガル"}, "continent": "africa", "subregion": "westernAfrica", "usdHr": 56.7, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.222, "hub": "AE-DXB", "tags": ""}, {"id": "RS", "iso3": "SRB", "name": {"en": "Serbia", "zh": "塞尔维亚", "zh-tw": "塞爾維亞", "ja": "セルビア"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 69.3, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "SK", "iso3": "SVK", "name": {"en": "Slovakia", "zh": "斯洛伐克", "zh-tw": "斯洛伐克", "ja": "スロバキア"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 75.6, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.083, "hub": "EU-AMS", "tags": ""}, {"id": "SI", "iso3": "SVN", "name": {"en": "Slovenia", "zh": "斯洛文尼亚", "zh-tw": "斯洛文尼亞", "ja": "スロベニア"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 75.6, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "ZA", "iso3": "ZAF", "name": {"en": "South Africa", "zh": "南非", "zh-tw": "南非", "ja": "南アフリカ"}, "continent": "africa", "subregion": "southernAfrica", "usdHr": 69.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "ES", "iso3": "ESP", "name": {"en": "Spain", "zh": "西班牙", "zh-tw": "西班牙", "ja": "スペイン"}, "continent": "europe", "subregion": "southernEurope", "usdHr": 91.0, "localBilling": false, "currency": "EUR", "rate": 0.9, "s6": 0.2, "hub": "EU-AMS", "tags": ""}, {"id": "LK", "iso3": "LKA", "name": {"en": "Sri Lanka", "zh": "斯里兰卡", "zh-tw": "斯里蘭卡", "ja": "スリランカ"}, "continent": "asia", "subregion": "southernAsia", "usdHr": 31.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.2, "hub": "AE-DXB", "tags": ""}, {"id": "SE", "iso3": "SWE", "name": {"en": "Sweden", "zh": "瑞典", "zh-tw": "瑞典", "ja": "スウェーデン"}, "continent": "europe", "subregion": "northernEurope", "usdHr": 88.2, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.071, "hub": "EU-AMS", "tags": ""}, {"id": "CH", "iso3": "CHE", "name": {"en": "Switzerland", "zh": "瑞士", "zh-tw": "瑞士", "ja": "スイス"}, "continent": "europe", "subregion": "westernEurope", "usdHr": 94.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "EU-AMS", "tags": ""}, {"id": "TZ", "iso3": "TZA", "name": {"en": "Tanzania", "zh": "坦桑尼亚", "zh-tw": "坦桑尼亞", "ja": "タンザニア"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "TT", "iso3": "TTO", "name": {"en": "Trinidad & Tobago", "zh": "特立尼达和多巴哥", "zh-tw": "千里達和多巴哥", "ja": "トリニダード・トバゴ"}, "continent": "americas", "subregion": "caribbean", "usdHr": 100.8, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.062, "hub": "US-SJC", "tags": "L"}, {"id": "TN", "iso3": "TUN", "name": {"en": "Tunisia", "zh": "突尼斯", "zh-tw": "突尼西亞", "ja": "チュニジア"}, "continent": "africa", "subregion": "northernAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "TR", "iso3": "TUR", "name": {"en": "Türkiye", "zh": "土耳其", "zh-tw": "土耳其", "ja": "トルコ"}, "continent": "asia", "subregion": "westernAsia", "usdHr": 70.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.111, "hub": "AE-DXB", "tags": "M"}, {"id": "UG", "iso3": "UGA", "name": {"en": "Uganda", "zh": "乌干达", "zh-tw": "烏干達", "ja": "ウガンダ"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.1, "hub": "AE-DXB", "tags": ""}, {"id": "UA", "iso3": "UKR", "name": {"en": "Ukraine", "zh": "乌克兰", "zh-tw": "烏克蘭", "ja": "ウクライナ"}, "continent": "europe", "subregion": "easternEurope", "usdHr": 81.9, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.077, "hub": "EU-AMS", "tags": ""}, {"id": "UY", "iso3": "URY", "name": {"en": "Uruguay", "zh": "乌拉圭", "zh-tw": "烏拉圭", "ja": "ウルグアイ"}, "continent": "americas", "subregion": "southAmerica", "usdHr": 63.0, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.0, "hub": "US-SJC", "tags": "L"}, {"id": "UZ", "iso3": "UZB", "name": {"en": "Uzbekistan", "zh": "乌兹别克斯坦", "zh-tw": "烏茲別克", "ja": "ウズベキスタン"}, "continent": "asia", "subregion": "centralAsia", "usdHr": 82.5, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.083, "hub": "AE-DXB", "tags": ""}, {"id": "ZM", "iso3": "ZMB", "name": {"en": "Zambia", "zh": "赞比亚", "zh-tw": "贊比亞", "ja": "ザンビア"}, "continent": "africa", "subregion": "southernAfrica", "usdHr": 69.3, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.273, "hub": "AE-DXB", "tags": ""}, {"id": "ZW", "iso3": "ZWE", "name": {"en": "Zimbabwe", "zh": "津巴布韦", "zh-tw": "津巴布韋", "ja": "ジンバブエ"}, "continent": "africa", "subregion": "easternAfrica", "usdHr": 69.3, "localBilling": false, "currency": "USD", "rate": 1, "s6": 0.273, "hub": "AE-DXB", "tags": ""}];

  
  const megaDepartments = [
    {
      id: "pc-office",
      icon: "laptop",
      color: "#1e293b",
      skuCount: 24620,
      name: { zh: "商用电脑 · 整机终端", "zh-tw": "商用電腦 · 整機終端", en: "Laptops, PCs & Workstations", ja: "法人PC・ワークステーション" },
      short: { zh: "商用电脑", "zh-tw": "商用電腦", en: "Laptops & PCs", ja: "法人PC" },
      groups: [
        {
          id: "notebooks",
          name: { zh: "企业商用笔记本", "zh-tw": "企業商用手提電腦", en: "Commercial Notebooks", ja: "法人モバイルノート" },
          skuCount: 11240,
          leaves: ["轻薄商务本 (ThinkPad X1/T系)", "高管旗舰本 (MacBook Pro/Dell Pro)", "高性价比行政本 (E系/Latitude)", "防固三防工业笔记本"]
        },
        {
          id: "workstations",
          name: { zh: "移动与塔式工作站", "zh-tw": "行動與塔式工作站", en: "AI & CAD Workstations", ja: "AI・CADワークステーション" },
          skuCount: 4180,
          leaves: ["AI推理移动工作站 (ZBook/ThinkPad P)", "金融多屏量化工作站", "ISV认证图形渲染塔式机"]
        },
        {
          id: "desktops",
          name: { zh: "商用台式机与迷你主机", "zh-tw": "商用桌機與迷你主機", en: "Desktops & Mini PCs", ja: "デスクトップ・小型PC" },
          skuCount: 9200,
          leaves: ["1L微型主机 (OptiPlex/Tiny)", "企业一体机 (AIO/iMac)", "云桌面瘦客户机 (Thin Client)"]
        }
      ],
      featuredBrands: ["Lenovo", "Dell", "HP", "Apple"]
    },
    {
      id: "peripherals-av",
      icon: "monitor",
      color: "#334155",
      skuCount: 18940,
      name: { zh: "显示器 · 会议音视频 · 配件", "zh-tw": "顯示器 · 會議音視頻 · 配件", en: "Monitors, Conferencing & Docks", ja: "モニター・Web会議・周辺機器" },
      short: { zh: "显示与会议", "zh-tw": "顯示與會議", en: "Monitors & AV", ja: "会議・周辺機器" },
      groups: [
        {
          id: "monitors",
          name: { zh: "商用显示器与支架", "zh-tw": "商用顯示器與支架", en: "USB-C & Ergonomic Monitors", ja: "法人USB-Cモニター" },
          skuCount: 5620,
          leaves: ["24-27寸 USB-C 90W一线通屏", "34-49寸金融交易带鱼屏", "人体工学双屏气压支臂"]
        },
        {
          id: "av-rooms",
          name: { zh: "Teams / Zoom 会议室硬件", "zh-tw": "Teams / Zoom 會議室硬件", en: "Meeting Room AV Kits", ja: "Teams/Zoom会議室AV" },
          skuCount: 3480,
          leaves: ["4K智能音视频一体机 (Video Bar)", "中大型会议室麦克风阵列", "无线投屏器与会议预约屏"]
        },
        {
          id: "docks-acc",
          name: { zh: "扩展坞、键鼠耳机与线材", "zh-tw": "擴展塢、鍵鼠耳機與線材", en: "Docks, Headsets & Cables", ja: "ドック・ヘッドセット" },
          skuCount: 9840,
          leaves: ["雷电4 / USB-C 企业扩展坞", "主动降噪话务耳机 (Jabra/Poly)", "原厂电源适配器与防窥膜"]
        }
      ],
      featuredBrands: ["Dell", "Yealink", "Logitech", "Lenovo"]
    },
    {
      id: "server-power",
      icon: "server",
      color: "#0369a1",
      skuCount: 26480,
      name: { zh: "服务器 · 核心配件 · 机房电源", "zh-tw": "伺服器 · 核心配件 · 機房電源", en: "Servers, Parts & Rack Power", ja: "サーバー・保守部品・UPS電源" },
      short: { zh: "服务器配件", "zh-tw": "伺服器配件", en: "Servers & UPS", ja: "サーバー・UPS" },
      groups: [
        {
          id: "rack-servers",
          name: { zh: "机架与塔式服务器", "zh-tw": "機架與塔式伺服器", en: "Rack & Tower Servers", ja: "ラック・タワーサーバー" },
          skuCount: 6840,
          leaves: ["1U/2U 双路机架服务器 (PowerEdge/HPE)", "分支办公室静音塔式服务器", "GPU AI推理服务器节点"]
        },
        {
          id: "server-parts",
          name: { zh: "服务器内存、企业硬盘与网卡", "zh-tw": "伺服器記憶體、企業硬碟與網卡", en: "DDR5 ECC, NVMe SSD & NICs", ja: "ECCメモリ・企業向けSSD" },
          skuCount: 14820,
          leaves: ["DDR5 ECC RDIMM 服务器内存", "企业级 U.2 NVMe / SAS 固态与机械盘", "万兆/25G光纤网卡与RAID阵列卡"]
        },
        {
          id: "ups-rack",
          name: { zh: "机房 UPS 电源与标准机柜", "zh-tw": "機房 UPS 電源與標準機櫃", en: "Smart-UPS, PDU & Racks", ja: "UPS無停電電源・ラック" },
          skuCount: 4820,
          leaves: ["机架式在线互动/双转换 UPS", "远程计量智能机柜 PDU", "42U/24U服务器机柜与温湿度探头"]
        }
      ],
      featuredBrands: ["Dell", "APC", "Kingston", "Synology"]
    },
    {
      id: "network-nas",
      icon: "router",
      color: "#0284c7",
      skuCount: 19850,
      name: { zh: "企业网络 · 无线 · 存储耗材", "zh-tw": "企業網絡 · 無線 · 存儲耗材", en: "Networking, Wi-Fi 7 & NAS", ja: "NW機器・Wi-Fi 7・NAS" },
      short: { zh: "网络与存储", "zh-tw": "網絡與存儲", en: "Network & NAS", ja: "NW機器・NAS" },
      groups: [
        {
          id: "firewalls",
          name: { zh: "下一代防火墙与 SD-WAN", "zh-tw": "下一代防火牆與 SD-WAN", en: "NGFW & SD-WAN Gateways", ja: "次世代FW・SD-WAN" },
          skuCount: 3640,
          leaves: ["分支桌面型 NGFW (FortiGate 40F/60F)", "机架高吞吐 HA 防火墙 (100F/200F)", "云管理 SD-WAN 边界网关 (Meraki)"]
        },
        {
          id: "switches-wifi",
          name: { zh: "交换机与企业 Wi-Fi 7 无线", "zh-tw": "交換機與企業 Wi-Fi 7 無線", en: "PoE Switches & Wi-Fi 7 APs", ja: "PoEスイッチ・Wi-Fi 7" },
          skuCount: 10310,
          leaves: ["24/48口千兆/2.5G PoE+供电交换机", "万兆核心三层堆叠交换机", "Wi-Fi 7 三频吸顶无线 AP (UniFi/Aruba)"]
        },
        {
          id: "nas-optics",
          name: { zh: "企业 NAS 存储与光模块布线", "zh-tw": "企業 NAS 存儲與光模組佈線", en: "Enterprise NAS, SFP+ & Cabling", ja: "法人NAS・光トランシーバ" },
          skuCount: 5900,
          leaves: ["4-12盘位桌面/机架群晖 NAS", "10G/25G SFP+ 光模块与 DAC 高速线", "康普/泛达六类/超六类工程网线箱"]
        }
      ],
      featuredBrands: ["Fortinet", "Cisco", "Ubiquiti", "Synology", "CommScope"]
    },
    {
      id: "cloud-suite",
      icon: "cloud",
      color: "#2563eb",
      skuCount: 11260,
      name: { zh: "办公云套件 · ERP · 创意软件", "zh-tw": "辦公雲套件 · ERP · 創意軟件", en: "Office Cloud, ERP & Productivity", ja: "クラウドオフィス・ERP・Adobe" },
      short: { zh: "办公云与ERP", "zh-tw": "辦公雲與ERP", en: "Cloud & ERP", ja: "M365・ERP・AI" },
      groups: [
        {
          id: "m365-gws",
          name: { zh: "微软 M365 与谷歌办公套件", "zh-tw": "微軟 M365 與谷歌辦公套件", en: "Microsoft 365 & Google Workspace", ja: "M365 & Google Workspace" },
          skuCount: 2540,
          leaves: ["M365 商业基础/标准/高级版 (港/新/中)", "M365 E3/E5 企业版与 Copilot AI", "Google Workspace 与 Gemini 企业AI"]
        },
        {
          id: "erp-crm",
          name: { zh: "跨国云 ERP、CRM 与电子签", "zh-tw": "跨國雲 ERP、CRM 與電子簽", en: "Dynamics 365 ERP & eSignature", ja: "Dynamics 365 ERP・電子契約" },
          skuCount: 2010,
          leaves: ["Dynamics 365 Business Central 云ERP", "Dynamics Sales CRM 与 Power BI Pro", "Dropbox 企业云盘与 Sign 电子签章"]
        },
        {
          id: "creative-pdf",
          name: { zh: "PDF 文档、设计与通用办公软件", "zh-tw": "PDF 文檔、設計與通用辦公軟件", en: "Adobe Acrobat, Creative & CAD", ja: "Adobe Acrobat・デザイン・CAD" },
          skuCount: 6710,
          leaves: ["Adobe Acrobat Pro 企业版与 CC 全家桶", "Foxit PDF 企业永久/订阅许可", "AutoCAD / 工程制图与思维导图正版"]
        }
      ],
      featuredBrands: ["Microsoft", "Google", "Dropbox", "Adobe"]
    },
    {
      id: "cyber-sec",
      icon: "shield",
      color: "#dc2626",
      skuCount: 9640,
      name: { zh: "终端安全 · 零信任身份 · 证书", "zh-tw": "終端保安 · 零信任身份 · 證書", en: "EDR, Zero-Trust IAM & SSL", ja: "EDR・ゼロトラスト認証・SSL" },
      short: { zh: "安全零信任", "zh-tw": "保安零信任", en: "Cybersecurity", ja: "セキュリティ" },
      groups: [
        {
          id: "edr-mdr",
          name: { zh: "防勒索 NGAV、EDR 与 7×24 MDR", "zh-tw": "防勒索 NGAV、EDR 與 7×24 MDR", en: "Endpoint EDR, XDR & 24×7 MDR", ja: "エンドポイントEDR・MDR" },
          skuCount: 3420,
          leaves: ["Bitdefender GravityZone 阶梯团购全系", "Bitdefender 7×24 MDR 原厂托管狩猎", "CrowdStrike Falcon 云原生终端防护"]
        },
        {
          id: "iam-dns",
          name: { zh: "多因素认证 MFA、SSO 与 DNS 安全", "zh-tw": "多因素認證 MFA、SSO 與 DNS 保安", en: "MFA, Workforce SSO & DNS Security", ja: "MFA・SSO・DNSセキュリティ" },
          skuCount: 3250,
          leaves: ["Cisco Duo 零信任双因素认证", "Cisco Umbrella DNS 恶意域名阻断", "Okta SSO / Entra ID / 1Password 企业密码库"]
        },
        {
          id: "ssl-awareness",
          name: { zh: "SSL 数字证书与安全意识演练", "zh-tw": "SSL 數碼證書與保安意識演練", en: "SSL Certificates & Phishing Training", ja: "SSLサーバ証明書・標的型訓練" },
          skuCount: 2970,
          leaves: ["DigiCert OV/EV 单域名与通配符 SSL 证书", "KnowBe4 员工防钓鱼模拟演练", "V-Key V-OS 移动应用加密保护"]
        }
      ],
      featuredBrands: ["Bitdefender", "Cisco", "CrowdStrike", "Okta", "DigiCert"]
    },
    {
      id: "backup-migr",
      icon: "database",
      color: "#7c2d12",
      skuCount: 6820,
      name: { zh: "云端备份 · 容灾 · 终端 MDM", "zh-tw": "雲端備份 · 容災 · 終端 MDM", en: "Cloud Backup, DR & UEM/MDM", ja: "バックアップ・災対・MDM管理" },
      short: { zh: "备份与管控", "zh-tw": "備份與管控", en: "Backup & MDM", ja: "バックアップ" },
      groups: [
        {
          id: "saas-backup",
          name: { zh: "M365 / SaaS 云端备份与迁移", "zh-tw": "M365 / SaaS 雲端備份與遷移", en: "SaaS Backup & Tenant Migration", ja: "M365バックアップ・テナント移行" },
          skuCount: 2680,
          leaves: ["AvePoint M365 & Dynamics 自动云备份", "AvePoint FLY / BitTitan 跨租户并购迁移", "Veeam Backup for Microsoft 365"]
        },
        {
          id: "vm-dr",
          name: { zh: "服务器虚拟机防勒索容灾", "zh-tw": "伺服器虛擬機防勒索容災", en: "VMware/Hyper-V Disaster Recovery", ja: "仮想サーバーBCP・災害対策" },
          skuCount: 2140,
          leaves: ["Veeam Data Platform 不可变备份", "Acronis Cyber Protect 整机云灾备"]
        },
        {
          id: "uem-rmm",
          name: { zh: "苹果/安卓 MDM 与远程运维工具", "zh-tw": "蘋果/安卓 MDM 與遠程運維工具", en: "Apple/Mobile MDM & Remote Support", ja: "Mac/iOS MDM・リモート保守" },
          skuCount: 2000,
          leaves: ["Jamf Pro 苹果 Mac/iPad 专属管控", "Hexnode UEM 跨平台移动终端锁机", "Splashtop / Action1 企业远程支持与补丁"]
        }
      ],
      featuredBrands: ["AvePoint", "Veeam", "Jamf", "Acronis"]
    },
    {
      id: "os-db-infra",
      icon: "cpu",
      color: "#4338ca",
      skuCount: 7910,
      name: { zh: "操作系统 · 虚拟化 · 数据库", "zh-tw": "作業系統 · 虛擬化 · 數據庫", en: "Server OS, Virtualization & DB", ja: "サーバーOS・仮想化・DBライセンス" },
      short: { zh: "系统与数据库", "zh-tw": "系統與數據庫", en: "Server OS & DB", ja: "OS・DB基盤" },
      groups: [
        {
          id: "win-linux",
          name: { zh: "Windows Server 与企业 Linux", "zh-tw": "Windows Server 與企業 Linux", en: "Windows Server, ESU & RHEL", ja: "Windows Server・ESU・RHEL" },
          skuCount: 4510,
          leaves: ["Windows Server 2025 标准版/数据中心版", "Win Server 2016/2019 延保安全更新 (ESU)", "Red Hat Enterprise Linux (RHEL) 订阅"]
        },
        {
          id: "db-virt",
          name: { zh: "SQL 数据库与虚拟化平台", "zh-tw": "SQL 數據庫與虛擬化平台", en: "SQL Server & Virtualization", ja: "SQL Server・仮想化基盤" },
          skuCount: 3400,
          leaves: ["SQL Server Standard 按核授权与 CAL", "企业虚拟化替代与超融合架构许可"]
        }
      ],
      featuredBrands: ["Microsoft", "RedHat"]
    },
    {
      id: "managed-ops",
      icon: "headset",
      color: "#0f766e",
      skuCount: 2280,
      name: { zh: "IT 包月托管 · 142国工程师派遣", "zh-tw": "IT 包月託管 · 142國工程師派遣", en: "Managed IT & 142-Country Dispatch", ja: "月額IT保守・142カ国エンジニア派遣" },
      short: { zh: "IT托管与派遣", "zh-tw": "IT託管與派遣", en: "Managed IT", ja: "IT保守・派遣" },
      groups: [
        {
          id: "monthly-mit",
          name: { zh: "企业 IT 按席位包月外包", "zh-tw": "企業 IT 按席位包月外包", en: "Monthly Managed IT Subscriptions", ja: "席数制フルマネージドIT" },
          skuCount: 168,
          leaves: ["Essentials 远程服务台包月", "Business 含定期驻场商业全包", "Premium 7×24 全天候旗舰托管"]
        },
        {
          id: "global-tokens",
          name: { zh: "142 国通用工时令牌与按需上门", "zh-tw": "142 國通用工時令牌與按需上門", en: "142-Country Token Cards & Dispatch", ja: "142カ国時間トークン・現地派遣" },
          skuCount: 1962,
          leaves: ["20h / 30h / 50h 预付跨国通用工时卡", "142 国次工作日 (NBD) 现场工程师上门", "重点城市当日 6 小时紧急抢修派遣"]
        },
        {
          id: "noc-device",
          name: { zh: "网络与服务器 7×24 按台 NOC 代维", "zh-tw": "網絡與伺服器 7×24 按台 NOC 代維", en: "24×7 Per-Device NOC Operations", ja: "24×7 機器単位NOC監視保守" },
          skuCount: 150,
          leaves: ["防火墙/交换机/无线 AP 阶梯代维", "物理与虚拟服务器 7×24 补丁监控"]
        }
      ],
      featuredBrands: ["Brocent"]
    },
    {
      id: "audit-project",
      icon: "building",
      color: "#b45309",
      skuCount: 840,
      name: { zh: "安全审计 · 办公室工程 · 回收", "zh-tw": "保安審計 · 辦公室工程 · 回收", en: "Security Audits, Fit-Out & ITAD", ja: "セキュリティ監査・オフィス構築" },
      short: { zh: "审计与工程", "zh-tw": "審計與工程", en: "Audits & Build", ja: "監査・構築工事" },
      groups: [
        {
          id: "sec-audits",
          name: { zh: "合规安全审计与人工渗透测试", "zh-tw": "合規保安審計與人工滲透測試", en: "CIS Audits & Penetration Testing", ja: "CIS監査・ペネトレーションテスト" },
          skuCount: 140,
          leaves: ["M365 CIS 安全基准深度审计 (85折)", "外网 IP 与 Web/API 人工灰盒渗透测试"]
        },
        {
          id: "office-projects",
          name: { zh: "新办公室弱电开荒、搬迁与 ITAD", "zh-tw": "新辦公室弱電開荒、搬遷與 ITAD", en: "Turnkey Office Fit-Out, Move & ITAD", ja: "新設オフィス配線・移設・ITAD廃棄" },
          skuCount: 700,
          leaves: ["新办公室六类布线、机房与会议室总包", "周末零停机办公室 IT 整体搬迁", "ISO/NIST 认证退役电脑销毁回收证书"]
        }
      ],
      featuredBrands: ["Brocent"]
    }
  ];

  
  const totalIndexedSkus = megaDepartments.reduce((acc, d) => acc + d.skuCount, 0);
  MALL.totalIndexedSkus = totalIndexedSkus;
  MALL.countries142 = countries142;
  MALL.megaDepartments = megaDepartments;
  MALL.categories = [
    {
      id: "all",
      icon: "grid",
      color: "#0f766e",
      skuCount: totalIndexedSkus,
      name: { zh: "全部商品分类", "zh-tw": "全部商品分類", en: "All Departments", ja: "全カテゴリー" },
      short: { zh: "全馆 12.8万+", "zh-tw": "全館 12.8萬+", en: "All 128k+ SKUs", ja: "全12.8万SKU" },
      sub: { zh: "覆盖全球 142 国企业软硬件与服务", "zh-tw": "覆蓋全球 142 國企業軟硬件與服務", en: "142 Countries · Hardware, Cloud & Services", ja: "142カ国対応・機器・クラウド・保守" }
    },
    ...megaDepartments.map(d => ({
      id: d.id,
      icon: d.icon,
      color: d.color,
      skuCount: d.skuCount,
      name: d.name,
      short: d.short,
      sub: {
        zh: d.groups.map(g => g.name.zh).join(" / "),
        "zh-tw": d.groups.map(g => g.name["zh-tw"]).join(" / "),
        en: d.groups.map(g => g.name.en).join(" · "),
        ja: d.groups.map(g => g.name.ja).join("・")
      },
      groups: d.groups
    }))
  ];

  
  const extraBrands = [
    { id: "HPE", logo: "./assets/logos/hpe.svg", name: { zh: "HPE 慧与", "zh-tw": "HPE 慧與", en: "HPE ProLiant", ja: "HPE ProLiant" }, color: "#01a982", badge: { zh: "ProLiant服务器", "zh-tw": "ProLiant伺服器", en: "Rack Servers", ja: "サーバー" } },
    { id: "APC", logo: "./assets/logos/apc.svg", name: { zh: "APC 施耐德", "zh-tw": "APC 施耐德", en: "APC Schneider", ja: "APC Schneider" }, color: "#15803d", badge: { zh: "机房在线UPS", "zh-tw": "機房在線UPS", en: "Online UPS", ja: "機房UPS" } },
    { id: "Yealink", logo: "./assets/logos/yealink.png", name: { zh: "Yealink 亿联", "zh-tw": "Yealink 億聯", en: "Yealink Rooms", ja: "Yealink" }, color: "#0d9488", badge: { zh: "4K视频会议", "zh-tw": "4K視訊會議", en: "Teams / Zoom AV", ja: "Web会議AV" } },
    { id: "Adobe", logo: "./assets/logos/adobe-acrobat.svg", name: { zh: "Adobe", "zh-tw": "Adobe", en: "Adobe VIP", ja: "Adobe VIP" }, color: "#dc2626", badge: { zh: "Acrobat与创意", "zh-tw": "Acrobat與創意", en: "Acrobat & CC", ja: "PDF・Creative" } },
    { id: "Okta", logo: "./assets/logos/okta.svg", name: { zh: "Okta · 1Password", "zh-tw": "Okta · 1Password", en: "Okta & 1Password", ja: "Okta & 1Password" }, color: "#1e40af", badge: { zh: "零信任SSO", "zh-tw": "零信任SSO", en: "Workforce IAM", ja: "ゼロトラストIAM" } },
    { id: "DigiCert", logo: "./assets/logos/digicert.svg", name: { zh: "DigiCert", "zh-tw": "DigiCert", en: "DigiCert PKI", ja: "DigiCert" }, color: "#0284c7", badge: { zh: "OV/EV数字证书", "zh-tw": "OV/EV數碼證書", en: "TLS / SSL PKI", ja: "SSLサーバー証明書" } },
    { id: "Jamf", logo: "./assets/logos/jamf.svg", name: { zh: "Jamf", "zh-tw": "Jamf", en: "Jamf Pro MDM", ja: "Jamf Pro" }, color: "#4f46e5", badge: { zh: "Apple设备管控", "zh-tw": "Apple設備管控", en: "Apple MDM", ja: "Apple端末管理" } },
    { id: "Kingston", logo: "./assets/logos/kingston.svg", name: { zh: "Kingston · Samsung", "zh-tw": "Kingston · Samsung", en: "Kingston & Samsung", ja: "Kingston・Samsung" }, color: "#334155", badge: { zh: "ECC内存/企业SSD", "zh-tw": "ECC記憶體/企業SSD", en: "ECC RAM & NVMe", ja: "ECCメモリ・SSD" } },
    { id: "CommScope", logo: "./assets/logos/commscope.svg", name: { zh: "CommScope", "zh-tw": "CommScope", en: "CommScope", ja: "CommScope" }, color: "#0369a1", badge: { zh: "万兆光模块布线", "zh-tw": "萬兆光模組佈線", en: "SFP+ & Cat6A", ja: "光モジュール配線" } }
  ];
  const seenBrandIds = new Set();
  MALL.brands = [...MALL.brands, ...extraBrands].filter(function (b) {
    if (!b || !b.id || seenBrandIds.has(b.id)) return false;
    seenBrandIds.add(b.id);
    return true;
  });

  
  const l2Mapping = {
    "m365-cis-audit": { l2: "sec-audits", delivery: "engineer", secSpecs: [{ id: "std", label: { zh: "标准 5–7 工作日交付", "zh-tw": "標準 5–7 工作日交付", en: "Standard 5–7 Days", ja: "標準 5〜7営業日" }, mult: 1 }, { id: "exp", label: { zh: "加急 72 小时交付 (+20%)", "zh-tw": "加急 72 小時交付 (+20%)", en: "Express 72h (+20%)", ja: "特急72時間 (+20%)" }, mult: 1.2 }] },
    "managed-it-plan": { l2: "monthly-mit", delivery: "engineer" },
    "bitdefender-gravityzone": { l2: "edr-mdr", delivery: "cloud", secSpecs: [{ id: "1y", label: { zh: "1 年期新购/续费订阅", "zh-tw": "1 年期新購/續費訂閱", en: "1-Year Subscription", ja: "1年間サブスクリプション" }, mult: 1 }, { id: "3y", label: { zh: "3 年期锁价总约 (免涨价风险)", "zh-tw": "3 年期鎖價總約", en: "3-Year Price-Locked Term (×3)", ja: "3年一括価格ロック契約 (×3)" }, mult: 3 }] },
    "prepaid-token-card": { l2: "global-tokens", delivery: "engineer" },
    "microsoft-365-csp": { l2: "m365-gws", delivery: "cloud" },
    "cisco-cloud-security": { l2: "iam-dns", delivery: "cloud", secSpecs: [{ id: "1y", label: { zh: "1 年期企业授权", "zh-tw": "1 年期企業授權", en: "1-Year License", ja: "1年ライセンス" }, mult: 1 }, { id: "3y", label: { zh: "3 年期企业锁价总约 (×3)", "zh-tw": "3 年期企業鎖價總約 (×3)", en: "3-Year Locked Term (×3)", ja: "3年価格ロック (×3)" }, mult: 3 }] },
    "avepoint-m365-backup": { l2: "saas-backup", delivery: "cloud" },
    "dynamics-gemini-ai": { l2: "erp-crm", delivery: "cloud" },
    "dropbox-business-sign": { l2: "erp-crm", delivery: "cloud" },
    "crowdstrike-falcon": { l2: "edr-mdr", delivery: "cloud" },
    "veeam-acronis-dr": { l2: "vm-dr", delivery: "cloud" },
    "lenovo-thinkpad-enterprise": { l2: "notebooks", delivery: "channel", secSpecs: [{ id: "w1", label: { zh: "原厂标准保修 + 当地键盘电源", "zh-tw": "原廠標準保修 + 當地鍵盤電源", en: "Standard Regional Warranty", ja: "現地標準メーカー保証" }, mult: 1 }, { id: "w3", label: { zh: "升级 3 年原厂次日上门保修 (Premier)", "zh-tw": "升級 3 年原廠次日上門保修", en: "3Y Premier NBD Onsite Warranty", ja: "3年オンサイト保証アップグレード" }, mult: 1 }] },
    "dell-hp-workstations": { l2: "workstations", delivery: "channel" },
    "fortinet-fortigate": { l2: "firewalls", delivery: "channel", secSpecs: [{ id: "utp1", label: { zh: "硬件 + 1 年 FortiGuard UTP 安全包", "zh-tw": "硬件 + 1 年 FortiGuard UTP", en: "Appliance + 1Y UTP Bundle", ja: "本体＋1年UTPバンドル" }, mult: 1 }, { id: "utp3", label: { zh: "硬件 + 3 年 UTP 无忧包 (省续费溢价)", "zh-tw": "硬件 + 3 年 UTP 無憂包", en: "Appliance + 3Y UTP Bundle", ja: "本体＋3年UTP一括バンドル" }, mult: 1.72 }] },
    "ubiquiti-unifi-network": { l2: "switches-wifi", delivery: "channel" },
    "synology-enterprise-nas": { l2: "nas-optics", delivery: "channel" },
    "network-server-ops": { l2: "noc-device", delivery: "engineer" },
    "office-turnkey-setup": { l2: "office-projects", delivery: "engineer" },
    "office-relocation-itad": { l2: "office-projects", delivery: "engineer" },
    "penetration-testing": { l2: "sec-audits", delivery: "engineer" }
  };
  MALL.products.forEach(p => {
    const m = l2Mapping[p.id] || {};
    p.l2 = m.l2 || "notebooks";
    p.delivery = m.delivery || "channel";
    if (m.secSpecs) p.secondarySpecs = m.secSpecs;
  });

  
  const newScaleProducts = [
    {
      id: "apple-macbook-commercial",
      cat: "pc-office",
      l2: "notebooks",
      brand: "Apple",
      delivery: "channel",
      route: "/pricing/enterprise-endpoints-workstations",
      visual: "studio-macbook",
      ribbon: { zh: "ABM企业直发", "zh-tw": "ABM企業直發", en: "ABM Ready", ja: "ABM自動登録" },
      ribbonType: "brand",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "Apple MacBook Pro 14/16 (M4 Pro) & MacBook Air 企业商用直采",
        "zh-tw": "Apple MacBook Pro 14/16 (M4 Pro) & MacBook Air 企業商用直採",
        en: "Apple MacBook Pro M4 & MacBook Air Commercial ABM Fleet",
        ja: "Apple MacBook Pro M4 / MacBook Air 法人ABM対応調達"
      },
      oneLiner: {
        zh: "自动写入企业 Apple Business Manager (ABM) 监管锁，支持港/新/中多国键盘定制",
        "zh-tw": "自動寫入企業 Apple Business Manager (ABM)，支援多國鍵盤定制",
        en: "Pre-enrolled in Apple Business Manager (ABM) with US/UK/JP/TC regional keyboards",
        ja: "Apple Business Manager (ABM) 自動登録済・各国語キーボード配列選択可"
      },
      tags: { zh: ["支持ABM入库", "AppleCare+企采"], "zh-tw": ["支援ABM入庫", "AppleCare+企採"], en: ["ABM Enrolled", "AppleCare+"], ja: ["ABM自動登録", "法人請求対応"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 5,
      variants: [
        { id: "mbp14-m4", label: { zh: "MacBook Pro 14 (M4 / 16GB / 512GB) 研发设计主力 ★", "zh-tw": "MacBook Pro 14 (M4 / 16G / 512G) ★", en: "MacBook Pro 14\" (M4 / 16GB / 512GB) ★", ja: "MacBook Pro 14 (M4 / 16G / 512G) ★" }, sku: "MW2U3ZP-A", rfq: true, default: true },
        { id: "mbp14-m4p", label: { zh: "MacBook Pro 14 (M4 Pro / 24GB / 1TB) 高算力架构款", "zh-tw": "MacBook Pro 14 (M4 Pro / 24G / 1TB)", en: "MacBook Pro 14\" (M4 Pro / 24GB / 1TB)", ja: "MacBook Pro 14 (M4 Pro / 24G / 1TB)" }, sku: "MX2H3ZP-A", rfq: true },
        { id: "mba13-m3", label: { zh: "MacBook Air 13 (16GB / 512GB) 高管轻薄差旅款", "zh-tw": "MacBook Air 13 (16G / 512G) 輕薄款", en: "MacBook Air 13\" (16GB / 512GB)", ja: "MacBook Air 13 (16G / 512G) 軽量モデル" }, sku: "MC8K4ZP-A", rfq: true }
      ],
      addon: {
        sku: "BCS-JAMF-STAGE", usd: 45, perUnit: true, recurring: false,
        label: { zh: "加购：Jamf Pro / Intune 零接触策略注入与直送员工工位（US$45/台）", "zh-tw": "加購：Jamf / Intune 零接觸策略注入與直送工位（US$45/台）", en: "Add-On: Jamf/Intune Zero-Touch MDM Enrollment & Shipping (US$45/unit)", ja: "追加：Jamf/Intuneゼロタッチ設定＆社員直送 (US$45/台)" }
      },
      highlights: {
        zh: ["通过授权企业渠道直接关联贵司 Apple Business Manager ID，开机联网即强制受公司管控，员工无法私自抹机绕过", "支持选配英文、繁体、日文等不同国家键盘布局并直发亚太及欧美分支", "可同单绑定 3 年期企业版 AppleCare+ for Enterprise 意外损坏上门换修"],
        "zh-tw": ["出廠直接寫入貴司 Apple Business Manager ID，開機即受公司 MDM 監管", "支援美式英文、繁體、日文鍵盤定制直發", "可同單綁定 3 年 AppleCare+ 企業服務"],
        en: ["Factory-linked to your corporate Apple Business Manager (ABM) organization ID for tamper-proof DEP supervision", "Order US-ANSI, Traditional Chinese or JIS keyboards across APAC hubs", "Optional 3-Year AppleCare+ for Enterprise pool"],
        ja: ["出荷時点で貴社Apple Business Manager (ABM) に自動紐付けされ、初期化してもMDM管理を強制維持", "US英語・日本語JIS・繁体字キーボードの現地調達に対応", "法人向けAppleCare+ 3年保証の同時手配が可能"]
      },
      faq: {
        q: { zh: "去普通零售店买 Mac 和走博迅商用 ABM 渠道买有什么区别？", "zh-tw": "去零售店買 Mac 和走博迅商用 ABM 渠道買有甚麼區別？", en: "Why buy Macs via commercial ABM channel instead of retail stores?", ja: "一般量販店での購入と法人ABMルート調達の最大の違いは？" },
        a: { zh: "零售店买的 Mac 没有底层 ABM 设备归属权，员工重装系统就能脱离公司监控；商用渠道出厂即锁定在企业名下，离职不退还也可远程锁死。", "zh-tw": "零售版無底層 ABM 歸屬權，重裝即可脫離管控；商用版出廠鎖定企業所有權，安全合規。", en: "Retail Macs lack automated ABM DEP ownership lock; commercial ABM units lock MDM supervision at activation even if wiped.", ja: "量販店購入品は初期化で管理外になりますが、法人ABM調達機はOS再インストール時も自動的に自社MDM配下にロックされます。" }
      }
    },

    {
      id: "commercial-mini-desktops",
      cat: "pc-office",
      l2: "desktops",
      brand: "Lenovo",
      delivery: "channel",
      route: "/pricing/enterprise-endpoints-workstations",
      visual: "studio-desktop-mini",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "Lenovo ThinkCentre Tiny / Dell OptiPlex Micro 1升商用微型台式主机",
        "zh-tw": "Lenovo ThinkCentre Tiny / Dell OptiPlex Micro 1升商用微型桌機",
        en: "ThinkCentre M70q Tiny & Dell OptiPlex Micro 1L Desktops",
        ja: "ThinkCentre Tiny / Dell OptiPlex Micro 1L超小型法人デスクトップ"
      },
      oneLiner: {
        zh: "仅书本大小可隐藏背挂于显示器后方，呼叫中心、前台、门店收银与固定工位首选",
        "zh-tw": "僅書本大小可背掛於顯示器後方，前台、門市收銀與固定工位首選",
        en: "1-liter VESA-mountable commercial desktops for fixed offices, trading desks & retail POS",
        ja: "モニター背面にVESAマウント可能な省スペース・高耐久法人デスクトップ"
      },
      tags: { zh: ["1L超小体积", "3年原厂上门"], "zh-tw": ["1L超小體積", "3年原廠上門"], en: ["VESA Mount", "3Y Onsite"], ja: ["省スペース1L", "3年オンサイト"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 10,
      variants: [
        { id: "tc-m70q", label: { zh: "ThinkCentre M70q Gen 5 Tiny (i5 / 16G / 512G / Win11 Pro) ★", "zh-tw": "ThinkCentre M70q Gen 5 Tiny (i5/16G/512G) ★", en: "ThinkCentre M70q Gen 5 Tiny (i5 / 16GB / 512GB) ★", ja: "ThinkCentre M70q Tiny (i5 / 16G / 512G) ★" }, sku: "12TD001XSG", rfq: true, default: true },
        { id: "opti-7020m", label: { zh: "Dell OptiPlex Micro 7020 (i7 vPro / 32G / 512G) 多屏办公款", "zh-tw": "Dell OptiPlex Micro 7020 (i7 vPro / 32G)", en: "Dell OptiPlex Micro 7020 (i7 vPro / 32GB / 512GB)", ja: "Dell OptiPlex Micro 7020 (i7 vPro / 32G)" }, sku: "OPTI-7020M-I7", rfq: true }
      ],
      highlights: {
        zh: ["支持 VESA 挂架直接隐身安装在 24/27 寸显示器背面，桌面零杂乱主机箱", "配备丰富双 DP/HDMI 多屏输出口与千兆有线网口，7×24 连续开机稳定可靠"],
        "zh-tw": ["支援 VESA 背掛於顯示器後方，桌面整潔省空間", "支援多屏輸出與 3 年原廠次日上門保修"],
        en: ["Mounts cleanly behind VESA monitors for zero desk footprint", "Dual/triple display ports, Gigabit LAN & 3-year NBD onsite hardware warranty"],
        ja: ["モニター背面にすっきり格納でき、デスク上のスペースを最大化", "マルチモニター出力標準対応・3年間翌営業日オンサイト保守"]
      },
      faq: {
        q: { zh: "微型台式机包装里带键盘鼠标吗？", "zh-tw": "微型桌機包裝裡帶鍵盤滑鼠嗎？", en: "Do commercial micro desktops include keyboard and mouse?", ja: "キーボードとマウスは付属していますか？" },
        a: { zh: "原厂标配同品牌商用有线键鼠套装（可按需升级无线静音键鼠与 VESA 背挂支架）。", "zh-tw": "原廠標配商用有線鍵鼠套裝，亦可選配無線鍵鼠與 VESA 背掛架。", en: "Yes — ships with standard wired commercial keyboard & mouse (optional wireless combo & VESA bracket).", ja: "はい、メーカー純正の有線キーボード・マウスが標準付属します（ワイヤレス変更やVESA金具追加も可）。" }
      }
    },

    {
      id: "yealink-logitech-rooms",
      cat: "peripherals-av",
      l2: "av-rooms",
      brand: "Yealink",
      delivery: "channel",
      route: "/pricing/new-office-it-setup",
      visual: "studio-meeting-bar",
      ribbon: { zh: "Teams/Zoom认证", "zh-tw": "Teams/Zoom認證", en: "Teams Certified", ja: "Teams/Zoom認定" },
      ribbonType: "tier",
      billingKind: "hardware",
      validUntil: "2027-06-30",
      title: {
        zh: "Yealink 亿联 / Logitech 罗技 4K 智能视频会议室一体机套装",
        "zh-tw": "Yealink 億聯 / Logitech 羅技 4K 智能視像會議室一體機套裝",
        en: "Yealink & Logitech Rally Bar Certified Teams / Zoom Rooms Kits",
        ja: "Yealink・Logitech Rally Bar 認定Teams/Zoom会議室ハードウェア"
      },
      oneLiner: {
        zh: "AI 发言人自动追踪取景 + 桌面触控平板一键入会 + 无线投屏，告别会议室满地转接线",
        "zh-tw": "AI 發言人自動追蹤取景 + 桌面觸控屏一鍵入會 + 無線投屏",
        en: "4K AI speaker-framing video bar + tabletop touch console + wireless content sharing",
        ja: "4K AI話者追尾カメラ＋卓上タッチパネルでワンタッチWeb会議を実現"
      },
      tags: { zh: ["微软官方认证", "一键触控入会"], "zh-tw": ["微軟官方認證", "一鍵觸控入會"], en: ["AI Auto-Framing", "Touch Console"], ja: ["AI自動フレーミング", "設置工事対応"] },
      unitLabel: { zh: "套", "zh-tw": "套", en: "kit", ja: "セット" },
      defaultQty: 1,
      variants: [
        { id: "yl-a30", label: { zh: "Yealink MeetingBar A30 + CTP18 触控屏 (6–12人中型会议室) ★", "zh-tw": "Yealink MeetingBar A30 套裝 (6–12人) ★", en: "Yealink MeetingBar A30 + Touch Panel (6–12 Pax) ★", ja: "Yealink MeetingBar A30 セット (6〜12名室) ★" }, sku: "YL-A30-KIT", usd: 2190, default: true },
        { id: "logi-rally", label: { zh: "Logitech Rally Bar Mini + Tap IP 触控套装 (高管精品会议室)", "zh-tw": "Logitech Rally Bar Mini + Tap 套裝", en: "Logitech Rally Bar Mini + Tap IP Bundle", ja: "Logitech Rally Bar Mini + Tap セット" }, sku: "LOGI-RALLY-M", usd: 2980 },
        { id: "yl-mvc860", label: { zh: "Yealink MVC860 双镜头追踪大型董事会议室套装 (12–25人)", "zh-tw": "Yealink MVC860 大型董事會議室套裝", en: "Yealink MVC860 Boardroom Teams Kit (12–25 Pax)", ja: "Yealink MVC860 大会議室・役員室キット" }, sku: "YL-MVC860", usd: 4450 }
      ],
      addon: {
        sku: "BCS-AV-INST", usd: 550, recurring: false,
        label: { zh: "加购：博迅现场挂墙安装、会议桌暗线穿管与 Teams Rooms 账号联调（US$550/间）", "zh-tw": "加購：博迅現場掛牆安裝、暗線穿管與 Teams Rooms 聯調（US$550/間）", en: "Add-On: On-Site Wall Mounting, Table Conduit & Teams/Zoom Setup (US$550/room)", ja: "追加：壁面取付・テーブル隠蔽配線・Teams/Zoom初期設定工事 (US$550/室)" }
      },
      highlights: {
        zh: ["原生内置 Microsoft Teams Rooms 或 Zoom Rooms 系统，无需员工每次抱笔记本插 HDMI 线", "双 4K 广角+长焦镜头自动特写正在发言的参会人，智能滤除键盘敲击与空调杂音"],
        "zh-tw": ["原生內置 Teams / Zoom Rooms，一鍵觸控入會", "AI 智能追蹤發言人並消除環境雜音"],
        en: ["Runs Microsoft Teams Rooms or Zoom Rooms natively — walk in and tap Join on the table console", "Dual-eye 4K AI camera auto-frames active speakers with acoustic echo & noise cancellation"],
        ja: ["PC持ち込み不要：卓上タッチパネルを1タップするだけでTeams/Zoom会議を開始", "AIカメラが発言者を自動クローズアップし、空調音やタイピングノイズを除去"]
      },
      faq: {
        q: { zh: "装了 Teams 会议室硬件后，客户发来 Zoom 或腾讯会议链接也能开吗？", "zh-tw": "裝了 Teams 會議室硬件後，客戶發來 Zoom 連結也能開嗎？", en: "Can a Teams Room kit join external Zoom or Webex meetings?", ja: "Teams Rooms設定機から取引先のZoomやWebex会議にも参加できますか？" },
        a: { zh: "支持 Direct Guest Join 跨平台直连，并保留 BYOD 一线通模式，插上 USB-C 即可瞬间把会议室大屏和阵列麦借给腾讯会议或任意软件使用。", "zh-tw": "支援跨平台直連及 BYOD USB-C 一線通模式，兼容騰訊會議、Zoom 與 Webex。", en: "Yes — Direct Guest Join connects to Zoom/Webex, plus USB-C BYOD mode works with any laptop app.", ja: "はい。Direct Guest Join機能に加え、USB-Cケーブル接続によるBYODモードであらゆるWeb会議アプリに対応します。" }
      }
    },

    {
      id: "docks-cabling-accessories",
      cat: "peripherals-av",
      l2: "docks-acc",
      brand: "CommScope",
      delivery: "channel",
      route: "/pricing/structured-cabling",
      visual: "studio-dock-cables",
      billingKind: "hardware",
      validUntil: "2027-06-30",
      title: {
        zh: "企业雷电 4 扩展坞、Jabra 降噪耳机 & 康普六类网线/10G光模块配件",
        "zh-tw": "企業雷電 4 擴展塢、Jabra 降噪耳機 & 康普六類網線/10G光模組配件",
        en: "Thunderbolt 4 Docks, Jabra Headsets, SFP+ Optics & Cat6A Cabling",
        ja: "Thunderbolt 4ドック・Jabraヘッドセット・10G SFP+・Cat6A配線部材"
      },
      oneLiner: {
        zh: "IT 行政日常高频复购耗材与机房备件一站集采，告别零散报销贴票",
        "zh-tw": "IT 行政日常高頻複購配件與機房備件一站集採，統一對公發票",
        en: "Consolidate daily IT accessories, optics & cabling spares onto one corporate invoice",
        ja: "日々のIT周辺機器・光トランシーバ・LANケーブルを法人請求書一本で調達"
      },
      tags: { zh: ["行政高频集采", "机房原厂兼容"], "zh-tw": ["行政高頻集採", "機房原廠兼容"], en: ["Bulk IT Spares", "100% Tested"], ja: ["備品一括調達", "純正互換検証済"] },
      unitLabel: { zh: "件/箱", "zh-tw": "件/箱", en: "unit", ja: "個/箱" },
      defaultQty: 10,
      variants: [
        { id: "dock-tb4", label: { zh: "Lenovo / Dell 雷电 4 双4K企业级供电扩展坞 (100W PD) ★", "zh-tw": "雷電 4 雙4K企業供電擴展塢 (100W) ★", en: "Enterprise Thunderbolt 4 Dual-4K 100W Dock ★", ja: "法人Thunderbolt 4 デュアル4Kドック ★" }, sku: "40B00135-TB4", usd: 239, default: true },
        { id: "jabra-e2", label: { zh: "Jabra Evolve2 65 蓝牙无线双耳降噪办公耳机 (Teams认证)", "zh-tw": "Jabra Evolve2 65 無線降噪耳機", en: "Jabra Evolve2 65 Wireless Teams Headset", ja: "Jabra Evolve2 65 ワイヤレスヘッドセット" }, sku: "JAB-EV2-65", usd: 185 },
        { id: "sfp-10g", label: { zh: "10GBASE-SR SFP+ 万兆多模光模块 (兼容 Cisco/Fortinet/HPE)", "zh-tw": "10GBASE-SR SFP+ 萬兆多模光模組", en: "10GBASE-SR SFP+ 850nm Transceiver", ja: "10GBASE-SR SFP+ 光トランシーバ" }, sku: "SFP-10G-SR-ENT", usd: 38 },
        { id: "cat6a-box", label: { zh: "CommScope 康普超六类 (Cat6A) 低烟无卤工程网线 (305米/箱)", "zh-tw": "CommScope 康普 Cat6A 低煙無鹵網線 (305m/箱)", en: "CommScope Cat6A LSZH UTP Bulk Cable (305m Box)", ja: "CommScope Cat6A 難燃LANケーブル (305m箱)" }, sku: "CS44Z1-CAT6A", usd: 245 }
      ],
      highlights: {
        zh: ["把分散在京东/亚马逊零散报销的扩展坞、转换线、光模块与跳线纳入企业月结统一采购单", "康普原厂工程箱线支持防伪溯源，符合甲级写字楼消防低烟无卤（LSZH）阻燃验收标准"],
        "zh-tw": ["將零散報銷的擴展塢、耳機、光模組納入企業統一對公賬單", "康普低煙無鹵網線符合甲級寫字樓消防阻燃標準"],
        en: ["Eliminate employee expense-report chaos by bundling docks, headsets & optics on one PO", "CommScope LSZH Cat6A cables meet Grade-A commercial building fire-safety codes"],
        ja: ["立替経費精算の手間を省き、ドック・ヘッドセット・光モジュールを一括購買", "ビル消防基準を満たすCommScope純正LSZH Cat6Aケーブル"]
      },
      faq: {
        q: { zh: "万兆光模块能确保识别思科或飞塔交换机不报错吗？", "zh-tw": "萬兆光模組能確保識別思科或飛塔交換機不報錯嗎？", en: "Are SFP+ optics coded for Cisco, Fortinet or Aruba switches?", ja: "SFP+トランシーバはCiscoやFortinet機器でエラーなく認識されますか？" },
        a: { zh: "下单时备注目标交换机品牌型号，出库前已完成对应厂商 EEPROM 兼容编码写入与光衰实测。", "zh-tw": "出庫前按目標品牌完成 EEPROM 兼容編碼寫入與真機光衰實測。", en: "Yes — pre-coded to your exact switch vendor (Cisco, Fortinet, Aruba, Ubiquiti or Dell) and DOM-tested.", ja: "はい、ご使用のスイッチメーカー（Cisco/Fortinet/Aruba等）に合わせてEEPROM書込・実機検証済品を出荷します。" }
      }
    },

    {
      id: "dell-hpe-rack-servers",
      cat: "server-power",
      l2: "rack-servers",
      brand: "Dell",
      delivery: "channel",
      route: "/pricing/network-server-maintenance",
      visual: "studio-server-1u",
      ribbon: { zh: "CTO按需定制", "zh-tw": "CTO按需定制", en: "Custom CTO", ja: "CTO構成対応" },
      ribbonType: "brand",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "Dell PowerEdge R660xs / R760 & HPE ProLiant 企业机架式服务器",
        "zh-tw": "Dell PowerEdge R660xs / R760 & HPE ProLiant 企業機架式伺服器",
        en: "Dell PowerEdge R660/R760 & HPE ProLiant Gen11 Rack Servers",
        ja: "Dell PowerEdge / HPE ProLiant Gen11 法人ラックマウントサーバー"
      },
      oneLiner: {
        zh: "本地 ERP、虚拟化集群与边缘计算主力底座，含 iDRAC9 远程带外管理与双电冗余",
        "zh-tw": "本地 ERP、虛擬化集群主力底座，含 iDRAC9 帶外管理與雙電源冗餘",
        en: "Dual Xeon Scalable virtualization & ERP hosts with iDRAC9/iLO6 & 4-hour Mission Critical support",
        ja: "仮想化基盤・基幹ERP向けデュアルXeonサーバー（iDRAC/iLO・冗長電源標準）"
      },
      tags: { zh: ["原厂4h上门可选", "支持RAID预装"], "zh-tw": ["原廠4h上門可選", "支援RAID預裝"], en: ["Xeon Scalable", "4hr Onsite SLA"], ja: ["冗長電源搭載", "4時間保守対応"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "server", ja: "台" },
      defaultQty: 2,
      variants: [
        { id: "pe-r360", label: { zh: "PowerEdge R360 1U 单路入门机架 (Xeon E-2436 / 32G / 2×960G SSD)", "zh-tw": "PowerEdge R360 1U 單路分支伺服器", en: "PowerEdge R360 1U Branch Server (32GB / 2×960GB SSD)", ja: "PowerEdge R360 1U 拠点向けサーバー" }, sku: "PE-R360-STD", rfq: true },
        { id: "pe-r660xs", label: { zh: "PowerEdge R660xs 1U 双路主力虚拟化主机 (2×Silver / 128G / RAID) ★", "zh-tw": "PowerEdge R660xs 1U 雙路虛擬化主機 ★", en: "PowerEdge R660xs 1U Dual-Xeon Host (128GB RAM) ★", ja: "PowerEdge R660xs 1U 仮想化標準ホスト ★" }, sku: "PE-R660XS-128", rfq: true, default: true },
        { id: "pe-r760", label: { zh: "PowerEdge R760 2U 高密存储与本地 AI GPU 服务器 (256G+)", "zh-tw": "PowerEdge R760 2U 大容量與 GPU 伺服器", en: "PowerEdge R760 2U High-Capacity / GPU Server", ja: "PowerEdge R760 2U 大容量・GPU対応サーバー" }, sku: "PE-R760-GPU", rfq: true }
      ],
      addon: {
        sku: "BCS-SRV-RACK", usd: 380, perUnit: true, recurring: false,
        label: { zh: "加购：博迅机房现场导轨上架、iDRAC 带外配置、RAID 初始化与 ESXi/WinServer 部署（US$380/台）", "zh-tw": "加購：博迅現場上架、RAID 初始化與虛擬化系統部署（US$380/台）", en: "Add-On: On-Site Rail Racking, iDRAC, RAID & Hypervisor Build (US$380/server)", ja: "追加：現地ラッキング・iDRAC設定・RAID/仮想化OS構築 (US$380/台)" }
      },
      highlights: {
        zh: ["支持全球 100+ 国家当地官方渠道按单配置交付（CTO），享受所在国原厂 3 年/5 年 7×24×4 小时备件上门", "热插拔铂金双电源 + 硬件 RAID 卡（PERC H755），保障核心业务不宕机"],
        "zh-tw": ["支援全球當地渠道 CTO 定制與所在國原廠 7×24×4h 備件上門", "雙冗餘熱插拔電源與硬件 RAID 卡保障高可用"],
        en: ["CTO-configured through local country distributors with 3Y/5Y ProSupport Mission Critical 4-hour parts SLA", "Dual hot-plug titanium PSUs & hardware RAID controller"],
        ja: ["各国正規ディストリビューター経由のCTO構成および24時間365日4時間オンサイト保守に対応", "ホットプラグ冗長電源およびハードウェアRAIDコントローラー搭載"]
      },
      faq: {
        q: { zh: "海外子公司机房买服务器，博迅能包揽从采购、操作系统安装到以后每月巡检吗？", "zh-tw": "海外子公司買伺服器，博迅能包攬採購、上架安裝與每月巡檢嗎？", en: "Can Brocent procure, rack, install OS and manage the server monthly overseas?", ja: "海外拠点向けのサーバー調達から現地ラッキング、開通後の月額保守まで一括依頼できますか？" },
        a: { zh: "这正是博迅的核心优势：当地合规供货 + 当地工程师进机房上架装系统 + 后续 US$49.23/月起的 7×24 NOC 监控补丁代维一站闭环。", "zh-tw": "完全可以：當地供貨 + 工程師進機房上架 + 後續 7×24 NOC 代維一站閉環。", en: "Yes — local country sourcing, field engineer datacenter racking, and ongoing 24×7 NOC management under one roof.", ja: "はい。現地調達からDCラッキング構築、開通後の24×7リモート監視保守までワンストップで完結します。" }
      }
    },

    {
      id: "server-ram-ssd-parts",
      cat: "server-power",
      l2: "server-parts",
      brand: "Kingston",
      delivery: "channel",
      route: "/pricing/hardware-storage",
      visual: "studio-parts-kit",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "服务器原厂兼容 DDR5 ECC 内存条 & Samsung/Intel 企业级固态硬盘备件",
        "zh-tw": "伺服器原廠兼容 DDR5 ECC 記憶體 & Samsung/Intel 企業級固態硬碟備件",
        en: "Server DDR5 ECC RDIMM Memory & Enterprise NVMe / SATA SSD Spares",
        ja: "サーバー用DDR5 ECC RDIMMメモリ＆法人向け高耐久NVMe/SATA SSD"
      },
      oneLiner: {
        zh: "针对老服务器扩容与坏盘紧急替换，按服务器 Service Tag 精确匹配零不兼容风险",
        "zh-tw": "針對伺服器擴容與壞碟替換，按伺服器 Service Tag 精確匹配",
        en: "Service-Tag verified server memory & DWPD-rated datacenter SSDs for upgrades & spares",
        ja: "サービスタグ照合済みの確実な互換性・データセンター向け高耐久SSD＆ECCメモリ"
      },
      tags: { zh: ["按序列号精准匹配", "断电掉电保护"], "zh-tw": ["按序列號匹配", "斷電保護PLP"], en: ["PLP Power-Loss", "ECC Registered"], ja: ["PLP停電保護", "互換性保証"] },
      unitLabel: { zh: "条/块", "zh-tw": "條/顆", en: "module", ja: "枚/台" },
      defaultQty: 4,
      variants: [
        { id: "ram-32g-d5", label: { zh: "32GB DDR5-4800/5600 ECC RDIMM 服务器注册内存 ★", "zh-tw": "32GB DDR5 ECC RDIMM 伺服器記憶體 ★", en: "32GB DDR5-5600 ECC Registered RDIMM ★", ja: "32GB DDR5-5600 ECC RDIMM サーバーメモリ ★" }, sku: "KSM56R46BD4-32", rfq: true, default: true },
        { id: "ram-64g-d5", label: { zh: "64GB DDR5-5600 ECC RDIMM 虚拟化扩容大内存", "zh-tw": "64GB DDR5 ECC RDIMM 大容量記憶體", en: "64GB DDR5-5600 ECC Registered RDIMM", ja: "64GB DDR5-5600 ECC RDIMM 大容量メモリ" }, sku: "KSM56R46BD4-64", rfq: true },
        { id: "ssd-960-sata", label: { zh: "Samsung PM893 960GB 2.5寸企业级 SATA SSD (带断电保护)", "zh-tw": "Samsung PM893 960GB 企業級 SATA SSD", en: "Samsung PM893 960GB Enterprise SATA SSD (PLP)", ja: "Samsung PM893 960GB 企業向けSATA SSD" }, sku: "MZ7L3960HCJR", rfq: true },
        { id: "ssd-384-nvme", label: { zh: "3.84TB U.2 NVMe 高性能数据库企业固态盘 (PM9A3)", "zh-tw": "3.84TB U.2 NVMe 企業級高速固態碟", en: "Samsung PM9A3 3.84TB U.2 Gen4 NVMe SSD", ja: "Samsung PM9A3 3.84TB U.2 NVMe SSD" }, sku: "MZQL23T8HCLS", rfq: true }
      ],
      highlights: {
        zh: ["绝不混用消费级家用 SSD 上服务器：全系配备 PLP 硬件断电电容保护与高写入寿命（DWPD）", "下单提供服务器 SN / Service Tag，博迅硬件工程师免费核验通道数、频率降频规则与托架尺寸"],
        "zh-tw": ["全系配備 PLP 硬件掉電保護，杜絕家用 SSD 上機房掉盤風險", "免費按伺服器 SN 核驗通道規則與硬碟托架"],
        en: ["Enterprise PLP power-loss capacitors & high endurance — never risk consumer SSDs in RAID arrays", "Free Service-Tag compatibility & caddy verification by Brocent server engineers"],
        ja: ["PLP（電源喪失保護）搭載のデータセンター専用SSDのみ厳選", "既存サーバーのシリアル番号からメモリチャネル構成・マウンタ適合を事前確認"]
      },
      faq: {
        q: { zh: "买了内存和硬盘但我们办公室没人敢拆服务器停机安装怎么办？", "zh-tw": "買了記憶體和硬碟但沒人敢拆伺服器安裝怎麼辦？", en: "Can a Brocent engineer install the RAM/SSD upgrade during an off-hours window?", ja: "夜間や休日にエンジニアが現地でメモリ増設作業を代行してくれますか？" },
        a: { zh: "可同单加购 2 小时现场派遣或使用工时令牌卡，由博迅 L2 服务器工程师在周末/晚间窗口带防静电手环上门扩容并校验 RAID 状态。", "zh-tw": "可搭配現場派遣由博迅 L2 伺服器工程師於非辦公時間上門擴容並驗證 RAID。", en: "Yes — pair with an onsite engineer token/visit for safe weekend/evening installation and BIOS/RAID verification.", ja: "はい、時間トークンまたはスポット派遣と併用で、L2サーバーエンジニアが営業時間外に増設・動作確認を実施します。" }
      }
    },

    {
      id: "apc-smart-ups-rack",
      cat: "server-power",
      l2: "ups-rack",
      brand: "APC",
      delivery: "channel",
      route: "/pricing/hardware-storage",
      visual: "studio-ups-rack",
      billingKind: "hardware",
      validUntil: "2027-06-30",
      title: {
        zh: "APC Smart-UPS 机架式不间断电源、远程网卡与 42U/24U 标准机柜",
        "zh-tw": "APC Smart-UPS 機架式不斷電系統、遠程網卡與標準機櫃",
        en: "APC Smart-UPS Rackmount Power, Network Cards & Server Racks",
        ja: "APC Smart-UPS ラックマウント無停電電源・ネットワークカード・ラック"
      },
      oneLiner: {
        zh: "预防大楼突发停电与市电浪涌烧毁防火墙/NAS，支持自动发邮件告警与优雅关机",
        "zh-tw": "預防寫字樓突發停電與浪湧損壞防火牆/NAS，支援停電告警與自動優雅關機",
        en: "Pure sine-wave battery backup & SNMP power-event alerts for branch racks & NAS",
        ja: "ビル停電や瞬停からFW・NAS・サーバーを保護し、SNMP通知＆自動シャットダウンを実行"
      },
      tags: { zh: ["写字楼停电保护", "纯正弦波输出"], "zh-tw": ["停電自動關機", "純正弦波輸出"], en: ["Pure Sine Wave", "SNMP Managed"], ja: ["正弦波出力", "停電自動停止"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "unit", ja: "台" },
      defaultQty: 1,
      variants: [
        { id: "apc-1500", label: { zh: "APC Smart-UPS 1500VA 2U 机架式液晶款 (分支网络机柜标配) ★", "zh-tw": "APC Smart-UPS 1500VA 2U 機架式 ★", en: "APC Smart-UPS 1500VA 2U LCD Rackmount ★", ja: "APC Smart-UPS 1500VA 2U ラック型 ★" }, sku: "SMT1500RMI2UC", usd: 890, default: true },
        { id: "apc-3000", label: { zh: "APC Smart-UPS 3000VA 2U 高功率服务器与双NAS护航款", "zh-tw": "APC Smart-UPS 3000VA 2U 伺服器款", en: "APC Smart-UPS 3000VA 2U Rackmount", ja: "APC Smart-UPS 3000VA 2U 高出力モデル" }, sku: "SMT3000RMI2UC", usd: 1790 },
        { id: "apc-nmc", label: { zh: "APC UPS Network Management Card 3 远程 SNMP 监控网卡", "zh-tw": "APC UPS 遠程 SNMP 監控網卡", en: "APC UPS Network Management Card 3 (AP9640)", ja: "APC ネットワークマネジメントカード3" }, sku: "AP9640", usd: 360 }
      ],
      addon: {
        sku: "BCS-OPS-UPS1", usd: 21.00, recurring: true,
        label: { zh: "加购：博迅 7×24 UPS 电池老化预警与大楼停电联动自动关机守护（US$21/月）", "zh-tw": "加購：博迅 7×24 UPS 電池老化預警與停電聯動守護（US$21/月）", en: "Add-On: 24×7 UPS Battery Health & Power-Event NOC Monitoring (US$21/mo)", ja: "追加：24×7 バッテリー劣化監視＆停電アラート運用 (US$21/月)" }
      },
      highlights: {
        zh: ["很多办公室周末物业检修拉闸断电导致群晖 NAS 阵列崩溃，一台 Smart-UPS 即可通过 USB/网口通知 NAS 在电量耗尽前安全关机", "自带 SmartConnect 云端端口，电池寿命到期前自动提醒更换电芯"],
        "zh-tw": ["週末物業停電檢修時自動通知群暉 NAS 與伺服器安全關機，避免陣列損毀", "支援電池壽命到期提前預警"],
        en: ["Triggers graceful shutdown on Synology NAS & ESXi hosts during weekend building power cuts", "SmartConnect cloud port alerts ahead of battery end-of-life"],
        ja: ["ビル法定停電や夜間落雷時もNAS・仮想サーバーを安全に自動シャットダウン", "バッテリー交換時期を事前検知し突然の電源断を防止"]
      },
      faq: {
        q: { zh: "UPS 因为内置铅酸/锂电池无法国际快递，在海外分公司怎么买？", "zh-tw": "UPS 含大電池無法國際快遞，在海外分公司怎麼買？", en: "How are heavy battery UPS units delivered internationally?", ja: "大型バッテリー内蔵のUPSは海外拠点へどのように納品されますか？" },
        a: { zh: "UPS 严禁空运跨境，博迅全部通过目标国家当地正规供应链地面物流直发机房，匹配当地电压（110V/220V/230V）与插座制式。", "zh-tw": "博迅全部通過目標國家當地現貨庫地面物流直發，精確匹配當地電壓與插座標準。", en: "UPS units never ship cross-border air; Brocent fulfills domestically via in-country distributors matched to local voltage (110V/230V) and plugs.", ja: "航空輸送制限があるため、必ず設置国内の正規代理店倉庫から現地電圧・プラグ仕様品を陸上配送します。" }
      }
    },

    {
      id: "cisco-catalyst-meraki-switches",
      cat: "network-nas",
      l2: "switches-wifi",
      brand: "Cisco",
      delivery: "channel",
      route: "/pricing/cisco-security",
      visual: "studio-switch-24p",
      billingKind: "hardware_rfq",
      rfqMode: true,
      validUntil: "Live Channel Lock",
      title: {
        zh: "Cisco Catalyst 9200L / Meraki 云管企业千兆与万兆 PoE+ 核心交换机",
        "zh-tw": "Cisco Catalyst 9200L / Meraki 雲管企業千兆與萬兆 PoE+ 核心交換機",
        en: "Cisco Catalyst 9200L / 1200 & Meraki MS Managed PoE+ Switches",
        ja: "Cisco Catalyst 9200L / Meraki MS 法人向け管理型PoE+スイッチ"
      },
      oneLiner: {
        zh: "跨国集团全球合规标准件：支持双电源堆叠、802.1X 准入与 SmartNet 原厂维保",
        "zh-tw": "跨國集團全球合規標準件：支援雙電源堆疊、802.1X 准入與 SmartNet 原廠維保",
        en: "Global enterprise standard L2/L3 PoE+ switching with stacking & Cisco SmartNet NBD/4hr",
        ja: "グローバル企業の標準L2/L3スイッチ（スタック冗長・802.1X認証・SmartNet保守対応）"
      },
      tags: { zh: ["外企总部标准件", "SmartNet联保"], "zh-tw": ["外企總部標準件", "SmartNet聯保"], en: ["StackWise", "SmartNet SLA"], ja: ["外資標準機器", "SmartNet対応"] },
      unitLabel: { zh: "台", "zh-tw": "台", en: "switch", ja: "台" },
      defaultQty: 2,
      variants: [
        { id: "cbs-1200-24p", label: { zh: "Cisco Catalyst 1200-24P-4G (24口 PoE+ + 4×SFP · 中小办公室高性价比)", "zh-tw": "Cisco Catalyst 1200-24P-4G (24埠 PoE+)", en: "Catalyst 1200-24P-4G (24-Port PoE+ SMB)", ja: "Catalyst 1200-24P-4G (24ポートPoE+)" }, sku: "C1200-24P-4G", rfq: true },
        { id: "c9200l-24p", label: { zh: "Catalyst 9200L-24P-4X (24口 PoE+ + 4×10G万兆上行) 外企主力 ★", "zh-tw": "Catalyst 9200L-24P-4X (4×10G上行) ★", en: "Catalyst 9200L-24P-4X (4×10G Uplink) ★", ja: "Catalyst 9200L-24P-4X (10G×4上り) ★" }, sku: "C9200L-24P-4X-E", rfq: true, default: true },
        { id: "c9200l-48p", label: { zh: "Catalyst 9200L-48P-4X (48口全千兆 PoE+ 740W + 4×10G)", "zh-tw": "Catalyst 9200L-48P-4X (48埠 PoE+)", en: "Catalyst 9200L-48P-4X (48-Port PoE+ 10G)", ja: "Catalyst 9200L-48P-4X (48ポートPoE+)" }, sku: "C9200L-48P-4X-E", rfq: true }
      ],
      addon: {
        sku: "BCS-OPS-SW1", usd: 23.20, perUnit: true, recurring: true,
        label: { zh: "加购：博迅交换机 VLAN 配置每日自动备份与端口状态 7×24 NOC 监控（US$23.20/台/月）", "zh-tw": "加購：交換機配置每日自動備份與 7×24 埠監控（US$23.20/台/月）", en: "Add-On: Managed Switch Config Backup & 24×7 Port Health Ops (US$23.20/mo)", ja: "追加：スイッチ設定バックアップ＆24×7ポート監視保守 (US$23.20/台/月)" }
      },
      highlights: {
        zh: ["满足欧美上市集团 IT 标准清单（BOM Standard），支持按贵司全球折扣号（Deal ID）在亚太当地落地供货", "搭配 StackWise 堆叠套件可将多台交换机虚拟为单台逻辑核心，单台断电不影响整层网络"],
        "zh-tw": ["滿足跨國集團全球標準 BOM，支援在亞太各地合規落地供貨與 SmartNet 註冊", "支援堆疊高可用架構"],
        en: ["Matches multinational HQ hardware standards with local APAC fulfillment & SmartNet registration", "StackWise backplane redundancy keeps office floors online if one switch fails"],
        ja: ["グローバル本社の標準機器リスト（Cisco指定）に完全準拠してアジア各国で現地調達", "スタック構成による高い耐障害性とSmartNetメーカー保守登録に対応"]
      },
      faq: {
        q: { zh: "Catalyst 9200L 必须同时购买 Cisco DNA 订阅许可吗？", "zh-tw": "Catalyst 9200L 必須同時購買 Cisco DNA 訂閱許可嗎？", en: "Does Catalyst 9200L require mandatory DNA Essentials subscription at purchase?", ja: "Catalyst 9200L購入時はDNAライセンスの同時購入が必須ですか？" },
        a: { zh: "按思科原厂政策新购 C9200L 需绑定首期 3 年 DNA Essentials/Advantage 许可（锁价单会自动合并列明硬件+DNA+SmartNet 明细；到期后基础二三层交换功能永久可用）。", "zh-tw": "按思科政策新購需綁定首期 3 年 DNA 許可，報價單會透明列明硬件+DNA+SmartNet 組合；到期後 Network Essentials 基礎功能永久可用。", en: "Per Cisco policy, new C9200L orders attach a 3Y DNA term (itemized transparently on your locked quote; Network Essentials perpetual switching continues post-term).", ja: "Cisco規定により新規購入時は3年DNAライセンスがバンドルされます（見積書に明記。期間満了後も基本スイッチ機能は永続利用可能です）。" }
      }
    },

    {
      id: "adobe-acrobat-creative",
      cat: "cloud-suite",
      l2: "creative-pdf",
      brand: "Adobe",
      delivery: "cloud",
      route: "/pricing/adobe-acrobat",
      visual: "studio-adobe-cad",
      billingKind: "license_annual",
      validUntil: "2027-06-30",
      title: {
        zh: "Adobe Acrobat Pro 企业 PDF 编辑签章 & Creative Cloud 团队设计正版",
        "zh-tw": "Adobe Acrobat Pro 企業 PDF 編輯簽章 & Creative Cloud 團隊設計正版",
        en: "Adobe Acrobat Pro VIP Teams & Creative Cloud Enterprise Licensing",
        ja: "Adobe Acrobat Pro 法人VIPライセンス＆Creative Cloud グループ版"
      },
      oneLiner: {
        zh: "企业 VIP 控制台随时把许可从离职员工收回转给新人，彻底告别个人账号资产流失",
        "zh-tw": "企業 VIP 控制台隨時回收離職員工授權並重新分配，告別個人賬號流失",
        en: "Central VIP Admin Console lets IT reassign licenses instantly when staff change",
        ja: "法人VIP管理コンソールで退職者から新入社員へライセンスを即時付け替え可能"
      },
      tags: { zh: ["VIP管理后台", "支持离职回收"], "zh-tw": ["VIP管理後台", "支援離職回收"], en: ["VIP Console", "Reassignable"], ja: ["VIP管理画面", "ライセンス付替可"] },
      unitLabel: { zh: "用户/年", "zh-tw": "用戶/年", en: "user/yr", ja: "ユーザー/年" },
      defaultQty: 5,
      variants: [
        { id: "acr-std", label: { zh: "Adobe Acrobat Standard 企业标准版 (Win端 PDF编辑合并)", "zh-tw": "Acrobat Standard 企業標準版 (Win)", en: "Acrobat Standard for Teams (Windows)", ja: "Acrobat Standard グループ版 (Win)" }, sku: "ADB-ACR-STD", usd: 186 },
        { id: "acr-pro", label: { zh: "Adobe Acrobat Pro 全平台专业版 (Win/Mac + OCR识别对比) ★", "zh-tw": "Acrobat Pro 全平台專業版 (Win/Mac) ★", en: "Acrobat Pro for Teams (Win/Mac + OCR) ★", ja: "Acrobat Pro グループ版 (Win/Mac) ★" }, sku: "ADB-ACR-PRO", usd: 288, default: true },
        { id: "cc-single", label: { zh: "Photoshop / Illustrator 单应用企业团队版 (含商用字体合规)", "zh-tw": "Photoshop / Illustrator 單應用團隊版", en: "Creative Cloud Single App for Teams", ja: "Creative Cloud 単体プラン (法人版)" }, sku: "ADB-CC-APP", usd: 456 },
        { id: "cc-all", label: { zh: "Creative Cloud All Apps 创意设计全家桶团队版 (20+款软件)", "zh-tw": "Creative Cloud All Apps 全家桶團隊版", en: "Creative Cloud All Apps for Teams (20+ Apps)", ja: "Creative Cloud コンプリートプラン法人版" }, sku: "ADB-CC-ALL", usd: 1080 }
      ],
      highlights: {
        zh: ["100% 原厂 Adobe VIP Marketplace 正版商业授权，彻底规避盗版软件律师函合规风险", "中途新增席位自动按剩余周年天数折算差价（Co-term），全部席位统一同一天续费"],
        "zh-tw": ["100% 原廠 Adobe VIP 正版商業授權，規避合規審計風險", "中途加席自動按剩餘天數折算，統一到期日方便管理"],
        en: ["100% genuine Adobe VIP commercial licensing — eliminates software audit liability", "Mid-term seat additions prorate automatically to a single annual renewal date"],
        ja: ["100%正規Adobe VIP商用ライセンスによりコンプライアンスリスクを完全解消", "期中の追加ライセンスも契約満了日に自動日割り調整され更新管理が容易"]
      },
      faq: {
        q: { zh: "法务财务只需要改几页 PDF，有没有比 Adobe 更便宜的正版买断替代？", "zh-tw": "只需要基礎編輯 PDF，有沒有比 Adobe 更具性價比的正版替代？", en: "Do you also offer lower-cost perpetual PDF editors like Foxit?", ja: "より低コストな法人向けPDF編集ソフトの取り扱いはありますか？" },
        a: { zh: "有！商城同步提供 Foxit PDF Editor（福昕企业版），采购成本约为 Acrobat 的一半且兼容全部 ISO PDF 标准，可在购物车备注混合配置。", "zh-tw": "有！商城同步直供 Foxit PDF Editor 企業版，成本約省一半，適合全員普及部署。", en: "Yes — we also supply Foxit PDF Editor Enterprise at ~50% lower TCO for broad staff deployment.", ja: "はい、約半額のコストで導入可能なFoxit PDF Editor法人版とのハイブリッド導入もご提案可能です。" }
      }
    },

    {
      id: "okta-1password-iam",
      cat: "cyber-sec",
      l2: "iam-dns",
      brand: "Okta",
      delivery: "cloud",
      route: "/pricing/identity-access",
      visual: "studio-ssl-iam",
      billingKind: "license_annual",
      validUntil: "2027-06-30",
      title: {
        zh: "Okta 企业统一单点登录 (SSO) & 1Password 团队共享特权密码保险库",
        "zh-tw": "Okta 企業統一單點登入 (SSO) & 1Password 團隊共享密碼保險庫",
        en: "Okta Workforce Identity SSO & 1Password Enterprise Password Manager",
        ja: "Okta シングルサインオン(SSO) & 1Password 法人パスワード管理"
      },
      oneLiner: {
        zh: "终结 Excel 传密码与员工离职带走社交媒体/公有云后台账号的巨大隐患",
        "zh-tw": "終結 Excel 傳密碼與員工離職帶走公有雲/社媒後台賬號的隱患",
        en: "Eliminate shared-password spreadsheets & instant-revoke all SaaS access on employee exit",
        ja: "Excelでのパスワード共有を廃止し、退職時の全SaaSアカウント遮断をワンクリック化"
      },
      tags: { zh: ["7000+应用预集成", "密码零明文共享"], "zh-tw": ["7000+應用集成", "密碼零明文共享"], en: ["7,000+ SAML Apps", "Zero-Knowledge"], ja: ["7,000種SaaS連携", "安全な共有金庫"] },
      unitLabel: { zh: "用户/年", "zh-tw": "用戶/年", en: "user/yr", ja: "ユーザー/年" },
      defaultQty: 20,
      variants: [
        { id: "1pw-biz", label: { zh: "1Password Business 企业团队密码库 (含暗网泄露监控) ★", "zh-tw": "1Password Business 企業團隊密碼庫 ★", en: "1Password Business Vault & Watchtower ★", ja: "1Password Business 法人パスワード金庫 ★" }, sku: "1PW-BIZ-YR", usd: 95.88, default: true },
        { id: "okta-sso", label: { zh: "Okta Workforce SSO + 自适应 MFA 核心身份底座", "zh-tw": "Okta Workforce SSO + 自適應 MFA", en: "Okta Workforce Single Sign-On + Adaptive MFA", ja: "Okta Workforce SSO + MFAバンドル" }, sku: "OKTA-SSO-MFA", usd: 132.00 }
      ],
      highlights: {
        zh: ["1Password 让财务、市场与运维团队在不暴露明文密码的前提下安全共享银行、社媒及服务器密钥", "Okta 支持一键冻结离职员工名下 50+ 款 SaaS（Slack、Salesforce、AWS、Jira、Notion）登录会话"],
        "zh-tw": ["在不暴露明文密碼前提下安全共享公司公共賬號與 API 密鑰", "離職一鍵凍結名下所有 SaaS 登入會話"],
        en: ["Share corporate social, banking & API credentials without ever revealing raw passwords", "Deprovision 50+ cloud apps in 1 click via SCIM lifecycle automation"],
        ja: ["パスワード文字列を見せずに共通アカウントやAPIキーをチームで安全共有", "SCIM連携により入退社時のアカウント発行・停止を完全自動化"]
      },
      faq: {
        q: { zh: "1Password 主管理员能偷看员工个人密码库里的密码吗？", "zh-tw": "管理員能看到員工私人密碼庫內容嗎？", en: "Is 1Password zero-knowledge encrypted?", ja: "1Passwordはゼロ知識暗号化に対応していますか？" },
        a: { zh: "采用端到端零知识加密（Secret Key + 主密码双重保护），1Password 官方本身无法解密；企业管理员仅可按审计策略托管恢复权限与部门共享保险库。", "zh-tw": "採用端到端零知識加密，管理員可按權限治理共享庫與賬號恢復。", en: "Yes — protected by dual-key zero-knowledge encryption with granular vault access controls and audit logs.", ja: "はい。Secret Keyによるゼロ知識暗号化アーキテクチャを採用し、部門別の共有Vault権限と監査ログを厳格に管理できます。" }
      }
    },

    {
      id: "digicert-knowbe4-sec",
      cat: "cyber-sec",
      l2: "ssl-awareness",
      brand: "DigiCert",
      delivery: "cloud",
      route: "/pricing/digicert",
      visual: "studio-ssl-iam",
      billingKind: "license_annual",
      validUntil: "2027-06-30",
      title: {
        zh: "DigiCert 企业级 OV/EV 通配符 SSL 证书 & KnowBe4 员工防钓鱼演练",
        "zh-tw": "DigiCert 企業級 OV/EV 通配符 SSL 證書 & KnowBe4 員工防釣魚演練",
        en: "DigiCert Enterprise OV/Wildcard SSL & KnowBe4 Phishing Simulation",
        ja: "DigiCert 法人向けOV/ワイルドカードSSL証明書＆KnowBe4 標的型メール訓練"
      },
      oneLiner: {
        zh: "国际金融级根证书机构签发认证企业真实主体，配合全员模拟钓鱼训练满足年度合规",
        "zh-tw": "國際頂級 CA 機構核驗企業真實身份，配合全員模擬釣魚演練滿足合規審計",
        en: "Organization-validated TLS certificates + automated phishing simulations for ISO/SOC2",
        ja: "実在証明付きOV/EVサーバー証明書＋ISO27001/SOC2対応のフィッシング訓練"
      },
      tags: { zh: ["企业实名验证OV", "ISO27001审计必备"], "zh-tw": ["企業實名核驗OV", "合規審計必備"], en: ["OV Validated", "ISO/SOC2 Ready"], ja: ["企業実在証明", "監査対応訓練"] },
      unitLabel: { zh: "张/席/年", "zh-tw": "張/席/年", en: "unit/yr", ja: "件/年" },
      defaultQty: 1,
      variants: [
        { id: "dc-ov-single", label: { zh: "DigiCert Secure Site OV 企业单域名 SSL 证书 (每年) ★", "zh-tw": "DigiCert OV 企業單域名 SSL 證書 ★", en: "DigiCert Standard OV Single-Domain SSL ★", ja: "DigiCert OV 単一ドメインSSL証明書 ★" }, sku: "DC-OV-1Y", usd: 268, default: true },
        { id: "dc-ov-wild", label: { zh: "DigiCert OV Wildcard 通配符证书 (*.company.com 保护无限子域)", "zh-tw": "DigiCert OV Wildcard 通配符證書 (*.域名)", en: "DigiCert OV Wildcard SSL (*.domain.com)", ja: "DigiCert OV ワイルドカードSSL (*.domain)" }, sku: "DC-OV-WILD", usd: 798 },
        { id: "kb4-plat", label: { zh: "KnowBe4 安全意识培训与自动化模拟钓鱼演练 (每用户/年 · 25席起)", "zh-tw": "KnowBe4 防釣魚模擬演練 (每用戶/年)", en: "KnowBe4 Security Awareness Platinum (Per User/yr)", ja: "KnowBe4 セキュリティ教育＆訓練 (1名/年)" }, sku: "KB4-PLAT-YR", usd: 27.50, tiers: [{ min: 25, usd: 27.50 }, { min: 100, usd: 23.80 }] }
      ],
      highlights: {
        zh: ["DigiCert OV 证书在证书详情内写入经邓白氏核验的企业法定英文名称，防止黑客利用免费证书高仿官网", "KnowBe4 内置中/英/日多语种逼真钓鱼邮件模板，点错员工自动弹出 5 分钟微课补习并生成审计达标报表"],
        "zh-tw": ["證書寫入經核驗的企業法定名稱，高公信力防仿冒", "KnowBe4 支援中/英/日模擬釣魚郵件並自動生成合規報表"],
        en: ["Embeds verified legal corporate identity in TLS certs with $1M+ relying-party warranty", "KnowBe4 automates multilingual EN/ZH/JA phishing tests & micro-learning compliance reports"],
        ja: ["企業実在性を証明するDigiCert OV証明書によりフィッシング偽装サイトとの差別化を実現", "日本語・中国語・英語対応のKnowBe4訓練メールで社員のリテラシーを定量可視化"]
      },
      faq: {
        q: { zh: "买 OV 证书需要邓白氏编码验证，博迅能协助加速签发吗？", "zh-tw": "買 OV 證書需要企業身份核驗，博迅能協助加速簽發嗎？", en: "Does Brocent assist with DigiCert OV organization validation & CSR generation?", ja: "OV証明書の企業実在審査やCSR作成もサポートしてもらえますか？" },
        a: { zh: "可以。博迅工程师免费代生成 CSR、指导 DNS/文件验证并跟进 DigiCert 电话核验，通常 1–2 个工作日极速下证。", "zh-tw": "博迅工程師免費協助生成 CSR 與跟進核驗，通常 1–2 個工作日快速下證。", en: "Yes — we handle CSR generation and expedite DigiCert validation, typically issuing in 1–2 business days.", ja: "はい。CSR生成から審査手続きのフォロー、Webサーバー/FWへの証明書適用まで一貫支援可能です。" }
      }
    },

    {
      id: "jamf-splashtop-bittitan",
      cat: "backup-migr",
      l2: "uem-rmm",
      brand: "Jamf",
      delivery: "cloud",
      route: "/pricing/jamf",
      visual: "studio-mdm-rmm",
      billingKind: "license_annual",
      validUntil: "2027-02-28",
      title: {
        zh: "Jamf Pro 苹果 Mac/iPad 企业管控、Splashtop 远控 & BitTitan 邮箱迁移",
        "zh-tw": "Jamf Pro 蘋果 Mac/iPad 企業管控、Splashtop 遠控 & BitTitan 郵箱遷移",
        en: "Jamf Pro Apple MDM, Splashtop Enterprise & BitTitan MigrationWiz",
        ja: "Jamf Pro Apple端末管理・Splashtop遠隔保守・BitTitanメール移行"
      },
      oneLiner: {
        zh: "IT 运维效率三大神器：苹果设备零接触策略下发、高清低延迟远程桌面与邮箱平滑搬家",
        "zh-tw": "IT 運維三大神器：蘋果設備零接觸管控、高清遠程桌面與跨平台郵箱搬遷",
        en: "Gold-standard Apple MDM, SOS remote desktop support & MigrationWiz mailbox cutover",
        ja: "Mac/iPad統合管理の業界標準Jamf・高速リモート支援・メール移行ライセンス"
      },
      tags: { zh: ["Apple管理黄金标准", "现货开通"], "zh-tw": ["Apple管理黃金標準", "現貨開通"], en: ["Apple Zero-Day", "MigrationWiz"], ja: ["Mac管理定番", "即時発行"] },
      unitLabel: { zh: "台/席/年", "zh-tw": "台/席/年", en: "unit/yr", ja: "台/席/年" },
      defaultQty: 15,
      variants: [
        { id: "jamf-now", label: { zh: "Jamf Now / Business 轻量苹果设备管控 (每台 Mac/iPad 每年)", "zh-tw": "Jamf Now 輕量蘋果設備管控 (每台/年)", en: "Jamf Now Apple MDM (Per Device/yr)", ja: "Jamf Now Apple MDM (1台/年)" }, sku: "JAMF-NOW-YR", usd: 48.00 },
        { id: "jamf-pro", label: { zh: "Jamf Pro 苹果企业级全功能 MDM (macOS 新版本零日兼容) ★", "zh-tw": "Jamf Pro 蘋果企業級全功能 MDM ★", en: "Jamf Pro Enterprise Apple MDM ★", ja: "Jamf Pro 法人フル機能MDM ★" }, sku: "JAMF-PRO-MAC", usd: 99.00, default: true },
        { id: "bittitan-mbx", label: { zh: "BitTitan MigrationWiz 邮箱迁移许可 (HK$113/席)", "zh-tw": "BitTitan MigrationWiz 郵箱遷移許可", en: "BitTitan MigrationWiz Mailbox License (One-Time/1Y)", ja: "BitTitan MigrationWiz メールボックス移行" }, sku: "BCS-BT-80", usd: 14.50 },
        { id: "splashtop-sos", label: { zh: "Splashtop SOS 无人值守与按需远程桌面支持 (每并发技术员/年)", "zh-tw": "Splashtop SOS 企業遠程支援 (每技術員/年)", en: "Splashtop SOS Remote Support (Per Technician/yr)", ja: "Splashtop SOS 遠隔サポート (技術者/年)" }, sku: "SPL-SOS-TECH", usd: 239.00 }
      ],
      highlights: {
        zh: ["Jamf Pro 在每年新款 macOS / iOS 发布首日即原生零日适配，支持自助应用商店（Self Service）免管理员权限装软件", "BitTitan MigrationWiz支持从腾讯企业邮、阿里邮、Google Workspace 或自建 Exchange 平滑迁入 M365"],
        "zh-tw": ["Jamf Pro 支援 macOS 新系統首日零日兼容與員工自助軟件中心", "BitTitan 支援從各類舊企業郵箱平滑無損遷入 Microsoft 365"],
        en: ["Jamf Pro delivers same-day macOS/iOS support, FileVault key escrow & Self-Service app catalog", "BitTitan MigrationWiz migrates mailboxes from Google, Exchange or IMAP into M365 cleanly"],
        ja: ["新macOSリリース初日から即日対応するJamf ProでFileVault暗号化鍵やアプリ配布を自動化", "BitTitanによりGoogleや旧メールサーバーからM365への無停止データ移行を実現"]
      },
      faq: {
        q: { zh: "公司既有 Windows 又有 20 台 Mac，需要同时买 Intune 和 Jamf 吗？", "zh-tw": "既有 Windows 又有 Mac，需要同時買 Intune 和 Jamf 嗎？", en: "Does Jamf Pro integrate with Microsoft Entra ID Conditional Access?", ja: "Jamf ProはMicrosoft Entra IDの条件付きアクセスと連携できますか？" },
        a: { zh: "Jamf Pro 原生支持与 Microsoft Entra ID 合规状态打通——Windows 用 Intune 管，研发高管的 Mac 用体验更好的 Jamf 管，统一向 Entra 汇报设备合规状态。", "zh-tw": "Jamf Pro 原生打通 Microsoft Entra ID 設備合規狀態，實現 Win + Mac 最佳混合管理。", en: "Yes — Jamf Pro feeds Mac compliance state directly into Microsoft Entra Conditional Access.", ja: "はい、Jamf Proのコンプライアンス状態をEntra ID条件付きアクセスへ直接連携し、Win/Mac混在環境を最適管理できます。" }
      }
    },

    {
      id: "windows-server-sql-rhel",
      cat: "os-db-infra",
      l2: "win-linux",
      brand: "Microsoft",
      delivery: "cloud",
      route: "/pricing/windows-server-esu",
      visual: "studio-winserver",
      ribbon: { zh: "2016停服应对", "zh-tw": "2016停服應對", en: "WS2025 & ESU", ja: "WS2025 & ESU" },
      ribbonType: "sale",
      billingKind: "license_annual",
      validUntil: "2027-02-28",
      title: {
        zh: "Windows Server 2025 正版授权、2016 延保 (ESU) & SQL Server / RHEL",
        "zh-tw": "Windows Server 2025 正版授權、2016 延保 (ESU) & SQL Server / RHEL",
        en: "Windows Server 2025, Server 2016 ESU, SQL Server & Red Hat Linux",
        ja: "Windows Server 2025・2016延長保守(ESU)・SQL Server・RHEL"
      },
      oneLiner: {
        zh: "应对 Windows Server 2016 停服大限：支持合规 CSP 年订阅、买断许可与老系统安全延保",
        "zh-tw": "應對 Windows Server 2016 停服大限：支援 CSP 訂閱、買斷許可與 ESU 延保",
        en: "Prepare for Windows Server 2016 EOS (Jan 2027) with WS2025 upgrades or official ESU patches",
        ja: "Windows Server 2016 EOS対策：WS2025アップグレードおよび公式ESU延長パッチ提供"
      },
      tags: { zh: ["微软官方授权", "合规审计无忧"], "zh-tw": ["微軟官方授權", "合規審計無憂"], en: ["CSP Core Packs", "EOS Ready"], ja: ["正規コアライセンス", "監査適合"] },
      unitLabel: { zh: "套(8核)/年", "zh-tw": "套(8核)/年", en: "pack/yr", ja: "パック/年" },
      defaultQty: 2,
      variants: [
        { id: "ws-std-8c", label: { zh: "Windows Server 2025 Standard 标准版 (8核包 · CSP年订阅 · 16核起配) ★", "zh-tw": "Windows Server 2025 Standard (8核包 · 年訂閱) ★", en: "Windows Server 2025 Standard (8-Core CSP Annual) ★", ja: "Windows Server 2025 Standard (8コア年額) ★" }, sku: "BCS-WS25-8C", usd: 198, default: true },
        { id: "ws-cal", label: { zh: "Windows Server User CAL 用户访问客户端许可 (每用户/年)", "zh-tw": "Windows Server User CAL 存取許可", en: "Windows Server User CAL (CSP Annual)", ja: "Windows Server User CAL (年額)" }, sku: "BCS-WS-UCAL", usd: 22 },
        { id: "sql-std-2c", label: { zh: "Microsoft SQL Server Standard 数据库标准版 (2核授权包 · 年订阅)", "zh-tw": "SQL Server Standard 數據庫 (2核包 · 年訂閱)", en: "SQL Server Standard (2-Core Pack CSP Annual)", ja: "SQL Server Standard (2コア年額)" }, sku: "BCS-SQL-2C", usd: 1480 },
        { id: "rhel-srv", label: { zh: "Red Hat Enterprise Linux Server (物理或双虚拟节点标准支持 · 每年)", "zh-tw": "Red Hat Enterprise Linux Server (每年)", en: "Red Hat Enterprise Linux Server Standard (1Y)", ja: "Red Hat Enterprise Linux Server (1年保守込)" }, sku: "RHEL-STD-1Y", usd: 849 }
      ],
      addon: {
        sku: "BCS-WS-MIGR", usd: 1200, recurring: false,
        label: { zh: "加购：老旧 Windows Server 2012/2016 AD域控与文件服务器平滑升级迁移工程（US$1,200）", "zh-tw": "加購：舊版 Windows Server AD域控與檔案伺服器平滑升級工程（US$1,200）", en: "Add-On: Legacy Windows Server 2016 AD/File In-Place or Side-by-Side Migration (US$1,200)", ja: "追加：旧Windows Server AD/ファイルサーバー無停止移行構築 (US$1,200)" }
      },
      highlights: {
        zh: ["Windows Server 2016 将于 2027-01-12 终止扩展支持，通过 CSP 按年订阅 WS 2025 成本仅为一次性买断的约 1/4，大幅减轻当年 CapEx 预算压力", "注意微软官方核数规则：每台物理服务器最低需满足 16 核基线（即拍 2 件 8 核包）"],
        "zh-tw": ["Windows Server 2016 即將停服，CSP 年訂閱模式大幅降低一次性買斷預算壓力", "遵循微軟 16 核最低授權基線（每台伺服器拍 2 件 8 核包起）"],
        en: ["Lowers upfront CapEx vs perpetual licensing ahead of Windows Server 2016 End-of-Support", "Follows Microsoft's 16-core minimum per server rule (order 2× 8-core packs per host)"],
        ja: ["Windows Server 2016サポート終了に向け、初期投資を抑えた年間サブスクリプション形式で最新WS2025へ移行可能", "Microsoft規定により1筐体あたり最小16コア（8コアパック×2個）からの構成となります"]
      },
      faq: {
        q: { zh: "老 ERP 绑定死在 Windows Server 2016 上暂时升不了级怎么办？", "zh-tw": "舊 ERP 綁定在 Windows Server 2016 上暫時無法升級怎麼辦？", en: "What if our legacy ERP cannot upgrade off Windows Server 2016 yet?", ja: "既存ERPの都合でWindows Server 2016からすぐ移行できない場合はどうすればよいですか？" },
        a: { zh: "博迅可为您订购微软官方 Extended Security Updates (ESU) 延保补丁许可，或迁移至 Azure 虚拟机免费获赠 ESU 安全更新。", "zh-tw": "博迅可為您訂購微軟官方 ESU 延長安全修補許可，或遷移至 Azure 獲贈免費 ESU。", en: "Brocent can provision official Microsoft ESU Year-1 security patch coverage or lift-and-shift to Azure where ESU is included.", ja: "Microsoft公式のESU（拡張セキュリティ更新プログラム）手配、またはESU無料のAzure環境へのリフト＆シフトをご支援します。" }
      }
    }
  ];

  MALL.products.push(...newScaleProducts);

  
  const origGetSvg = MALL.getStudioSvg;
  MALL.getStudioSvg = function (type) {
    switch (type) {
      case "studio-macbook":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="166" rx="96" ry="9" fill="#0f172a" fill-opacity="0.11"/>
            <rect x="54" y="25" width="172" height="111" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="1.8"/>
            <rect x="60" y="31" width="160" height="98" rx="4" fill="url(#mb_scr)"/>
            <rect x="131" y="31" width="18" height="5" rx="2" fill="#09090b"/>
            <rect x="76" y="52" width="68" height="7" rx="2" fill="#ffffff" fill-opacity="0.92"/>
            <rect x="76" y="64" width="96" height="5" rx="2" fill="#a1a1aa"/>
            <rect x="76" y="80" width="128" height="32" rx="6" fill="#ffffff" fill-opacity="0.12" stroke="#ffffff" stroke-opacity="0.22"/>
            <text x="140" y="100" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="700" font-size="9">Apple M4 Pro · ABM Managed</text>
            <path d="M32 136H248C248 144 243 148 235 148H45C37 148 32 144 32 136Z" fill="#52525b"/>
            <rect x="122" y="136" width="36" height="4" rx="2" fill="#27272a"/>
            <defs><linearGradient id="mb_scr" x1="60" y1="31" x2="220" y2="129" gradientUnits="userSpaceOnUse"><stop stop-color="#18181b"/><stop offset="0.5" stop-color="#1e1b4b"/><stop offset="1" stop-color="#0f766e"/></linearGradient></defs>
          </svg>`;
      case "studio-desktop-mini":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="164" rx="82" ry="9" fill="#0f172a" fill-opacity="0.10"/>
            <!-- Vertical 1L Tiny Desktop Box + Stand -->
            <rect x="96" y="30" width="56" height="122" rx="5" fill="#1e293b" stroke="#475569" stroke-width="1.8"/>
            <rect x="104" y="40" width="40" height="72" rx="2" fill="#0f172a"/>
            <circle cx="124" cy="54" r="5" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
            <rect x="112" y="122" width="10" height="16" rx="1.5" fill="#38bdf8"/>
            <rect x="128" y="122" width="6" height="16" rx="1" fill="#475569"/>
            <path d="M84 152H164L170 158H78L84 152Z" fill="#64748b"/>
            <rect x="164" y="54" width="76" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
            <text x="202" y="76" text-anchor="middle" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9.5">1L Tiny PC</text>
            <text x="202" y="91" text-anchor="middle" fill="#0f766e" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">VESA 背挂隐身</text>
            <text x="202" y="103" text-anchor="middle" fill="#64748b" font-family="Inter,sans-serif" font-size="7.5">3Y NBD Onsite</text>
          </svg>`;
      case "studio-meeting-bar":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="164" rx="104" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <!-- 4K All-in-One Video Soundbar -->
            <rect x="28" y="54" width="224" height="38" rx="19" fill="#1e293b" stroke="#475569" stroke-width="1.8"/>
            <rect x="36" y="61" width="64" height="24" rx="12" fill="#334155"/>
            <rect x="180" y="61" width="64" height="24" rx="12" fill="#334155"/>
            <!-- Dual 4K AI Camera Lenses -->
            <circle cx="128" cy="73" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
            <circle cx="128" cy="73" r="4" fill="#38bdf8"/>
            <circle cx="154" cy="73" r="8" fill="#0f172a" stroke="#94a3b8" stroke-width="1.4"/>
            <!-- Tabletop Touch Console -->
            <path d="M98 112H182L192 152H88L98 112Z" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.8"/>
            <rect x="104" y="122" width="72" height="18" rx="4" fill="#2563eb"/>
            <text x="140" y="134" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="700" font-size="8">一键加入 Teams / Zoom</text>
          </svg>`;
      case "studio-dock-cables":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="164" rx="96" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <!-- Cat6A Cable Box back-right -->
            <rect x="142" y="34" width="96" height="96" rx="8" fill="#0284c7"/>
            <circle cx="190" cy="76" r="22" fill="#0f172a" stroke="#bae6fd" stroke-width="3"/>
            <text x="190" y="116" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">Cat6A 305m LSZH</text>
            <!-- Thunderbolt 4 Dock front-left -->
            <rect x="34" y="96" width="128" height="36" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
            <rect x="44" y="108" width="14" height="8" rx="2" fill="#38bdf8"/>
            <rect x="64" y="107" width="12" height="10" rx="1.5" fill="#475569"/>
            <rect x="82" y="107" width="12" height="10" rx="1.5" fill="#475569"/>
            <rect x="100" y="107" width="16" height="10" rx="1.5" fill="#475569"/>
            <text x="140" y="116" text-anchor="end" fill="#e2e8f0" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">TB4 100W</text>
            <!-- SFP+ 10G Optic Module -->
            <rect x="54" y="138" width="76" height="18" rx="2" fill="#cbd5e1" stroke="#64748b"/>
            <rect x="116" y="140" width="14" height="14" fill="#2563eb"/>
            <text x="84" y="150" text-anchor="middle" fill="#0f172a" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7">10G SFP+</text>
          </svg>`;
      case "studio-server-1u":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="154" rx="114" ry="10" fill="#0f172a" fill-opacity="0.12"/>
            <path d="M42 58H238L256 90H24L42 58Z" fill="#cbd5e1" stroke="#94a3b8"/>
            <rect x="20" y="90" width="240" height="44" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
            <rect x="12" y="92" width="8" height="40" rx="1" fill="#64748b"/>
            <rect x="260" y="92" width="8" height="40" rx="1" fill="#64748b"/>
            <!-- 8x 2.5" Hot-Swap NVMe Bays -->
            ${[0,1,2,3,4,5,6,7].map(i => `
              <rect x="${28 + i*23}" y="97" width="19" height="30" rx="1.5" fill="#1e293b" stroke="#334155"/>
              <circle cx="${32 + i*23}" cy="102" r="1.4" fill="#22c55e"/>
              <rect x="${32 + i*23}" y="118" width="11" height="5" rx="1" fill="#0284c7"/>
            `).join("")}
            <rect x="216" y="97" width="36" height="30" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
            <text x="234" y="115" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">iDRAC9</text>
          </svg>`;
      case "studio-parts-kit":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="94" ry="8" fill="#0f172a" fill-opacity="0.09"/>
            <!-- Enterprise 2.5" NVMe SSD -->
            <rect x="128" y="34" width="110" height="76" rx="6" fill="#0f172a" stroke="#334155" stroke-width="1.8"/>
            <text x="183" y="65" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="10">Enterprise NVMe</text>
            <text x="183" y="80" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">3.84TB · PLP断电保护</text>
            <!-- Green/Dark DDR5 ECC RDIMM Stick -->
            <rect x="34" y="108" width="212" height="38" rx="3" fill="#065f46" stroke="#10b981" stroke-width="1.4"/>
            ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${46 + i*23}" y="114" width="15" height="20" rx="1.5" fill="#0f172a"/>`).join("")}
            <rect x="44" y="142" width="192" height="4" fill="#fbbf24"/>
          </svg>`;
      case "studio-ups-rack":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="158" rx="110" ry="9" fill="#0f172a" fill-opacity="0.12"/>
            <path d="M40 54H240L256 82H24L40 54Z" fill="#334155"/>
            <rect x="22" y="82" width="236" height="58" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
            <rect x="34" y="92" width="68" height="38" rx="2" fill="#1e293b"/>
            <!-- Illuminated Blue LCD Screen -->
            <rect x="114" y="94" width="52" height="28" rx="3" fill="#0284c7" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="140" y="108" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono,monospace" font-weight="700" font-size="8">230V 100%</text>
            <text x="140" y="118" text-anchor="middle" fill="#bae6fd" font-family="JetBrains Mono,monospace" font-size="6.5">ONLINE · 48m</text>
            <rect x="180" y="96" width="64" height="34" rx="2" fill="#1e293b"/>
            <text x="212" y="116" text-anchor="middle" fill="#22c55e" font-family="Inter,sans-serif" font-weight="800" font-size="10">APC UPS</text>
          </svg>`;
      case "studio-switch-24p":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px] drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="152" rx="114" ry="9" fill="#0f172a" fill-opacity="0.11"/>
            <path d="M42 64H238L256 94H24L42 64Z" fill="#cbd5e1"/>
            <rect x="20" y="94" width="240" height="40" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
            <rect x="28" y="102" width="32" height="24" rx="2" fill="#0284c7"/>
            <text x="44" y="117" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="8">CISCO</text>
            ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i => `
              <rect x="${66 + i*12}" y="102" width="9" height="10" rx="1" fill="#0f172a" stroke="#475569" stroke-width="0.7"/>
              <rect x="${66 + i*12}" y="115" width="9" height="10" rx="1" fill="#0f172a" stroke="#475569" stroke-width="0.7"/>
              <circle cx="${68 + i*12}" cy="101" r="1" fill="#22c55e"/>
            `).join("")}
            <rect x="214" y="102" width="38" height="23" rx="2" fill="#0f172a" stroke="#38bdf8"/>
            <text x="233" y="116" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7">4×10G</text>
          </svg>`;
      case "studio-adobe-cad":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="96" y="32" width="142" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="110" y="53" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">Adobe VIP 企业控制台</text>
            <rect x="110" y="64" width="114" height="22" rx="4" fill="#fef2f2" stroke="#fecaca"/>
            <text x="118" y="78" fill="#b91c1c" font-family="Inter,sans-serif" font-weight="700" font-size="8">Acrobat Pro · PDF编辑签章</text>
            <rect x="110" y="93" width="114" height="22" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="118" y="107" fill="#1d4ed8" font-family="Inter,sans-serif" font-weight="700" font-size="8">Creative Cloud 团队全家桶</text>
            <rect x="42" y="48" width="82" height="106" rx="10" fill="#dc2626"/>
            <path d="M74 72H64V112L74 72ZM92 72H102V112L92 72ZM83 88L91 112H84L81 103H75L83 88Z" fill="#ffffff"/>
            <text x="83" y="134" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="11">Adobe VIP</text>
          </svg>`;
      case "studio-ssl-iam":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="94" y="32" width="144" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="108" y="53" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">SSO · 密码金库 · OV SSL</text>
            <rect x="108" y="64" width="116" height="22" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/>
            <text x="116" y="78" fill="#166534" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.8">🔒 https:// *.corp.com ✓</text>
            <rect x="108" y="93" width="116" height="22" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="116" y="107" fill="#1e40af" font-family="Inter,sans-serif" font-weight="700" font-size="8">Okta SSO · 1Password</text>
            <rect x="42" y="48" width="82" height="106" rx="10" fill="#0f172a" stroke="#0284c7" stroke-width="1.5"/>
            <rect x="67" y="84" width="32" height="26" rx="4" fill="#0284c7"/>
            <path d="M74 84V76C74 71 78 67 83 67C88 67 92 71 92 76V84" stroke="#ffffff" stroke-width="2.5"/>
            <text x="83" y="132" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="9.5">Zero-Trust</text>
            <text x="83" y="143" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="7">IAM &amp; TLS</text>
          </svg>`;
      case "studio-mdm-rmm":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="94" y="32" width="144" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="108" y="53" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">Apple MDM · 远控 · 迁移</text>
            <rect x="108" y="64" width="116" height="22" rx="4" fill="#eef2ff"/>
            <text x="116" y="78" fill="#3730a3" font-family="Inter,sans-serif" font-weight="700" font-size="8">Jamf Pro macOS 零日管控</text>
            <rect x="108" y="93" width="116" height="22" rx="4" fill="#f0fdfa"/>
            <text x="116" y="107" fill="#0f766e" font-family="Inter,sans-serif" font-weight="700" font-size="8">Splashtop · MigrationWiz</text>
            <rect x="42" y="48" width="82" height="106" rx="10" fill="#4338ca"/>
            <rect x="64" y="70" width="38" height="28" rx="4" stroke="#ffffff" stroke-width="2"/>
            <circle cx="83" cy="84" r="5" fill="#a5b4fc"/>
            <text x="83" y="128" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="11">Jamf Pro</text>
            <text x="83" y="141" text-anchor="middle" fill="#c7d2fe" font-family="Inter,sans-serif" font-size="7.5">UEM · RMM</text>
          </svg>`;
      case "studio-winserver":
        return `
          <svg viewBox="0 0 280 190" class="w-full h-full max-h-[155px]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="140" cy="165" rx="86" ry="8" fill="#0f172a" fill-opacity="0.08"/>
            <rect x="94" y="32" width="144" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="108" y="53" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="9">Server 2025 · ESU · SQL</text>
            <rect x="108" y="64" width="116" height="22" rx="4" fill="#fef2f2" stroke="#fecaca"/>
            <text x="115" y="78" fill="#b91c1c" font-family="JetBrains Mono,monospace" font-weight="700" font-size="7.5">WS2016 2027-01 停服应对</text>
            <rect x="108" y="93" width="116" height="22" rx="4" fill="#eff6ff" stroke="#bfdbfe"/>
            <text x="115" y="107" fill="#1d4ed8" font-family="Inter,sans-serif" font-weight="700" font-size="8">SQL Server · Red Hat RHEL</text>
            <rect x="42" y="48" width="82" height="106" rx="10" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/>
            <rect x="65" y="70" width="16" height="16" fill="#38bdf8"/><rect x="85" y="70" width="16" height="16" fill="#38bdf8"/>
            <rect x="65" y="90" width="16" height="16" fill="#38bdf8"/><rect x="85" y="90" width="16" height="16" fill="#38bdf8"/>
            <text x="83" y="128" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="9.5">Win Server</text>
            <text x="83" y="140" text-anchor="middle" fill="#93c5fd" font-family="JetBrains Mono,monospace" font-size="7.5">2025 · SQL · ESU</text>
          </svg>`;
      default:
        return origGetSvg(type);
    }
  };
})();
