# CommentWithArticleVo


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | 评论ID | [default to undefined]
**content** | **string** | 评论内容 | [default to undefined]
**author** | **string** | 评论作者 | [default to undefined]
**email** | **string** | 评论者邮箱 | [default to undefined]
**website** | **string** | 评论者网站 | [optional] [default to undefined]
**ip** | **string** | IP地址 | [optional] [default to undefined]
**userAgent** | **string** | 用户代理 | [optional] [default to undefined]
**status** | **string** | 评论状态 | [default to undefined]
**createdAt** | **string** | 创建时间 | [default to undefined]
**updatedAt** | **string** | 更新时间 | [default to undefined]
**articleId** | **number** | 文章ID | [default to undefined]
**article** | [**ArticleInfoVo**](ArticleInfoVo.md) | 文章信息 | [default to undefined]

## Example

```typescript
import { CommentWithArticleVo } from './api';

const instance: CommentWithArticleVo = {
    id,
    content,
    author,
    email,
    website,
    ip,
    userAgent,
    status,
    createdAt,
    updatedAt,
    articleId,
    article,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
