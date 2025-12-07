# UpdateArticleDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | 文章标题 | [optional] [default to undefined]
**content** | **string** | 文章内容 | [optional] [default to undefined]
**summary** | **string** | 文章摘要 | [optional] [default to undefined]
**coverImage** | **string** | 文章封面图 | [optional] [default to undefined]
**status** | **string** | 状态 (DRAFT: 草稿, PUBLISHED: 已发布) | [optional] [default to undefined]
**tagIds** | **Array&lt;string&gt;** | 标签ID数组 | [optional] [default to undefined]

## Example

```typescript
import { UpdateArticleDto } from './api';

const instance: UpdateArticleDto = {
    title,
    content,
    summary,
    coverImage,
    status,
    tagIds,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
