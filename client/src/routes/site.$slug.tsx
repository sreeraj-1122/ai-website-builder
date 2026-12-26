import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const Route = createFileRoute("/site/$slug")({
  head: () => ({
    meta: [
      { title: "Published Site — GenWeb.ai" },
      { name: "description", content: "Published website built with GenWeb.ai." },
    ],
  }),
  component: PublicSitePage,
});

function PublicSitePage() {
  const { slug } = Route.useParams();

  const { data: website, isLoading, isError } = useQuery({
    queryKey: ["public-website", slug],
    queryFn: async () => {
      const res = await api.get(`/api/website/get-by-slug/${slug}`);
      return res.data as { title?: string; latestCode?: string };
    },
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-foreground">
        <div className="text-sm text-muted-foreground">Loading website...</div>
      </div>
    );
  }

  if (isError || !website?.latestCode) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-foreground px-4">
        <div className="text-center">
          <h1 className="text-xl font-semibold">Website not found</h1>
          <p className="text-sm text-muted-foreground mt-2">
            This site may not be published yet or the link is invalid.
          </p>
          <Link to="/" className="text-sm text-[color:var(--accent)] mt-4 inline-block">
            ← Back to GenWeb.ai
          </Link>
        </div>
      </div>
    );
  }

  return (
    <iframe
      title={website.title || "Published Website"}
      srcDoc={website.latestCode}
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      className="w-screen h-screen border-0 block bg-white"
    />
  );
}
