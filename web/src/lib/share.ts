interface ShareContent {
  title: string;
  text: string;
  url: string;
}

/** 'cancelled' covers closing the share sheet, and pressing Share again while it is open. */
export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

export const isShareCancelled = (error: unknown) =>
  ['AbortError', 'InvalidStateError'].includes((error as { name?: string } | null)?.name ?? '');

/** Opens the device's share sheet, or copies the text where there is none. Never throws. */
export async function shareOrCopy(content: ShareContent, copyText = content.text): Promise<ShareResult> {
  if (navigator.share && (!navigator.canShare || navigator.canShare(content))) {
    try {
      await navigator.share(content);
      return 'shared';
    } catch (error) {
      if (isShareCancelled(error)) return 'cancelled';
    }
  }
  try {
    await navigator.clipboard.writeText(copyText);
    return 'copied';
  } catch {
    return 'failed';
  }
}
