# ArticleStatsVo


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**published** | **number** | 已发布文章数 | [default to undefined]
**draft** | **number** | 草稿文章数 | [default to undefined]
**total** | **number** | 文章总数 | [default to undefined]
**topViewed** | [**Array&lt;ArticleStatsItemVo&gt;**](ArticleStatsItemVo.md) | 热门文章列表 | [default to undefined]

## Example

```typescript
import { ArticleStatsVo } from './api';

const instance: ArticleStatsVo = {
    published,
    draft,
    total,
    topViewed,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
