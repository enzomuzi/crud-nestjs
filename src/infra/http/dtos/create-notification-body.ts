import { IsNotEmpty, Length } from 'class-validator';

export class CreateNotificationBody {
  @IsNotEmpty()
  @Length(3, 50)
  content: string;

  @IsNotEmpty()
  @Length(3, 50)
  category: string;

  @IsNotEmpty()
  recipientId: string;
}
