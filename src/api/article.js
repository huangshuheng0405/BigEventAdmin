import request from '@/utils/request'

// 获取文章分类
export const articleGetChannelService = () => {
  return request.get('/my/cate/list')
}
// 添加文章分类
export const articleAddChannelService = (data) => {
  return request.post('/my/cate/add', data)
}
// 编辑文章分类
export const articleEditChannelService = (data) => {
  return request.put('/my/cate/info', data)
}
// 删除文章分类
export const articleDeleteChannelService = (id) => {
  return request.delete('/my/cate/del', {
    params: {
      id
    }
  })
}
// 获取文章列表
export const articleGetListService = (params) => {
  return request.get('/my/article/list', {
    params
  })
}
// 添加文章
export const articlePublishService = (data) => {
  return request.post('/my/article/add', data)
}
// 编辑文章 获取文章详情
export const articleGetDetailService = (id) => {
  return request.get('/my/article/info', {
    params: {
      id
    }
  })
}
// 编辑文章 确认更改
export const articleEditService = (data) => {
  return request.put('/my/article/info', data)
}
// 删除文章
export const articleDeleteService = (id) => {
  return request.delete('/my/article/info', {
    params: {
      id
    }
  })
}
