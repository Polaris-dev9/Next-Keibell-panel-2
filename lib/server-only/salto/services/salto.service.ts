'use server';

import {SSHService} from '../ssh/index';

export const openDoor = async (lockerId: string) => {
  const sshService = new SSHService(
    process.env.NEXT_PRIVATE_SSH_HOST as string,
    process.env.NEXT_PRIVATE_SSH_USERNAME as string,
    process.env.NEXT_PRIVATE_SSH_PRIVATE_KEY as string,
    process.env.NEXT_PRIVATE_SSH_PASSPHRASE as string,
  );

  try {
    await sshService.connect();

    const res = await sshService.generateMobileKey(150);
    console.log(res);
    return res;
  } catch (error) {
    console.log(error);
  }
};

export const getBattery = async (lockerId: string) => {
  const sshService = new SSHService(
    process.env.NEXT_PRIVATE_SSH_HOST as string,
    process.env.NEXT_PRIVATE_SSH_USERNAME as string,
    process.env.NEXT_PRIVATE_SSH_PRIVATE_KEY as string,
    process.env.NEXT_PRIVATE_SSH_PASSPHRASE as string,
  );

  try {
    await sshService.connect();
    const res = await sshService.getBattery(lockerId);
    console.log(res);
  } catch (error) {
    console.log(error);
  }
};
