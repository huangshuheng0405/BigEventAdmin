<script setup>
// 因为element plus 把component里组件自动导进来 不用下面这句也可以
import PageContainer from '@/components/PageContainer.vue'
import { ref } from 'vue'
import { Delete, Edit } from '@element-plus/icons-vue'
import ChannelSelect from '@/views/article/components/ChannelSelect.vue'
import { articleDeleteService, articleGetListService } from '@/api/article.js'
import { formatTime } from '@/utils/format.js'
import ArticleEdit from '@/views/article/components/ArticleEdit.vue'
const articleList = ref([]) // 文章列表
const total = ref(0) // 总条数
const loading = ref(false) // loading效果
const articleEditRef = ref()
// 点击添加文章
const onAddArticle = () => {
  articleEditRef.value.open({})
}
// 点击编辑
const onEditArticle = (row) => {
  // console.log(row)
  articleEditRef.value.open(row)
}
// 点击删除
const onDeleteArticle = async (row) => {
  // console.log(row)
  await ElMessageBox.confirm('你确认删除改文章吗?', '温馨提示', {
    type: 'warning',
    confirmButtonText: 'confirm',
    cancelButtonText: 'cancel'
  })
  await articleDeleteService(row.id)
  ElMessage({
    type: 'success',
    message: '删除成功'
  })
  getArticleList()
}
// 定义参数对象
const params = ref({
  pagenum: 1, // 当前页
  pagesize: 5, // 当前生效的每页条数
  cate_id: '',
  state: ''
})
// 基于params参数 获取文章列表
const getArticleList = async () => {
  loading.value = true
  const res = await articleGetListService(params.value)
  // console.log(res, 'articalList')
  articleList.value = res.data.data
  total.value = res.data.total
  loading.value = false
}
getArticleList()

// 处理分页逻辑
const onSizeChange = (size) => {
  // console.log('size', size)
  // 把当前页重置位第一页
  params.value.pagenum = 1
  // 重新设置页数
  params.value.pagesize = size
  // 重新渲染列表
  getArticleList()
}
const onCurrentChange = (page) => {
  // console.log('page', page)
  params.value.pagenum = page
  getArticleList()
}
// 搜索
const onSearch = () => {
  params.value.pagenum = 1 // 重置当前页为1
  getArticleList()
}
// 重置
const onReset = () => {
  params.value.pagenum = 1
  params.value.cate_id = ''
  params.value.state = ''
  getArticleList()
}

// 添加文章或者编辑
const onSuccess = (type) => {
  if (type === 'add') {
    // 如果是添加 渲染最后一页
    const lastPage = Math.ceil((total.value + 1) / params.value.pagesize)
    // 更新成最大页码数
    params.value.pagenum = lastPage
  }
  getArticleList()
}
</script>

<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddArticle">添加文章</el-button>
    </template>

    <!-- 表单区域-->
    <el-form inline>
      <el-form-item label="文章分类:">
        <!-- vue3 v-model => :modelValue + :update:modelValue -->
        <channel-select v-model="params.cate_id"></channel-select>
      </el-form-item>
      <el-form-item label="发布状态:">
        <el-select style="width: 150px" v-model="params.state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSearch">search</el-button>
        <el-button @click="onReset">reset</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格区域-->
    <el-table :data="articleList" v-loading="loading">
      <el-table-column label="Article title" prop="title">
        <template #default="{ row }">
          <el-link type="primary" :underline="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="Category" prop="cate_name"></el-table-column>
      <el-table-column label="Publication time" prop="pub_date">
        <template #default="{ row }">
          {{ formatTime(row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column label="States" prop="state"></el-table-column>
      <!-- 利用作用域插槽 row 可以获取当前行的数据-->
      <el-table-column label="Options">
        <template #default="{ row }">
          <el-button circle plain type="primary" :icon="Edit" @click="onEditArticle(row)"></el-button>
          <el-button circle plain type="danger" :icon="Delete" @click="onDeleteArticle(row)"></el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页区域-->
    <el-pagination
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 5, 10]"
      :background="true"
      layout="jumper, total, sizes, prev, pager, next"
      :total="total"
      @size-change="onSizeChange"
      @current-change="onCurrentChange"
      style="margin-top: 20px; justify-content: flex-end"
    />

    <!-- 添加编辑的抽屉-->
    <!-- ref双向绑定 子组件方法给父组件用 articleEditRef可以有open方法-->
    <article-edit ref="articleEditRef" @success="onSuccess"></article-edit>
  </page-container>
</template>

<style lang="scss" scoped></style>
