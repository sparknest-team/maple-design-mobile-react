组件库使用中文作为默认语言，支持通过全局 `Locale` 单例或局部 `LocaleProvider` 进行多语言切换与自定义文案覆盖。

### 目前支持的语言

| 语言名称 | 语言编码 | 语言包 |
| --- | --- | --- |
| 简体中文 | `zh-CN` | `zhCN` |
| 英语 | `en-US` | `enUS` |
| 繁体中文（台） | `zh-TW` | `zhTW` |
| 繁体中文（港） | `zh-HK` | `zhHK` |
| 波斯语 | `fa-IR` | `faIR` |
| 日语 | `ja-JP` | `jaJP` |

## 基础示例

### 局部语言对照

两个子树分别显示中文与英文，不修改页面其他区域的语言。

<demo src="../../locale-provider/example/demos/ProviderBasic.zh-CN.tsx"></demo>
