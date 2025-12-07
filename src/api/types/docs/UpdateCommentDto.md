# UpdateCommentDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**content** | **string** | 评论内容 | [optional] [default to undefined]
**status** | **string** | 状态 (PENDING: 待审核, APPROVED: 已通过, REJECTED: 已拒绝) | [optional] [default to undefined]

## Example

```typescript
import { UpdateCommentDto } from './api';

const instance: UpdateCommentDto = {
    content,
    status,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
