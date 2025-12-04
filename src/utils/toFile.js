import axios from 'axios'

/**
 * 将网络图片 URL 转换为 File 对象
 * @param {string} url - 网络图片地址
 * @param {string} [fileName] - (可选) 文件名。如果不传，会自动从 URL 中截取
 * @returns {Promise<File>} - 返回解析为 File 对象的 Promise
 */
export async function imageUrlToFile(url, fileName) {
  try {
    // 1. 发起请求，强制响应类型为 blob
    const response = await axios.get(url, {
      responseType: 'blob' // 关键点：必须设置为 blob
    })

    const blob = response.data

    // 2. 处理文件名：如果未传入，尝试从 URL 结尾截取，否则使用默认值
    if (!fileName) {
      const urlFileName = url.substring(url.lastIndexOf('/') + 1)
      // 简单的去参数处理 (例如 image.jpg?v=1 -> image.jpg)
      fileName = urlFileName.split('?')[0] || 'unknown-image.jpg'
    }

    // 3. 构造并返回 File 对象
    // new File([blob数据], 文件名, { type: MIME类型 })
    return new File([blob], fileName, { type: blob.type })
  } catch (error) {
    console.error('图片转换 File 失败:', error)
    throw error
  }
}
