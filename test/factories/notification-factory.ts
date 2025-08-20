import { Content } from '../../src/application/entities/content';
import {
  Notification,
  NotificationProps,
} from '@application/entities/notification';

type Override = Partial<NotificationProps>;

export function makeNotification(override: Override = {}) {
  return new Notification({
    category: 'social',
    content: new Content('Hello, World!'),
    recipientId: 'recipient-1',
    ...override,
  });
}
