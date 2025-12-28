export enum CommunicationChannelType {
  KeibellApp = 'keibell-app',
  WhatsApp = 'whatsapp',
  SMS = 'sms',
  Email = 'email',
}
export type CommunicationChannel = {
  id: CommunicationChannelType;
  name: string;
  image: ReturnType<typeof require>;
};
export const communicationChannels: CommunicationChannel[] = [
  {
    id: CommunicationChannelType.KeibellApp,
    name: 'Keibell App',
    image: require('@/assets/images/keibell-app.png'),
  },
  {
    id: CommunicationChannelType.WhatsApp,
    name: 'WhatsApp',
    image: require('@/assets/images/whatsapp.png'),
  },
  {
    id: CommunicationChannelType.SMS,
    name: 'SMS',
    image: require('@/assets/images/sms.png'),
  },
  {
    id: CommunicationChannelType.Email,
    name: 'Email',
    image: require('@/assets/images/email.png'),
  },
];
