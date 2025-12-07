# ArticleTagVo


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | 关联ID | [default to undefined]
**articleId** | **number** | 文章ID | [default to undefined]
**tagId** | **number** | 标签ID | [default to undefined]
**createdAt** | **string** | 创建时间 | [default to undefined]
**tag** | [**TagVo**](TagVo.md) | 标签信息 | [default to undefined]

## Example

```typescript
import { ArticleTagVo } from './api';

const instance: ArticleTagVo = {
    id,
    articleId,
    tagId,
    createdAt,
    tag,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
