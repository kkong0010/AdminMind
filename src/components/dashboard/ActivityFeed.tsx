import { ActivityItem } from '@/types';
import Badge from '../common/Badge';
import { formatDistanceToNow } from 'date-fns';

interface ActivityFeedProps {
  activities: ActivityItem[];
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="space-y-md">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className="flex gap-md p-md bg-bg-secondary rounded border-l-4 border-admin hover:shadow-sm transition-shadow"
        >
          <div className="flex-1">
            <div className="flex items-start justify-between mb-xs">
              <h4 className="font-semibold text-text-primary">{activity.title}</h4>
              {activity.status && (
                <Badge variant={activity.status}>{activity.status}</Badge>
              )}
            </div>
            <p className="text-sm text-text-secondary mb-xs">
              {activity.description}
            </p>
            <div className="flex items-center gap-sm text-xs text-text-tertiary">
              {activity.user && <span>by {activity.user}</span>}
              <span>•</span>
              <span>{formatDistanceToNow(activity.timestamp, { addSuffix: true })}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
