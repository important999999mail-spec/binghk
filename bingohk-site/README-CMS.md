# BINGO(HK) 网站 CMS 配置说明

## 🎉 已完成的配置

✅ Netlify CMS 已配置  
✅ 产品管理后台已创建  
✅ 动态产品展示已启用  

## 🚀 部署步骤

### 1. 创建 GitHub 仓库
1. 登录 https://github.com
2. 创建新仓库（例如：`bingohk-website`）
3. 设为 Public 或 Private 都可以

### 2. 上传代码到 GitHub
```bash
# 在网站文件夹内执行
git init
git add .
git commit -m "Initial commit with CMS"
git remote add origin https://github.com/你的用户名/bingohk-website.git
git push -u origin main
```

### 3. 在 Netlify 启用 Identity
1. 登录 https://app.netlify.com
2. 进入你的站点 → **Identity**
3. 点击 **Enable Identity**
4. 在 **Registration** 中设为 **Invite only**（更安全）
5. 点击 **Enable Git Gateway**

### 4. 关联 GitHub 仓库（如果还没关联）
1. 进入 **Site settings** → **Build & deploy**
2. 点击 **Link site to Git**（或重新链接）
3. 选择 GitHub → 授权 → 选择你的仓库
4. 构建设置：
   - Build command: （留空，静态网站）
   - Publish directory: `/`（根目录）

### 5. 访问后台管理产品
- 后台地址：`https://bingohk.online/admin`
- 首次访问需要注册/登录（通过 Netlify Identity）

## 📦 产品数据格式

产品数据存储在 `_data/products/` 目录下的 JSON 文件中。

### 产品字段说明：
- **title**: 产品名称
- **category**: 分类（电风扇/风扇电机/风扇配件）
- **tag**: 标签（核心产品/核心部件/配件供应/新品）
- **image**: 产品图片路径
- **model**: 产品型号
- **description**: 产品描述
- **features**: 产品特点列表
- **specs**: 规格参数（电压/功率/尺寸/材质/认证）
- **published**: 是否显示
- **weight**: 排序权重（数字越小越靠前）

## 🖼️ 添加产品图片

1. 在 CMS 后台点击产品图片字段
2. 上传图片，会自动保存到 `img/products/`
3. 建议使用 `.jpg` 或 `.png` 格式
4. 推荐尺寸：800x600 像素

## 🔧 常见问题

### Q: 后台打不开？
A: 确保 Git Gateway 已启用，且代码已推送到 GitHub

### Q: 产品不显示？
A: 检查产品 `published` 字段是否为 `true`

### Q: 图片上传失败？
A: 确保 `img/products/` 目录存在且有写入权限

### Q: 如何添加管理员？
A: 在 Netlify Identity → Invite users 中发送邀请邮件

## 📞 支持

有问题请联系开发团队
