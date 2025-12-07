# CreateCommentDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**content** | **string** | 评论内容 | [default to undefined]
**articleId** | **number** | 文章ID | [default to undefined]
**author** | **string** | 评论者姓名 | [default to undefined]
**email** | **string** | 评论者邮箱 | [default to undefined]
**website** | **string** | 个人网站 | [optional] [default to undefined]

## Example

```typescript
import { CreateCommentDto } from './api';

const instance: CreateCommentDto = {
    content,
    articleId,
    author,
    email,
    website,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
