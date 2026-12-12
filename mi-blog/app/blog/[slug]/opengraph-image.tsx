import { ImageResponse } from "next/og";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Artículo del blog de Gustavo";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const title = post?.title ?? "Blog de Gustavo";
  const tags = (post?.tags ?? []).slice(0, 3).map((t) => `#${t}`).join("  ");
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d0b24", color: "#f4f1ff", padding: 64, border: "14px solid #5a3ae6" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#c8f031", letterSpacing: 2 }}>{">"} GUSTAVO · BLOG</div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 74, fontWeight: 800, lineHeight: 1.05 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#b0abd6" }}>
          <span>{tags}</span>
          <span style={{ background: "#c8f031", color: "#12130d", padding: "6px 20px", borderRadius: 999, fontWeight: 700 }}>Lima, Perú</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
