# Prismic + Next.js 博客启动器

本页面介绍如何将 **Prismic + Next.js 博客启动器** 与 Prismic 一起使用。

- **演示**: [打开在线演示][live-demo]
- **了解更多关于 Prismic 和 Next.js**: [Prismic Next.js 文档][prismic-docs]

&nbsp;

<img src="https://user-images.githubusercontent.com/8601064/163122284-5b80a81e-a4fd-482e-9bd5-99b22f61175f.png" alt="Screenshots of the site seen on deskop and mobile browsers" />

&nbsp;

## 🚀 快速开始

要使用此启动器开始新项目，请在终端中运行以下命令：

```sh
npx degit prismicio-community/nextjs-starter-prismic-blog your-project-name
cd your-project-name
npx @slicemachine/init
```

这些命令将执行以下操作：

1. 使用此启动器启动新的 Next.js 项目。
2. 要求您登录 Prismic 或[创建账户][prismic-sign-up]。
3. 创建带有示例内容的新 Prismic 内容存储库。

当您准备好启动项目时，运行以下命令：

```sh
npm run dev
```

要了解更多关于使用 Prismic 的信息，请[**查看 Prismic 文档**](https://prismic.io/docs/technologies/nextjs)。

## 使用和自定义您的项目

创建新项目后，请访问 [prismic.io/dashboard](https://prismic.io/dashboard)，点击此网站的存储库，然后开始编辑。

### 撰写文章

要创建新文章，请点击屏幕右上角的绿色铅笔图标，然后选择**文章**。添加一些内容后，点击**保存**，然后**发布**。

您的文章将出现在首页动态中。

### 创建页面

要创建页面，请点击绿色铅笔图标，然后选择**页面**。

您的新页面可以通过其 URL 访问，但它不会自动出现在网站上。要让用户发现它，请将其添加到导航中。

### 更新导航

要将页面添加到导航菜单中，请转到文档列表并打开**导航**文档。在**链接**组中，点击**在链接中添加新元素**。选择要添加的页面并填写标签。

### 预览文档

在您的存储库中，转到_设置 > 预览_。在_创建新预览_下，填写三个字段：

- 名称（如**开发**或**生产**）
- 您的应用运行的域名（如 <http://localhost:3000> 或 <https://www.yoursite.com>）
- 链接解析器的 `/api/preview`

现在，转到草稿文档并点击右上角的眼睛图标。

要了解如何配置预览的更多信息，请阅读 Prismic 文档中的[在 Next.js 中预览草稿](https://prismic.io/docs/technologies/preview-content-nextjs)。

### 自定义此博客

此网站已预配置 Prismic。它安装了三个 Prismic 包：

- `@prismicio/client` 提供从 Prismic 获取内容的辅助函数
- `@prismicio/react` 提供用于渲染 Prismic 内容的 React 组件
- `@prismicio/next` 提供用于配置 Prismic 预览的包装组件

这些包已在此应用中集成和使用。查看代码以了解它们的使用方式。

### 编辑代码

在 Next.js 项目中从 Prismic 渲染内容有两个步骤：

1. 使用 `@prismicio/client` 从 Prismic API 获取内容。
2. 使用 `@prismicio/react` 的组件模板化内容。

以下是您可以编辑的项目中的一些文件：

- `prismicio.js` - 此文件包含 `@prismicio/client` 的配置并导出有用的 API 辅助函数。
- `app/\_layout.js` - 这是您的布局组件，包含 `@prismicio/react` 和 `@prismicio/next` 的配置。
- `app/page.js` - 这是应用首页。它查询并渲染来自 Prismic API 的 UID（唯一标识符）为"home"的页面文档。
- `app/[uid]/page.js` - 这是页面组件，根据 UID 从您的 Prismic 存储库查询并渲染页面文档。
- `app/api/contact/route.js` - 这是您的联系表单的 API 端点。要使用联系表单，请从此端点向后端发送 POST 请求。
- `app/api/sign-up/route.js` - 这是您的新闻通讯表单的 API 端点。要允许注册，请向 Mailchimp 等新闻通讯服务发送 POST 请求。
- `slices/\*/index.js` - 您项目中的每个 Slice 都有一个 index.js 文件来渲染 Slice 组件。编辑此文件以自定义您的 Slices。

这些是您应该保持原样的重要文件：

- `app/api/exit-preview/route.js` - 请勿编辑或删除此文件。这是关闭 Prismic 预览会话的 API 端点。
- `app/api/preview/route.js` - 请勿编辑或删除此文件。这是启动 Prismic 预览会话的 API 端点。
- `app/slice-simulator/page.js` - 请勿编辑或删除此文件。此文件在开发中模拟您的 Slice 组件。
- `slices/` - 此目录包含 Slice 组件，由 Slice Machine 程序化生成。要自定义 Slice 模板，您可以编辑 Slice 的 index.js 文件。要添加、删除 Slices 或编辑 Slice 模型，请使用 Slice Machine（更多信息见下文）。

通过[在 Next.js 中获取数据](https://prismic.io/docs/technologies/fetch-data-nextjs)和[在 Next.js 中模板化内容](https://prismic.io/docs/technologies/template-content-nextjs)了解更多关于如何编辑您的组件的信息。

此项目中的样式使用 Tailwind CSS 实现。更多信息请参见 [Tailwind 文档](https://tailwindcss.com/docs)。

### 部署到网络

要将您的项目上线，请参见[部署您的 Next.js 应用](https://prismic.io/docs/technologies/deploy-nextjs)。

### 使用 Slice Machine 编辑内容模型

此项目包含一个名为 Slice Machine 的应用程序，它为您的自定义类型和 Slices 生成模型。Slice Machine 将模型本地存储在您的代码库中，因此您可以保存和版本化它们。它还将您的模型同步到 Prismic。要了解如何使用 Slice Machine，请阅读[在 Next.js 中建模内容](https://prismic.io/docs/technologies/model-content-nextjs)。

如果您更改或添加自定义类型，您需要更新路由处理以匹配。要了解如何操作，请阅读[在 Next.js 中定义路径](https://prismic.io/docs/technologies/define-paths-nextjs)。

## 了解更多

有关官方 Prismic 文档，请参见[Prismic 的 Next.js 指南](https://prismic.io/docs/technologies/nextjs)或[已安装 Prismic 包的技术参考](https://prismic.io/docs/technologies/technical-references)。

[prismic]: https://prismic.io/
[prismic-docs]: https://prismic.io/docs/technologies/nextjs
[prismic-sign-up]: https://prismic.io/dashboard/signup
[nextjs]: https://nextjs.org/
[live-demo]: https://nextjs-starter-prismic-blog.vercel.app/
