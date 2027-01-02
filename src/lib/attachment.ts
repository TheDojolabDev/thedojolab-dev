// Shared by the form and the server. A Vercel function accepts 4.5 MB per request,
// so this leaves room for the other fields.
export const maxAttachmentBytes = 4_000_000;

export const attachmentTypes = ['.pdf', '.doc', '.docx'];

export const isAllowedAttachment = ({ name, size }: File) =>
	size <= maxAttachmentBytes && attachmentTypes.some((type) => name.toLowerCase().endsWith(type));
