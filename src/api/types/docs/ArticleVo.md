# ArticleVo


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**summary** | **string** | 文章摘要 | [default to undefined]
**content** | **string** | 文章内容 | [default to undefined]
**title** | **string** | 文章标题 | [default to undefined]
**slug** | **string** | 文章slug | [default to undefined]
**coverImage** | **string** | 封面图片 | [optional] [default to undefined]
**viewCount** | **number** | 阅读数 | [default to undefined]
**status** | **string** | 文章状态 | [default to undefined]
**isPublished** | **boolean** | 是否已发布 | [default to undefined]
**publishedAt** | **string** | 发布时间 | [optional] [default to undefined]
**createdAt** | **string** | 创建时间 | [default to undefined]
**updatedAt** | **string** | 更新时间 | [default to undefined]
**id** | **number** | 文章ID | [default to undefined]

## Example

```typescript
import { ArticleVo } from './api';

const instance: ArticleVo = {
    summary,
    content,
    title,
    slug,
    coverImage,
    viewCount,
    status,
    isPublished,
    publishedAt,
    createdAt,
    updatedAt,
    id,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
