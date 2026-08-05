# Supabase 接入说明

本项目当前仍默认使用 Markdown 内容源。Supabase 相关代码已经具备基础读取能力，建议按下面顺序逐步启用。

## 1. 环境变量

在项目根目录创建 `.env`，不要提交到 Git。

```env
PUBLIC_CONTENT_SOURCE=markdown
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_ANON_KEY=
```

准备切换到 Supabase 时改为：

```env
PUBLIC_CONTENT_SOURCE=supabase
PUBLIC_SUPABASE_URL=https://你的项目.supabase.co
PUBLIC_SUPABASE_ANON_KEY=你的 anon public key
```

不要把 `service_role` key 放进前端环境变量。

## 2. 创建数据库结构

打开 Supabase Dashboard：

1. 进入你的项目。
2. 打开 SQL Editor。
3. 复制 `supabase/schema.sql` 全部内容执行。

脚本会创建：

- `profiles`：用户角色表。
- `posts`：文章表。
- `media`：媒体文件表。
- `site_config`：站点配置表。
- RLS policy：公开读取已发布文章，只有管理员可写。

## 3. 设置管理员

先用 Supabase Auth 创建或登录你的账号，然后在 SQL Editor 执行：

```sql
insert into public.profiles (id, email, role)
select id, email, 'admin'
from auth.users
where email = '你的邮箱@example.com'
on conflict (id) do update set role = 'admin';
```

这一步必须人工执行，因为需要确认哪个账号是管理员。

## 4. 创建 Storage bucket

在 Supabase Dashboard：

1. 打开 Storage。
2. 创建 bucket：`images`。
3. 如果图片需要公开访问，把 bucket 设置为 public。

如果你准备让后台直接上传 Banner、封面图和正文图片，建议额外确认：

1. bucket 名称仍然使用 `images`。
2. bucket 为 public，这样前台能直接用公开 URL 渲染图片。
3. 你的 RLS 允许管理员写入 Storage。

如果你的项目里还没有给 `storage.objects` 配好管理员写权限，可以在 SQL Editor 执行：

```sql
create policy "storage public read images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'images');

create policy "storage admin write images"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'images'
  and public.is_admin()
)
with check (
  bucket_id = 'images'
  and public.is_admin()
);
```

后续后台上传会把文件路径写入 `media` 或 `posts.cover`。

## 5. 测试数据

可先插入一篇文章验证读取：

```sql
insert into public.posts (
  title,
  slug,
  content,
  summary,
  published,
  published_at,
  tags,
  category,
  pinned
) values (
  'Hello Supabase',
  'hello-supabase',
  '# Hello Supabase',
  '第一篇 Supabase 测试文章',
  true,
  now(),
  array['test', 'supabase'],
  'Blog',
  false
);
```

## 当前限制

- 页面文章列表仍返回 Markdown entry，文章页还没有完全切到数据库文章详情。
- 当前 Supabase 实现主要先支持分类和标签统计切换。
- 后台 CRUD、Auth 登录和上传 UI 还未实现。

## 6. 文章详情服务

代码侧已经提供统一入口：

```ts
import { getPostBySlug } from "@/lib/services/posts";

const post = await getPostBySlug("hello-supabase");
```

当前状态：

- `PUBLIC_CONTENT_SOURCE=markdown` 时，从 Astro Content Collection 查询。
- `PUBLIC_CONTENT_SOURCE=supabase` 时，从 Supabase `posts` 表查询。
- 文章页仍使用 Astro Content Collection 的 `render()`，还未直接渲染 Supabase Markdown 内容。

## 7. 站点配置表约定

`site_config` 现在已经开始承担 CMS 配置层，推荐按下面这些 key 使用：

- `site`
- `profile`
- `announcement`
- `navbar`

其中：

- `site.value.banner.src.desktop`：桌面端 Banner 图片 URL 数组
- `site.value.banner.src.mobile`：移动端 Banner 图片 URL 数组
- `site.value.banner.homeText.title`：首页标题
- `site.value.banner.homeText.subtitle`：首页副标题数组
- `navbar.value.links`：导航栏 links JSON

如果这些 key 不存在，前台会自动回退到本地 `src/config/*` 默认配置。
