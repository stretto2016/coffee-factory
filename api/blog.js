// api/blog.js — 스트레토 네이버 블로그(공개 RSS)의 글을 홈페이지에 보내 준다. 열쇠 필요 없음.
//   /api/blog?category=stretto ENGINEER&limit=6  → { posts: [{ url, title, img, at }] }
//   /api/blog?img=<블로그 사진 주소>             → 사진을 대신 받아서 보내 준다
//      (네이버 사진 서버는 다른 사이트에서 바로 부르면 403 이라 이 길로 돌린다. pstatic.net 사진만 허용)
const RSS = 'https://rss.blog.naver.com/coffee_stretto.xml';

const cdata = (s) => String(s || '').replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '').trim();
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? cdata(m[1]) : '';
};
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

async function proxyImage(src, res) {
  let u;
  try { u = new URL(src); } catch (e) { return res.status(400).end(); }
  if (u.protocol !== 'https:' || !/(^|\.)pstatic\.net$/.test(u.hostname)) return res.status(400).end();
  const r = await fetch(u.toString());
  if (!r.ok) return res.status(r.status).end();
  res.setHeader('Content-Type', r.headers.get('content-type') || 'image/jpeg');
  res.setHeader('Cache-Control', 's-maxage=604800, stale-while-revalidate=2592000');
  return res.status(200).send(Buffer.from(await r.arrayBuffer()));
}

export default async function handler(req, res) {
  try {
    if (req.query.img) return await proxyImage(String(req.query.img), res);

    const category = String(req.query.category || '').trim();
    const limit = Math.min(parseInt(req.query.limit, 10) || 6, 20);
    const r = await fetch(RSS);
    if (!r.ok) throw new Error('rss ' + r.status);
    const xml = await r.text();
    const posts = [];
    for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
      const it = m[1];
      if (category && tag(it, 'category') !== category) continue;
      const desc = tag(it, 'description');
      const im = desc.match(/<img[^>]+src="([^"]+)"/);
      // 제목 뒤의 검색용 꼬리말(" | 커피머신수리, …")은 뺀다
      const title = decode(tag(it, 'title')).split(' | ')[0].trim();
      const url = (tag(it, 'guid') || tag(it, 'link')).split('?')[0];
      posts.push({
        url,
        title,
        img: im ? im[1].replace(/\?type=\w+$/, '') + '?type=w2' : '',
        at: tag(it, 'pubDate'),
      });
      if (posts.length >= limit) break;
    }
    // 1시간 동안은 Vercel 이 기억해 둔 결과를 쓴다
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({ posts });
  } catch (e) {
    console.error('blog failed', e.message);
    return res.status(502).json({ error: 'blog_failed' });
  }
}
