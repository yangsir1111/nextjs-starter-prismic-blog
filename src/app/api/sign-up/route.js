export async function POST(request) {
  // 获取请求表单中提交的数据
  const form = await request.formData();
  const formData = Object.fromEntries(form.entries());

  // 可选日志记录，用于在运行 Next.js 应用的命令行中查看响应
  console.log(formData);

  // 防护子句检查邮箱，如果未找到则提前返回
  if (!formData.email) {
    // 发送 HTTP 错误请求状态码
    return new Response(
      JSON.stringify({ error: "未找到邮箱" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
  // 在这里，您可以将邮箱地址发送到 Mailchimp 等服务来管理您的邮件列表
  //
  // 这只是一个示例，所以我们除了重定向回首页外不会做任何事情
  return new Response("首页重定向", {
    status: 302,
    headers: { Location: "/" },
  });
}
