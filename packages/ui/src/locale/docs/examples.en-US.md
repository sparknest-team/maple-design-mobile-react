The component library uses Chinese as the default language and supports multi-language switching and custom message overrides through the global `Locale` singleton or a scoped `LocaleProvider`.

### Supported languages

| Language Name | Language Code | Language Pack |
| --- | --- | --- |
| Chinese (Simplified) | `zh-CN` | `zhCN` |
| English | `en-US` | `enUS` |
| Traditional Chinese (TW) | `zh-TW` | `zhTW` |
| Traditional Chinese (HK) | `zh-HK` | `zhHK` |
| Farsi | `fa-IR` | `faIR` |
| Japanese | `ja-JP` | `jaJP` |

## Basic examples

### Local language comparison

Two subtrees display Chinese and English independently without changing the rest of the page.

<demo src="../../locale-provider/example/demos/ProviderBasic.en-US.tsx"></demo>
