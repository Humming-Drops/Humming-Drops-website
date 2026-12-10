import { LegalPlaceholder } from "@/components/layout/legal-placeholder";

export function Privacy({ inDialog = false }: { inDialog?: boolean }) {
  return (
    <LegalPlaceholder
      inDialog={inDialog}
      title="Privacy Policy"
      topics={[
        "What personal information is collected (contact, address, dietary preferences)",
        "How health information from the MedCity Smiles program is collected, stored and protected",
        "Who the information is shared with, including partner organisations",
        "Retention, access and deletion requests",
      ]}
    />
  );
}
