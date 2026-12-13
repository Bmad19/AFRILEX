/** Dossiers standards exposés dans l’UI boîte mail. */
export type MailboxFolderKind = "inbox" | "sent" | "drafts" | "trash";

export type MailboxFolderInfo = {
  kind: MailboxFolderKind;
  label: string;
  path: string | null;
  available: boolean;
  total: number;
  unseen: number;
};

export const MAILBOX_FOLDER_ORDER: MailboxFolderKind[] = ["inbox", "sent", "drafts", "trash"];

export const MAILBOX_FOLDER_ICONS: Record<MailboxFolderKind, string> = {
  inbox: "📥",
  sent: "📤",
  drafts: "📝",
  trash: "🗑",
};

export function emptyFolderNav(): MailboxFolderInfo[] {
  return MAILBOX_FOLDER_ORDER.map((kind) => ({
    kind,
    label: kind === "inbox" ? "Réception" : kind === "sent" ? "Envoyés" : kind === "drafts" ? "Brouillons" : "Supprimés",
    path: kind === "inbox" ? "INBOX" : null,
    available: kind === "inbox",
    total: 0,
    unseen: 0,
  }));
}

export function folderEmptyHint(kind: MailboxFolderKind): string {
  switch (kind) {
    case "inbox":
      return "Aucun message dans la boîte de réception.";
    case "sent":
      return "Aucun message envoyé.";
    case "drafts":
      return "Aucun brouillon.";
    case "trash":
      return "La corbeille est vide.";
  }
}
