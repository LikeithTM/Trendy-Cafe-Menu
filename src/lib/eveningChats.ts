export interface EveningChatsStatus {
  isLive: boolean;
  label: string;
  shortLabel: string;
  istTimeString: string;
}

export function getEveningChatsStatus(now: Date = new Date()): EveningChatsStatus {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const normalizedHour = hour === 24 ? 0 : hour;

  const isLive = normalizedHour >= 16 && normalizedHour < 22;

  return {
    isLive,
    label: isLive
      ? 'Live Now: Evening Chats (4 PM – 10 PM)'
      : 'Evening Chats start at 4 PM',
    shortLabel: isLive ? 'Chats Live' : 'Chats @ 4 PM',
    istTimeString: `${String(normalizedHour).padStart(2, '0')}:${minute} IST`,
  };
}
