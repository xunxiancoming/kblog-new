# DefaultApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**articlesControllerCreate**](#articlescontrollercreate) | **POST** /articles | 创建文章|
|[**articlesControllerFindAll**](#articlescontrollerfindall) | **GET** /articles | 获取文章列表|
|[**articlesControllerFindById**](#articlescontrollerfindbyid) | **GET** /articles/{id} | 根据ID获取文章|
|[**articlesControllerFindBySlug**](#articlescontrollerfindbyslug) | **GET** /articles/slug/{slug} | 根据slug获取文章|
|[**articlesControllerFindPublished**](#articlescontrollerfindpublished) | **GET** /articles/published | 获取已发布的文章列表|
|[**articlesControllerRemove**](#articlescontrollerremove) | **DELETE** /articles/{id} | 删除文章|
|[**articlesControllerUpdate**](#articlescontrollerupdate) | **PATCH** /articles/{id} | 更新文章|
|[**authControllerLogin**](#authcontrollerlogin) | **POST** /auth/login | 用户登录|
|[**authControllerLogout**](#authcontrollerlogout) | **POST** /auth/logout | 用户退出|
|[**authControllerRegister**](#authcontrollerregister) | **POST** /auth/register | 用户注册|
|[**commentsControllerApprove**](#commentscontrollerapprove) | **PATCH** /comments/{id}/approve | 审核通过评论|
|[**commentsControllerCreate**](#commentscontrollercreate) | **POST** /comments | 创建评论|
|[**commentsControllerFindAll**](#commentscontrollerfindall) | **GET** /comments | 获取评论列表|
|[**commentsControllerFindById**](#commentscontrollerfindbyid) | **GET** /comments/{id} | 根据ID获取评论|
|[**commentsControllerGetApprovedComments**](#commentscontrollergetapprovedcomments) | **GET** /comments/approved | 获取已通过评论|
|[**commentsControllerGetCommentStats**](#commentscontrollergetcommentstats) | **GET** /comments/stats | 获取评论统计|
|[**commentsControllerGetPendingComments**](#commentscontrollergetpendingcomments) | **GET** /comments/pending | 获取待审核评论|
|[**commentsControllerReject**](#commentscontrollerreject) | **PATCH** /comments/{id}/reject | 拒绝评论|
|[**commentsControllerRemove**](#commentscontrollerremove) | **DELETE** /comments/{id} | 删除评论|
|[**commentsControllerUpdate**](#commentscontrollerupdate) | **PATCH** /comments/{id} | 更新评论|
|[**profileControllerCreate**](#profilecontrollercreate) | **POST** /profile | 创建个人信息|
|[**profileControllerFindAll**](#profilecontrollerfindall) | **GET** /profile/all | 获取所有个人信息记录|
|[**profileControllerFindOne**](#profilecontrollerfindone) | **GET** /profile | 获取个人信息|
|[**profileControllerRemove**](#profilecontrollerremove) | **DELETE** /profile/{id} | 删除个人信息|
|[**profileControllerUpdate**](#profilecontrollerupdate) | **PATCH** /profile/{id} | 根据ID更新个人信息|
|[**profileControllerUpdateFirst**](#profilecontrollerupdatefirst) | **PATCH** /profile | 更新个人信息（更新第一个记录）|
|[**projectsControllerCreate**](#projectscontrollercreate) | **POST** /projects | 创建项目|
|[**projectsControllerFindAll**](#projectscontrollerfindall) | **GET** /projects | 获取项目列表|
|[**projectsControllerFindById**](#projectscontrollerfindbyid) | **GET** /projects/{id} | 根据ID获取项目|
|[**projectsControllerGetFeaturedProjects**](#projectscontrollergetfeaturedprojects) | **GET** /projects/featured | 获取推荐项目|
|[**projectsControllerGetProjectStats**](#projectscontrollergetprojectstats) | **GET** /projects/stats | 获取项目统计|
|[**projectsControllerRemove**](#projectscontrollerremove) | **DELETE** /projects/{id} | 删除项目|
|[**projectsControllerUpdate**](#projectscontrollerupdate) | **PATCH** /projects/{id} | 更新项目|
|[**statsControllerGetArticleStats**](#statscontrollergetarticlestats) | **GET** /stats/articles | 获取文章统计|
|[**statsControllerGetMonthlyStats**](#statscontrollergetmonthlystats) | **GET** /stats/monthly | 获取月度统计|
|[**statsControllerGetOverview**](#statscontrollergetoverview) | **GET** /stats/overview | 获取总览统计|
|[**statsControllerGetRecentActivity**](#statscontrollergetrecentactivity) | **GET** /stats/recent-activity | 获取最近活动|
|[**statsControllerGetTagStats**](#statscontrollergettagstats) | **GET** /stats/tags | 获取标签统计|
|[**tagsControllerCreate**](#tagscontrollercreate) | **POST** /tags | 创建标签|
|[**tagsControllerFindAll**](#tagscontrollerfindall) | **GET** /tags | 获取标签列表|
|[**tagsControllerFindById**](#tagscontrollerfindbyid) | **GET** /tags/{id} | 根据ID获取标签|
|[**tagsControllerFindPopular**](#tagscontrollerfindpopular) | **GET** /tags/popular | 获取热门标签|
|[**tagsControllerRemove**](#tagscontrollerremove) | **DELETE** /tags/{id} | 删除标签|
|[**tagsControllerUpdate**](#tagscontrollerupdate) | **PATCH** /tags/{id} | 更新标签|

# **articlesControllerCreate**
> ArticleWithTagsVo articlesControllerCreate(createArticleDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    CreateArticleDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let createArticleDto: CreateArticleDto; //

const { status, data } = await apiInstance.articlesControllerCreate(
    createArticleDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createArticleDto** | **CreateArticleDto**|  | |


### Return type

**ArticleWithTagsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | 创建成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **articlesControllerFindAll**
> QueryArticleVo articlesControllerFindAll()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let page: number; //页码 (optional) (default to undefined)
let limit: number; //每页数量 (optional) (default to undefined)
let keyword: string; //搜索关键词 (optional) (default to undefined)
let status: string; //状态筛选 (optional) (default to undefined)
let tagId: number; //标签ID筛选 (optional) (default to undefined)

const { status, data } = await apiInstance.articlesControllerFindAll(
    page,
    limit,
    keyword,
    status,
    tagId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] | 页码 | (optional) defaults to undefined|
| **limit** | [**number**] | 每页数量 | (optional) defaults to undefined|
| **keyword** | [**string**] | 搜索关键词 | (optional) defaults to undefined|
| **status** | [**string**] | 状态筛选 | (optional) defaults to undefined|
| **tagId** | [**number**] | 标签ID筛选 | (optional) defaults to undefined|


### Return type

**QueryArticleVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **articlesControllerFindById**
> ArticleWithTagsVo articlesControllerFindById()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.articlesControllerFindById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ArticleWithTagsVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |
|**404** | 文章不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **articlesControllerFindBySlug**
> ArticleWithTagsVo articlesControllerFindBySlug()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let slug: string; // (default to undefined)

const { status, data } = await apiInstance.articlesControllerFindBySlug(
    slug
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **slug** | [**string**] |  | defaults to undefined|


### Return type

**ArticleWithTagsVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |
|**404** | 文章不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **articlesControllerFindPublished**
> QueryArticleVo articlesControllerFindPublished()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let page: number; //页码 (optional) (default to undefined)
let limit: number; //每页数量 (optional) (default to undefined)
let keyword: string; //搜索关键词 (optional) (default to undefined)
let status: string; //状态筛选 (optional) (default to undefined)
let tagId: number; //标签ID筛选 (optional) (default to undefined)

const { status, data } = await apiInstance.articlesControllerFindPublished(
    page,
    limit,
    keyword,
    status,
    tagId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] | 页码 | (optional) defaults to undefined|
| **limit** | [**number**] | 每页数量 | (optional) defaults to undefined|
| **keyword** | [**string**] | 搜索关键词 | (optional) defaults to undefined|
| **status** | [**string**] | 状态筛选 | (optional) defaults to undefined|
| **tagId** | [**number**] | 标签ID筛选 | (optional) defaults to undefined|


### Return type

**QueryArticleVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **articlesControllerRemove**
> ArticleVo articlesControllerRemove()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.articlesControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ArticleVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 删除成功 |  -  |
|**404** | 文章不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **articlesControllerUpdate**
> ArticleWithTagsVo articlesControllerUpdate(updateArticleDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    UpdateArticleDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let updateArticleDto: UpdateArticleDto; //

const { status, data } = await apiInstance.articlesControllerUpdate(
    id,
    updateArticleDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateArticleDto** | **UpdateArticleDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ArticleWithTagsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 更新成功 |  -  |
|**404** | 文章不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerLogin**
> authControllerLogin(loginDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    LoginDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let loginDto: LoginDto; //

const { status, data } = await apiInstance.authControllerLogin(
    loginDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginDto** | **LoginDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 登录成功 |  -  |
|**401** | 用户名或密码错误 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerLogout**
> authControllerLogout()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.authControllerLogout();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 退出成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **authControllerRegister**
> authControllerRegister(registerDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    RegisterDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let registerDto: RegisterDto; //

const { status, data } = await apiInstance.authControllerRegister(
    registerDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **registerDto** | **RegisterDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | 注册成功 |  -  |
|**409** | 用户名或邮箱已存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerApprove**
> CommentWithArticleVo commentsControllerApprove()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.commentsControllerApprove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CommentWithArticleVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 审核成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerCreate**
> CommentWithArticleVo commentsControllerCreate(createCommentDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    CreateCommentDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let createCommentDto: CreateCommentDto; //

const { status, data } = await apiInstance.commentsControllerCreate(
    createCommentDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createCommentDto** | **CreateCommentDto**|  | |


### Return type

**CommentWithArticleVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | 创建成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerFindAll**
> QueryCommentVo commentsControllerFindAll()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let page: number; //页码 (optional) (default to undefined)
let limit: number; //每页数量 (optional) (default to undefined)
let articleId: number; //文章ID筛选 (optional) (default to undefined)
let status: string; //状态筛选 (optional) (default to undefined)
let keyword: string; //搜索关键词（昵称、邮箱、内容） (optional) (default to undefined)

const { status, data } = await apiInstance.commentsControllerFindAll(
    page,
    limit,
    articleId,
    status,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] | 页码 | (optional) defaults to undefined|
| **limit** | [**number**] | 每页数量 | (optional) defaults to undefined|
| **articleId** | [**number**] | 文章ID筛选 | (optional) defaults to undefined|
| **status** | [**string**] | 状态筛选 | (optional) defaults to undefined|
| **keyword** | [**string**] | 搜索关键词（昵称、邮箱、内容） | (optional) defaults to undefined|


### Return type

**QueryCommentVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerFindById**
> CommentWithArticleVo commentsControllerFindById()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.commentsControllerFindById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CommentWithArticleVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |
|**404** | 评论不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerGetApprovedComments**
> QueryCommentVo commentsControllerGetApprovedComments()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let page: number; //页码 (optional) (default to undefined)
let limit: number; //每页数量 (optional) (default to undefined)
let articleId: number; //文章ID筛选 (optional) (default to undefined)
let status: string; //状态筛选 (optional) (default to undefined)
let keyword: string; //搜索关键词（昵称、邮箱、内容） (optional) (default to undefined)

const { status, data } = await apiInstance.commentsControllerGetApprovedComments(
    page,
    limit,
    articleId,
    status,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] | 页码 | (optional) defaults to undefined|
| **limit** | [**number**] | 每页数量 | (optional) defaults to undefined|
| **articleId** | [**number**] | 文章ID筛选 | (optional) defaults to undefined|
| **status** | [**string**] | 状态筛选 | (optional) defaults to undefined|
| **keyword** | [**string**] | 搜索关键词（昵称、邮箱、内容） | (optional) defaults to undefined|


### Return type

**QueryCommentVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerGetCommentStats**
> CommentStatsVo commentsControllerGetCommentStats()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let articleId: number; // (default to undefined)

const { status, data } = await apiInstance.commentsControllerGetCommentStats(
    articleId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **articleId** | [**number**] |  | defaults to undefined|


### Return type

**CommentStatsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerGetPendingComments**
> QueryCommentVo commentsControllerGetPendingComments()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let page: number; //页码 (optional) (default to undefined)
let limit: number; //每页数量 (optional) (default to undefined)
let articleId: number; //文章ID筛选 (optional) (default to undefined)
let status: string; //状态筛选 (optional) (default to undefined)
let keyword: string; //搜索关键词（昵称、邮箱、内容） (optional) (default to undefined)

const { status, data } = await apiInstance.commentsControllerGetPendingComments(
    page,
    limit,
    articleId,
    status,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **page** | [**number**] | 页码 | (optional) defaults to undefined|
| **limit** | [**number**] | 每页数量 | (optional) defaults to undefined|
| **articleId** | [**number**] | 文章ID筛选 | (optional) defaults to undefined|
| **status** | [**string**] | 状态筛选 | (optional) defaults to undefined|
| **keyword** | [**string**] | 搜索关键词（昵称、邮箱、内容） | (optional) defaults to undefined|


### Return type

**QueryCommentVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerReject**
> CommentWithArticleVo commentsControllerReject()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.commentsControllerReject(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CommentWithArticleVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 操作成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerRemove**
> CommentVo commentsControllerRemove()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.commentsControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CommentVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 删除成功 |  -  |
|**404** | 评论不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commentsControllerUpdate**
> CommentWithArticleVo commentsControllerUpdate(updateCommentDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    UpdateCommentDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let updateCommentDto: UpdateCommentDto; //

const { status, data } = await apiInstance.commentsControllerUpdate(
    id,
    updateCommentDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateCommentDto** | **UpdateCommentDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**CommentWithArticleVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 更新成功 |  -  |
|**404** | 评论不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **profileControllerCreate**
> ProfileVo profileControllerCreate(createProfileDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    CreateProfileDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let createProfileDto: CreateProfileDto; //

const { status, data } = await apiInstance.profileControllerCreate(
    createProfileDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createProfileDto** | **CreateProfileDto**|  | |


### Return type

**ProfileVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | 创建成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **profileControllerFindAll**
> Array<ProfileVo> profileControllerFindAll()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.profileControllerFindAll();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<ProfileVo>**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **profileControllerFindOne**
> ProfileVo profileControllerFindOne()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.profileControllerFindOne();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ProfileVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **profileControllerRemove**
> ProfileVo profileControllerRemove()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.profileControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ProfileVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 删除成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **profileControllerUpdate**
> ProfileVo profileControllerUpdate(updateProfileDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    UpdateProfileDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let updateProfileDto: UpdateProfileDto; //

const { status, data } = await apiInstance.profileControllerUpdate(
    id,
    updateProfileDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProfileDto** | **UpdateProfileDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ProfileVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 更新成功 |  -  |
|**404** | 个人信息不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **profileControllerUpdateFirst**
> ProfileVo profileControllerUpdateFirst(updateProfileDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    UpdateProfileDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let updateProfileDto: UpdateProfileDto; //

const { status, data } = await apiInstance.profileControllerUpdateFirst(
    updateProfileDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProfileDto** | **UpdateProfileDto**|  | |


### Return type

**ProfileVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 更新成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerCreate**
> ProjectVo projectsControllerCreate(createProjectDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    CreateProjectDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let createProjectDto: CreateProjectDto; //

const { status, data } = await apiInstance.projectsControllerCreate(
    createProjectDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createProjectDto** | **CreateProjectDto**|  | |


### Return type

**ProjectVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | 创建成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerFindAll**
> Array<ProjectVo> projectsControllerFindAll()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let featured: string; // (default to undefined)

const { status, data } = await apiInstance.projectsControllerFindAll(
    featured
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **featured** | [**string**] |  | defaults to undefined|


### Return type

**Array<ProjectVo>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerFindById**
> ProjectVo projectsControllerFindById()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.projectsControllerFindById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ProjectVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |
|**404** | 项目不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerGetFeaturedProjects**
> Array<ProjectVo> projectsControllerGetFeaturedProjects()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.projectsControllerGetFeaturedProjects();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<ProjectVo>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerGetProjectStats**
> ProjectStatsVo projectsControllerGetProjectStats()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.projectsControllerGetProjectStats();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ProjectStatsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerRemove**
> ProjectVo projectsControllerRemove()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.projectsControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ProjectVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 删除成功 |  -  |
|**404** | 项目不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **projectsControllerUpdate**
> ProjectVo projectsControllerUpdate(updateProjectDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    UpdateProjectDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let updateProjectDto: UpdateProjectDto; //

const { status, data } = await apiInstance.projectsControllerUpdate(
    id,
    updateProjectDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProjectDto** | **UpdateProjectDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**ProjectVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 更新成功 |  -  |
|**404** | 项目不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **statsControllerGetArticleStats**
> ArticleStatsVo statsControllerGetArticleStats()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.statsControllerGetArticleStats();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ArticleStatsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **statsControllerGetMonthlyStats**
> MonthlyStatsVo statsControllerGetMonthlyStats()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let year: string; //年份，默认为当前年份 (optional) (default to undefined)

const { status, data } = await apiInstance.statsControllerGetMonthlyStats(
    year
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **year** | [**string**] | 年份，默认为当前年份 | (optional) defaults to undefined|


### Return type

**MonthlyStatsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **statsControllerGetOverview**
> OverviewStatsVo statsControllerGetOverview()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.statsControllerGetOverview();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**OverviewStatsVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **statsControllerGetRecentActivity**
> RecentActivityListVo statsControllerGetRecentActivity()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.statsControllerGetRecentActivity();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**RecentActivityListVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **statsControllerGetTagStats**
> Array<TagStatsVo> statsControllerGetTagStats()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.statsControllerGetTagStats();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<TagStatsVo>**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tagsControllerCreate**
> TagVo tagsControllerCreate(createTagDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    CreateTagDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let createTagDto: CreateTagDto; //

const { status, data } = await apiInstance.tagsControllerCreate(
    createTagDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createTagDto** | **CreateTagDto**|  | |


### Return type

**TagVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | 创建成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tagsControllerFindAll**
> Array<TagWithCountVo> tagsControllerFindAll()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.tagsControllerFindAll();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<TagWithCountVo>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tagsControllerFindById**
> TagWithCountVo tagsControllerFindById()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.tagsControllerFindById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**TagWithCountVo**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |
|**404** | 标签不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tagsControllerFindPopular**
> Array<TagWithCountVo> tagsControllerFindPopular()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let limit: string; // (default to undefined)

const { status, data } = await apiInstance.tagsControllerFindPopular(
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**string**] |  | defaults to undefined|


### Return type

**Array<TagWithCountVo>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 获取成功 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tagsControllerRemove**
> TagVo tagsControllerRemove()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.tagsControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**TagVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 删除成功 |  -  |
|**404** | 标签不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **tagsControllerUpdate**
> TagVo tagsControllerUpdate(updateTagDto)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    UpdateTagDto
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let updateTagDto: UpdateTagDto; //

const { status, data } = await apiInstance.tagsControllerUpdate(
    id,
    updateTagDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateTagDto** | **UpdateTagDto**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**TagVo**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 更新成功 |  -  |
|**404** | 标签不存在 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

