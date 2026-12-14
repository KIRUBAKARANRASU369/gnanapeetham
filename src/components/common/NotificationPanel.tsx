import React from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@/hooks/usePortalData';
import { portalService } from '@/services/portalService';
import { formatDate } from '@/utils/formatters';
import { cn } from '@/utils/cn';

interface NotificationPanelProps {
  compact?: boolean;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ compact = false }) => {
  const queryClient = useQueryClient();
  const { data: notifications = [], isLoading } = useNotifications();

  const markReadMutation = useMutation({
    mutationFn: (id: string) => portalService.markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal', 'notifications'] });
    },
  });

  if (isLoading) {
    return (
      <div className="rounded-xl border border-navy/10 bg-white p-5 text-sm text-charcoal-400">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="card-academic p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-gold-600" />
          <h3 className="font-serif text-lg font-semibold text-navy">Notifications</h3>
        </div>
        <span className="badge-navy">
          {notifications.filter((n) => !n.isRead).length} Unread
        </span>
      </div>

      {notifications.length === 0 ? (
        <p className="py-6 text-center text-sm text-charcoal-400">No notifications at present.</p>
      ) : (
        <ul className="divide-y divide-navy/10">
          {(compact ? notifications.slice(0, 4) : notifications).map((item) => (
            <li
              key={item.id}
              className={cn(
                'flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0',
                !item.isRead && 'rounded-lg bg-gold-50/40 px-2.5'
              )}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                    {item.category}
                  </span>
                  <span className="text-xs text-charcoal-400">{formatDate(item.createdAt)}</span>
                </div>
                <p className="mt-0.5 text-sm font-semibold text-navy">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-charcoal-500">{item.message}</p>
              </div>
              {!item.isRead && (
                <button
                  type="button"
                  onClick={() => markReadMutation.mutate(item.id)}
                  title="Mark as read"
                  className="mt-1 shrink-0 rounded p-1 text-navy/60 hover:bg-navy/5 hover:text-navy"
                >
                  <CheckCircle2 className="h-4 w-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
