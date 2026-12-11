export function PreviewBanner({ what, editHref }: { what: string; editHref: string }) {
  return (
    <div role="status" className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-3 bg-ink px-4 py-2 text-center text-sm text-white">
      <span>Preview only. Visitors can&apos;t see this. Showing {what}.</span>
      <a href={editHref} className="font-semibold underline underline-offset-4">
        Back to the editor
      </a>
    </div>
  );
}
