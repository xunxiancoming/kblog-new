# UpdateProjectDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | 项目标题 | [optional] [default to undefined]
**description** | **string** | 项目描述 | [optional] [default to undefined]
**imageUrl** | **string** | 项目图片 | [optional] [default to undefined]
**projectUrl** | **string** | 项目链接 | [optional] [default to undefined]
**githubUrl** | **string** | GitHub链接 | [optional] [default to undefined]
**techStack** | **string** | 技术栈 | [optional] [default to undefined]
**featured** | **boolean** | 是否推荐 | [optional] [default to undefined]

## Example

```typescript
import { UpdateProjectDto } from './api';

const instance: UpdateProjectDto = {
    title,
    description,
    imageUrl,
    projectUrl,
    githubUrl,
    techStack,
    featured,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
