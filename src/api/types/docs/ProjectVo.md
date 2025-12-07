# ProjectVo


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** | 项目ID | [default to undefined]
**title** | **string** | 项目标题 | [default to undefined]
**description** | **string** | 项目描述 | [default to undefined]
**imageUrl** | **string** | 项目图片URL | [optional] [default to undefined]
**projectUrl** | **string** | 项目URL | [optional] [default to undefined]
**githubUrl** | **string** | GitHub URL | [optional] [default to undefined]
**techStack** | **string** | 技术栈（JSON格式） | [optional] [default to undefined]
**featured** | **boolean** | 是否推荐 | [default to undefined]
**createdAt** | **string** | 创建时间 | [default to undefined]
**updatedAt** | **string** | 更新时间 | [default to undefined]

## Example

```typescript
import { ProjectVo } from './api';

const instance: ProjectVo = {
    id,
    title,
    description,
    imageUrl,
    projectUrl,
    githubUrl,
    techStack,
    featured,
    createdAt,
    updatedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
