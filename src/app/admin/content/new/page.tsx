import { redirect } from "next/navigation";

/** Pages are created from the Website screen. */
export default function NewContentPage() {
  redirect("/admin/content");
}
