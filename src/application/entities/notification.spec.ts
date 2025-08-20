import { Content } from './content';
import { Notification } from './notification';

describe('Notification', () => {
  it('it should be able to create a notification', () => {
    const notification = new Notification({
      content: new Content('You have a new message'),
      category: 'social',
      recipientId: 'recipient-1',
    });

    expect(notification).toBeTruthy();
  });
});
